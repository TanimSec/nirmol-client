"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon, CircleCheckIcon } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useUser } from "@/components/dashboard/dashboard-providers";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Loaded } from "@/components/dashboard/loaded";
import { PageHeader } from "@/components/dashboard/page-header";
import { FormMessage } from "@/components/forms/form-message";
import { SubmitButton } from "@/components/forms/submit-button";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { messageOf, useApi, useSend } from "@/lib/use-api";
import type { Area, Category } from "@/types/catalog";
import type { CollectionRequest } from "@/types/request";
import { CategoryStep } from "./category-step";
import { PickupStep } from "./pickup-step";
import { QuantityStep } from "./quantity-step";
import { ReviewStep } from "./review-step";
import { isTooLight, pickupSchema, toRequestBody, type PickupValues } from "./schema";

const steps = ["Categories", "Amount", "Pickup", "Review"];

function Progress({ step }: { step: number }) {
  return (
    <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Steps">
      {steps.map((name, index) => (
        <li key={name} aria-current={index === step ? "step" : undefined}>
          <span aria-hidden="true" className={`block h-1.5 rounded-full ${index <= step ? "bg-forest" : "bg-line"}`} />
          <span className={`mt-2 flex items-center gap-1.5 text-sm sm:text-base ${index === step ? "font-semibold" : "text-muted-foreground"}`}>
            {index < step && <CheckIcon aria-hidden="true" className="size-4 text-forest" />}
            {name}
            {index < step && <span className="sr-only">, done</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Sent({ request }: { request: CollectionRequest }) {
  return (
    <div className="max-w-2xl rounded-lg border bg-card p-6 sm:p-10" role="status">
      <CircleCheckIcon aria-hidden="true" className="size-12 text-good" strokeWidth={1.75} />
      <h1 className="mt-5 text-3xl">Your request is sent</h1>
      <p className="mt-3 max-w-[60ch] text-muted-foreground">
        The number is <strong className="tnum font-semibold text-ink">{request.requestNumber}</strong>. Our office checks
        it and assigns an operator. You will get a notification when that happens.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href={`/dashboard/requests/${request.id}`}>View request</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/dashboard">Go to overview</Link>
        </Button>
      </div>
    </div>
  );
}

function Wizard({ categories, areas }: { categories: Category[]; areas: Area[] }) {
  const user = useUser();
  const router = useRouter();
  const send = useSend();
  const wanted = useSearchParams().get("category");
  const [step, setStep] = useState(0);
  const [uploads, setUploads] = useState(0);
  const [sent, setSent] = useState<CollectionRequest>();
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const form = useForm<PickupValues, unknown, ReturnType<typeof pickupSchema.parse>>({
    resolver: zodResolver(pickupSchema),
    // Each step checks itself, so a corrected field must clear its error before the final submit.
    mode: "onTouched",
    defaultValues: {
      items: categories.some(({ id }) => id === wanted)
        ? [{ category: wanted!, estimatedKg: NaN, description: "" }]
        : [],
      phone: user.phone ?? "",
      pickup: { address: "", area: "", preferredDate: "", preferredSlot: "", instructions: "" },
    },
  });
  const { errors, isSubmitting } = form.formState;

  // Moves the reader to the new step, but not when the page first opens.
  useEffect(() => {
    if (moved.current) top.current?.focus();
    moved.current = true;
  }, [step, sent]);

  async function next() {
    if (step === 0 && !(form.getValues("items").length > 0)) {
      form.setError("items", { message: "Choose at least one category" });
      return;
    }
    if (step === 1) {
      form.clearErrors("root");
      if (!(await form.trigger("items", { shouldFocus: true }))) return;
      if (isTooLight(form.getValues("items"))) {
        form.setError("root.weight", { message: "A pickup needs at least 1 kg in total." });
        return;
      }
    }
    if (step === 2 && !(await form.trigger(["pickup", "phone"], { shouldFocus: true }))) return;
    setStep(step + 1);
  }

  async function create(values: ReturnType<typeof pickupSchema.parse>) {
    try {
      if (!user.phone) {
        await send("PATCH", "/me", { phone: values.phone });
        router.refresh();
      }
      setSent(await send<CollectionRequest>("POST", "/customer/requests", toRequestBody(values)));
    } catch (error) {
      form.setError("root", { message: messageOf(error) });
    }
  }
  // A date can go out of range while the form is open, so go back to the step with the problem.
  const submit = form.handleSubmit(create, (problems) => setStep(problems.items ? 1 : 2));

  return (
    <div ref={top} tabIndex={-1} className="outline-none">
      {sent ? (
        <Sent request={sent} />
      ) : (
        <FormProvider {...form}>
          <PageHeader title="Request a pickup" />
          <Progress step={step} />
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              // Enter moves on, and only the last step sends the request.
              if (step < steps.length - 1) void next();
              else void submit();
            }}
          >
            {step === 0 && <CategoryStep categories={categories} />}
            {step === 1 && <QuantityStep categories={categories} onUploading={(busy) => setUploads((count) => count + (busy ? 1 : -1))} />}
            {step === 2 && <PickupStep areas={areas} needsPhone={!user.phone} />}
            {step === 3 && <ReviewStep categories={categories} areas={areas} />}
            {errors.root?.message && (
              <div className="mt-6">
                <FormMessage type="error">{errors.root.message}</FormMessage>
              </div>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {step > 0 && (
                <Button type="button" size="lg" variant="outline" disabled={isSubmitting} onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
              <SubmitButton busy={isSubmitting} busyLabel="Sending…" disabled={isSubmitting || uploads > 0}>
                {step === steps.length - 1 ? "Submit request" : "Continue"}
              </SubmitButton>
            </div>
          </form>
        </FormProvider>
      )}
    </div>
  );
}

export function PickupForm() {
  const categories = useApi<Category[]>("/categories");
  const areas = useApi<Area[]>("/areas");
  const skeleton = <Skeleton className="h-96" />;
  return (
    <Loaded query={categories} skeleton={skeleton}>
      {({ data: categoryList }) => (
        <Loaded query={areas} skeleton={skeleton}>
          {({ data: areaList }) =>
            categoryList.length > 0 && areaList.length > 0 ? (
              <Wizard categories={categoryList} areas={areaList} />
            ) : (
              <div className="rounded-lg border bg-card">
                <EmptyState
                  title="Pickups are not open yet"
                  text="We are still setting up our categories and service areas. Please check again soon."
                />
              </div>
            )
          }
        </Loaded>
      )}
    </Loaded>
  );
}
