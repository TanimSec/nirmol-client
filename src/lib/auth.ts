import "server-only";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { env } from "./env";
import { passwordSchema, registerSchema } from "./validation";

// Next.js reloads modules in development, and each reload would otherwise open new connections.
const store = globalThis as typeof globalThis & { mongoClient?: MongoClient };
const client = (store.mongoClient ??= new MongoClient(env.MONGODB_URI, {
  serverSelectionTimeoutMS: 8000,
}));

/**
 * Await this before using auth. After one failed connection the driver answers every query with
 * "Topology is closed" until connect() is called again. It returns at once when already connected.
 */
export const connectAuthDb = () => client.connect();

const invalid = (message: string) => new APIError("BAD_REQUEST", { message });

/** The fields must match nirmol-server/src/lib/auth.ts, which creates staff accounts. */
export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(client.db(env.DB_NAME), { client }),
  emailAndPassword: { enabled: true },
  socialProviders: {
    google: { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET },
  },
  user: {
    additionalFields: {
      phone: { type: "string", required: false },
      // input: false means no sign-up or update request can set these.
      role: { type: "string", input: false, defaultValue: "CUSTOMER" },
      status: { type: "string", input: false, defaultValue: "ACTIVE" },
      mustChangePassword: { type: "boolean", input: false, defaultValue: false },
    },
  },
  // Profiles change only through Express, which validates them.
  disabledPaths: ["/update-user"],
  // Kept in the database because each serverless instance has its own memory.
  // Every page load asks for a token with a valid session. The default counter only resets after
  // 10 quiet seconds, so people who share one address would lock each other out.
  rateLimit: { storage: "database", customRules: { "/token": false } },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email") {
        const result = registerSchema.safeParse(ctx.body);
        if (!result.success) throw invalid(result.error.issues[0].message);
        return { context: { body: { ...ctx.body, ...result.data } } };
      }
      if (ctx.path === "/change-password") {
        const result = passwordSchema.safeParse(ctx.body?.newPassword);
        if (!result.success) throw invalid(result.error.issues[0].message);
        if (ctx.body.newPassword === ctx.body.currentPassword) {
          throw invalid("Choose a password that is different from the current one");
        }
      }
    }),
    after: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/change-password" || ctx.context.returned instanceof APIError) return;
      const userId = ctx.context.session?.user.id;
      if (userId) await ctx.context.internalAdapter.updateUser(userId, { mustChangePassword: false });
    }),
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session, ctx) => {
          const user = await ctx?.context.internalAdapter.findUserById(session.userId);
          if (user && "status" in user && user.status === "INACTIVE") {
            throw new APIError("FORBIDDEN", {
              code: "ACCOUNT_DEACTIVATED",
              message: "This account is deactivated. Contact support.",
            });
          }
        },
      },
    },
  },
  plugins: [
    jwt({
      jwt: {
        issuer: env.BETTER_AUTH_URL,
        audience: env.JWT_AUDIENCE,
        expirationTime: "15m",
        definePayload: ({ user }) => ({ id: user.id, email: user.email, role: user.role }),
      },
    }),
  ],
});
