"use client";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { FadeIn } from "@/components/motion/Reveal";

const FORM_ID = "apply-finance-form";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Enter a valid email"),
  telephone: z.string().min(1, "Telephone is required"),
  monthlyBudget: z.string().optional(),
});

type ApplyFinanceValues = z.infer<typeof formSchema>;

const defaultValues: ApplyFinanceValues = {
  name: "",
  email: "",
  telephone: "",
  monthlyBudget: "",
};

export default function ApplyFinanceForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApplyFinanceValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const onSubmit = handleSubmit(async () => {
    setLoading(true);
    // No backend lead type currently fits an open-ended finance application
    // (DealerKit's "buying"/"sales" leads both require an existing vehicle),
    // so this is a UI-only confirmation until that's wired up  same approach
    // as VehicleSourcingForm.
    await new Promise((resolve) => setTimeout(resolve, 500));
    setLoading(false);
    setSent(true);
    reset(defaultValues);
  });

  return (
    <section className="mx-auto max-w-2xl px-6 pb-24">
      {sent ? (
        <FadeIn>
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-lg border border-verde/30 bg-linear-to-b from-white/8 to-white/3 p-10 text-center shadow-2xl shadow-black/40">
            <span className="flex size-14 items-center justify-center rounded-full border-2 border-verde text-verde">
              <Check className="size-6" />
            </span>
            <p className="font-serif text-lg italic text-bianco/90">
              Thank you — we&apos;ve received your details and will be in touch
              shortly.
            </p>
          </div>
        </FadeIn>
      ) : (
        <form
          id={FORM_ID}
          onSubmit={onSubmit}
          noValidate
          className="space-y-6 rounded-lg border border-white/10 bg-white/5 p-6 sm:p-8"
        >
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="name">
              Name <span className="text-rosso">*</span>
            </FieldLabel>
            <Input
              id="name"
              autoComplete="name"
              aria-invalid={!!errors.name}
              {...register("name")}
            />
            <FieldError errors={[errors.name]} />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="email">
                Email <span className="text-rosso">*</span>
              </FieldLabel>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                aria-invalid={!!errors.email}
                {...register("email")}
              />
              <FieldError errors={[errors.email]} />
            </Field>
            <Field data-invalid={!!errors.telephone}>
              <FieldLabel htmlFor="telephone">
                Telephone <span className="text-rosso">*</span>
              </FieldLabel>
              <Input
                id="telephone"
                type="tel"
                autoComplete="tel"
                aria-invalid={!!errors.telephone}
                {...register("telephone")}
              />
              <FieldError errors={[errors.telephone]} />
            </Field>
          </div>

          <Field data-invalid={!!errors.monthlyBudget}>
            <FieldLabel htmlFor="monthlyBudget">
              Monthly Budget{" "}
              <span className="text-muted-foreground">(optional)</span>
            </FieldLabel>
            <Input
              id="monthlyBudget"
              placeholder="e.g. £500"
              aria-invalid={!!errors.monthlyBudget}
              {...register("monthlyBudget")}
            />
            <FieldError errors={[errors.monthlyBudget]} />
          </Field>

          <Button
            type="submit"
            form={FORM_ID}
            disabled={loading}
            className="w-full shrink-0"
          >
            {loading && <Loader2 className="size-4 animate-spin" />}
            submit details
          </Button>
        </form>
      )}
    </section>
  );
}
