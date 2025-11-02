"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { FormInput } from "@/components/form-input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {}

    if (!formData.email) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }

    if (!formData.password) {
      newErrors.password = "Password is required"
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      // Log form submission
      console.log("[GameRoomX] Login submitted:", {
        email: formData.email,
        timestamp: new Date().toISOString(),
        action: "login_attempt",
      })
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({ email: "", password: "" })
      }, 2000)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-6 md:space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Welcome Back</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Login to your GameRoomX account to access your rooms, manage your wallet, and compete with other
                players.
              </p>
            </div>

            <div className="space-y-4">
              {["Access 1000+ Rooms", "Instant Withdrawals", "Real-time Notifications", "Secure & Encrypted"].map(
                (feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                    </div>
                    <span className="text-foreground font-medium">{feature}</span>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Right Side - Form */}
          <Card className="p-8 md:p-10 border border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Login</h2>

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

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-foreground">Remember me</span>
                </label>
                <Link href="/forgot-password" className="text-primary hover:text-primary/80 transition-colors">
                  Forgot password?
                </Link>
              </div>

              {submitted && (
                <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg text-primary font-medium text-center">
                  Login successful! Redirecting...
                </div>
              )}

              <Button type="submit" className="w-full h-12 glow-primary text-base font-semibold">
                Login to Account
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-background text-muted-foreground">Or</span>
                </div>
              </div>

              <Button type="button" variant="outline" className="w-full h-12 bg-transparent">
                Continue with Google
              </Button>

              <p className="text-center text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/register" className="text-primary font-semibold hover:text-primary/80 transition-colors">
                  Register here
                </Link>
              </p>
            </form>
          </Card>
        </div>
      </div>
    </div>
  )
}
