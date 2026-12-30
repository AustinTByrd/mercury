"use client"

import * as React from "react"
import { Controller, useFormContext } from "react-hook-form"

import { FormField } from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

import type { Option, SettingsValues } from "./data"

type NameOf<Value> = {
  [Key in keyof SettingsValues]: SettingsValues[Key] extends Value ? Key : never
}[keyof SettingsValues]

export function SettingsGroup({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  const id = React.useId()
  return (
    <section
      aria-labelledby={id}
      className="flex flex-col gap-5 border-t border-border pt-8 first-of-type:border-t-0 first-of-type:pt-0"
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-medium" id={id}>
          {title}
        </h2>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {children}
    </section>
  )
}

export function FormSelect({
  name,
  label,
  description,
  options,
  disabled,
}: {
  name: NameOf<string>
  label: string
  description?: string
  options: Option[]
  disabled?: boolean
}) {
  const { formState } = useFormContext<SettingsValues>()

  return (
    <FormField<SettingsValues, NameOf<string>>
      description={description}
      disabled={disabled}
      label={label}
      name={name}
    >
      {(field, _invalid, control) => (
        <Select
          disabled={disabled || formState.isSubmitting}
          items={options}
          onValueChange={(value) => field.onChange(value)}
          value={field.value}
        >
          <SelectTrigger {...control} className="w-full" onBlur={field.onBlur} ref={field.ref}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </FormField>
  )
}

export function FormSwitch({
  name,
  label,
  description,
}: {
  name: NameOf<boolean>
  label: string
  description?: string
}) {
  const { control, formState } = useFormContext<SettingsValues>()

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div>
          <Switch
            checked={field.value}
            disabled={formState.isSubmitting}
            label={label}
            onToggle={() => field.onChange(!field.value)}
          />
          {description ? (
            <p className="pl-12 text-sm text-muted-foreground">{description}</p>
          ) : null}
        </div>
      )}
    />
  )
}
