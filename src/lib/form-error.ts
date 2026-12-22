import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { ApiError } from "./api";
import { messageOf } from "./use-api";

/** Puts the server's messages on the fields they belong to, and everything else above the form. */
export function showFormError<T extends FieldValues>(
  form: Pick<UseFormReturn<T>, "setError" | "getValues">,
  error: unknown,
) {
  const details = error instanceof ApiError ? Object.entries(error.details) : [];
  const known = details.filter(([path]) => form.getValues(path as Path<T>) !== undefined);
  for (const [path, message] of known) form.setError(path as Path<T>, { message });
  if (known.length === 0 || known.length < details.length) form.setError("root", { message: messageOf(error) });
}
