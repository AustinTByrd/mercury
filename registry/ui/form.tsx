// @mercury 0.3.0
"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Controller,
  FormProvider,
  useForm,
  useFormContext,
  type ControllerRenderProps,
  type FieldPath,
  type FieldValues,
  type Resolver,
  type SubmitHandler,
  type UseFormProps,
  type UseFormReturn,
} from "react-hook-form"
import type { ZodType } from "zod"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input, type InputProps } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { Textarea, type TextareaProps } from "@/components/ui/textarea"
import { emitSound } from "@/lib/theme"
import { cn } from "@/lib/utils"

const FormPendingContext = React.createContext(false)

type FormControlProps = {
  id: string
  "aria-invalid": true | undefined
  "aria-describedby": string | undefined
}

function useMercuryForm<T extends FieldValues>(
  schema: ZodType<T>,
  props?: Omit<UseFormProps<T>, "resolver">
) {
  return useForm<T>({
    ...props,
    // Zod 3 and 4 type their schemas differently, so the resolver is typed here.
    resolver: zodResolver(schema as never) as unknown as Resolver<T>,
  })
}

function Form<T extends FieldValues>({
  form,
  onSubmit,
  children,
  className,
}: {
  form: UseFormReturn<T>
  onSubmit: SubmitHandler<T>
  children: React.ReactNode
  className?: string
}) {
  const [pending, setPending] = React.useState(false)

  return (
    <FormProvider {...form}>
      <FormPendingContext.Provider value={pending}>
        <form
          className={className}
          noValidate
          onSubmit={form.handleSubmit(
            async (values) => {
              setPending(true)
              try {
                await onSubmit(values)
              } finally {
                setPending(false)
              }
            },
            () => {
              emitSound("error", { emphasis: "subtle" })
            }
          )}
        >
          <FieldGroup>{children}</FieldGroup>
        </form>
      </FormPendingContext.Provider>
    </FormProvider>
  )
}

function isChoiceControl(node: React.ReactNode) {
  if (!React.isValidElement(node)) return false
  const props = node.props as {
    indeterminate?: unknown
    onCheckedChange?: unknown
    role?: string
  }
  return (
    props.role === "checkbox" ||
    props.role === "radio" ||
    "onCheckedChange" in props ||
    "indeterminate" in props
  )
}

function FormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  labelAside,
  description,
  orientation,
  disabled,
  children,
}: {
  name: TName
  label: React.ReactNode
  /** Quieter text beside the label, such as "Optional" or "Required". */
  labelAside?: React.ReactNode
  description?: React.ReactNode
  orientation?: "vertical" | "horizontal" | "responsive"
  disabled?: boolean
  children: (
    field: ControllerRenderProps<TFieldValues, TName>,
    invalid: boolean,
    /** Spread onto the control so the label, description, and error point at it. */
    control: FormControlProps
  ) => React.ReactNode
}) {
  const { control } = useFormContext<TFieldValues>()
  const id = React.useId()
  const stackedLabel =
    orientation === "horizontal"
      ? undefined
      : orientation === "responsive"
        ? "ps-(--input-label-inset) @md/field-group:ps-0"
        : "ps-(--input-label-inset)"

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const controlId = `${id}-control`
        const descriptionId = description ? `${id}-description` : undefined
        const errorId = fieldState.error ? `${id}-error` : undefined
        const controlNode = children(field, fieldState.invalid, {
          id: controlId,
          "aria-invalid": fieldState.invalid || undefined,
          "aria-describedby": [descriptionId, errorId].filter(Boolean).join(" ") || undefined,
        })
        const choice = typeof field.value === "boolean" || isChoiceControl(controlNode)
        const fieldLabel = (
          <FieldLabel
            className={cn("items-baseline", choice ? undefined : stackedLabel)}
            htmlFor={controlId}
          >
            {label}
            {labelAside ? (
              <span className="text-xs font-normal text-muted-foreground" data-slot="field-label-aside">
                {labelAside}
              </span>
            ) : null}
          </FieldLabel>
        )
        const fieldDescription = description ? (
          <FieldDescription id={descriptionId}>{description}</FieldDescription>
        ) : null
        const fieldError = fieldState.error ? (
          <FieldError errors={[fieldState.error]} id={errorId} />
        ) : null

        return (
          <Field
            className="[--input-label-inset:calc(var(--radius-sm)/3)]"
            data-disabled={disabled || undefined}
            data-invalid={fieldState.invalid || undefined}
            orientation={choice ? "horizontal" : orientation}
          >
            {choice ? (
              <>
                {controlNode}
                <FieldContent>
                  {fieldLabel}
                  {fieldDescription}
                  {fieldError}
                </FieldContent>
              </>
            ) : (
              <>
                {fieldLabel}
                {controlNode}
                {fieldDescription}
                {fieldError}
              </>
            )}
          </Field>
        )
      }}
    />
  )
}

function FormInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  labelAside,
  description,
  orientation,
  disabled,
  readOnly,
  ...props
}: Omit<
  InputProps,
  "name" | "id" | "value" | "defaultValue" | "onChange" | "onBlur" | "onValueChange" | "invalid" | "label" | "labelAside"
> & {
  name: TName
  label: React.ReactNode
  labelAside?: React.ReactNode
  description?: React.ReactNode
  orientation?: "vertical" | "horizontal" | "responsive"
}) {
  const pending = React.useContext(FormPendingContext)

  return (
    <FormField<TFieldValues, TName>
      description={description}
      disabled={disabled}
      label={label}
      labelAside={labelAside}
      name={name}
      orientation={orientation}
    >
      {(field, invalid, control) => (
        <Input
          {...props}
          {...control}
          disabled={disabled}
          invalid={invalid}
          name={field.name}
          onBlur={field.onBlur}
          onChange={field.onChange}
          readOnly={readOnly || pending}
          ref={field.ref}
          value={field.value ?? ""}
        />
      )}
    </FormField>
  )
}

function FormTextarea<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  labelAside,
  description,
  orientation,
  disabled,
  readOnly,
  ...props
}: Omit<TextareaProps, "name" | "id" | "value" | "defaultValue" | "onChange" | "onBlur" | "invalid" | "ref"> & {
  name: TName
  label: React.ReactNode
  labelAside?: React.ReactNode
  description?: React.ReactNode
  orientation?: "vertical" | "horizontal" | "responsive"
}) {
  const pending = React.useContext(FormPendingContext)

  return (
    <FormField<TFieldValues, TName>
      description={description}
      disabled={disabled}
      label={label}
      labelAside={labelAside}
      name={name}
      orientation={orientation}
    >
      {(field, invalid, control) => (
        <Textarea
          {...props}
          {...control}
          disabled={disabled}
          invalid={invalid}
          name={field.name}
          onBlur={field.onBlur}
          onChange={field.onChange}
          readOnly={readOnly || pending}
          ref={field.ref}
          value={field.value ?? ""}
        />
      )}
    </FormField>
  )
}

function FormRootError() {
  const {
    formState: { errors },
  } = useFormContext()
  const message = errors.root?.message

  if (!message) return null

  return <FieldError>{message}</FieldError>
}

function FormSubmit({
  children,
  pendingLabel = "Saving",
  className,
  variant,
}: {
  children: React.ReactNode
  pendingLabel?: string
  className?: string
  variant?: React.ComponentProps<typeof Button>["variant"]
}) {
  const pending = React.useContext(FormPendingContext)

  return (
    <Button className={cn(className)} disabled={pending} type="submit" variant={variant}>
      {pending ? <Spinner data-icon="inline-start" /> : null}
      {pending ? pendingLabel : children}
    </Button>
  )
}

export {
  Form,
  FormField,
  FormInput,
  FormRootError,
  FormSubmit,
  FormTextarea,
  useMercuryForm,
  type FormControlProps,
}
