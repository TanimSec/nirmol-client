import { toNextJsHandler } from "better-auth/next-js";
import { auth, connectAuthDb } from "@/lib/auth";

const handler = toNextJsHandler(async (request: Request) => {
  await connectAuthDb();
  return auth.handler(request);
});

export const { GET, POST } = handler;
