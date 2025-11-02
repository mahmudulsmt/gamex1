"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { FormInput } from "@/components/form-input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.username || formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters"
    }

    if (!formData.email) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }

    if (!formData.phone || !/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit phone number"
    }

    if (!formData.password || formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters"
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      // Log form submission with mask sensitive data
      console.log("[GameRoomX] Registration submitted:", {
        username: formData.username,
        email: formData.email,
        phone: formData.phone.slice(-4),
        timestamp: new Date().toISOString(),
        action: "registration_attempt",
      })
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          username: "",
          email: "",
          phone: "",
          password: "",
          confirmPassword: "",
        })
      }, 2000)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left Side - Content */}
          <div className="space-y-6 md:space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Join GameRoomX Today</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Create your account in minutes and start playing with thousands of players in real-time multiplayer
                games.
              </p>
            </div>

            <div className="space-y-4">
              {["Instant Account Creation", "Play Immediately", "Secure Wallet", "Daily Tournaments"].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-secondary" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* Bonus Badge */}
            <Card className="p-4 bg-gradient-to-r from-secondary/10 to-accent/10 border border-secondary/30">
              <p className="text-sm font-semibold text-foreground">New Players: Get ₹100 Bonus Cash on Registration</p>
            </Card>
          </div>

          {/* Right Side - Form */}
          <Card className="p-8 md:p-10 border border-border sticky md:sticky top-24">
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-2xl font-bold text-foreground">Create Account</h2>

              <FormInput
                label="Username"
                id="username"
                type="text"
                placeholder="your_username"
                required
                error={errors.username}
                value={formData.username}
                onChange={(e) => {
                  setFormData({ ...formData, username: e.target.value })
                  if (errors.username) setErrors({ ...errors, username: undefined })
                }}
              />

              <FormInput
                label="Email Address"
                id="email"
                type="email"
                placeholder="you@example.com"
                required
                error={errors.email}
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value })
                  if (errors.email) setErrors({ ...errors, email: undefined })
                }}
              />

              <FormInput
                label="Phone Number"
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                required
                error={errors.phone}
                value={formData.phone}
                onChange={(e) => {
                  setFormData({ ...formData, phone: e.target.value })
                  if (errors.phone) setErrors({ ...errors, phone: undefined })
                }}
              />

              <FormInput
                label="Password"
                id="password"
                type="password"
                placeholder="••••••••"
                required
                error={errors.password}
                value={formData.password}
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value })
                  if (errors.password) setErrors({ ...errors, password: undefined })
                }}
              />

              <FormInput
                label="Confirm Password"
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                required
                error={errors.confirmPassword}
                value={formData.confirmPassword}
                onChange={(e) => {
                  setFormData({ ...formData, confirmPassword: e.target.value })
                  if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: undefined })
                }}
              />

              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-border mt-1" required />
                <span className="text-sm text-muted-foreground">
                  I agree to the{" "}
                  <Link href="/terms" className="text-primary hover:text-primary/80 transition-colors">
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-primary hover:text-primary/80 transition-colors">
                    Privacy Policy
                  </Link>
                </span>
              </label>

              {submitted && (
                <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg text-primary font-medium text-center">
                  Registration successful! Redirecting to login...
                </div>
              )}

              <Button type="submit" className="w-full h-12 glow-primary text-base font-semibold">
                Create Account
              </Button>

              <p className="text-center text-muted-foreground text-sm">
                Already have an account?{" "}
                <Link href="/login" className="text-primary font-semibold hover:text-primary/80 transition-colors">
                  Login here
                </Link>
              </p>
            </form>
          </Card>
        </div>
      </div>
    </div>
  )
}
