"use client"

import * as React from "react"
import { EnvelopeIcon } from "@heroicons/react/16/solid"
import { z } from "zod"

import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Form,
  FormField,
  FormInput,
  FormRootError,
  FormSubmit,
  FormTextarea,
  useMercuryForm,
} from "@/components/ui/form"

const FORM_CODE = `const schema = z.object({
  email: z.string().email("Enter a valid email."),
})

const form = useMercuryForm(schema, {
  defaultValues: { email: "" },
})

<Form
  form={form}
  onSubmit={async (values) => {
    const error = await save(values)
    if (error) {
      form.setError("root", { message: error })
    }
  }}
>
  <FormInput label="Email" name="email" type="email" />
  <FormRootError />
  <FormSubmit>Save</FormSubmit>
</Form>`

const schema = z
  .object({
    name: z.string().min(1, "Enter a name."),
    email: z.string().email("Enter a valid email."),
    note: z.string().max(200, "Keep the note under 200 characters."),
    agree: z.boolean(),
  })
  .refine((value) => value.agree, {
    message: "Confirm to continue.",
    path: ["agree"],
  })

type OrderValues = z.infer<typeof schema>

export function FormDemo() {
  const [saved, setSaved] = React.useState(false)
  const form = useMercuryForm(schema, {
    defaultValues: { name: "", email: "", note: "", agree: false },
  })

  async function onSubmit(values: OrderValues) {
    await new Promise((resolve) => setTimeout(resolve, 600))

    if (values.email.endsWith("@taken.test")) {
      form.setError("root", {
        message: "That email is already in use. Try another.",
      })
      setSaved(false)
      return
    }

    form.clearErrors("root")
    setSaved(true)
  }

  return (
    <PlaygroundFigure code={FORM_CODE}>
      <PlaygroundStage className="block p-6">
        <Form form={form} onSubmit={onSubmit}>
          <FormInput autoComplete="name" label="Name" name="name" />
          <FormInput
            autoComplete="email"
            description="Use a @taken.test address to see a root error."
            inputMode="email"
            label="Email"
            name="email"
            placeholder="you@example.com"
            start={<EnvelopeIcon />}
            type="email"
          />
          <FormTextarea
            description="Delivery details or a gift message."
            label="Note"
            maxLength={200}
            name="note"
            count="characters"
          />
          <FormField label="Email me about this order" name="agree" orientation="horizontal">
            {(field, _invalid, control) => (
              <Checkbox
                {...control}
                checked={field.value}
                name={field.name}
                onBlur={field.onBlur}
                onCheckedChange={field.onChange}
              />
            )}
          </FormField>
          <FormRootError />
          <FormSubmit>Save order</FormSubmit>
          {saved ? (
            <p className="text-sm text-muted-foreground">Order saved.</p>
          ) : null}
        </Form>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}
