"use client"

import type React from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface FormInputProps {
  label: string
  id: string
  type?: string
  placeholder?: string
  required?: boolean
  error?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function FormInput({ label, id, type = "text", placeholder, required, error, value, onChange }: FormInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="font-semibold">
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
        className={`border transition-colors ${
          error ? "border-destructive bg-destructive/5 focus:ring-destructive/30" : "focus:ring-primary/30"
        }`}
      />
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  )
}
