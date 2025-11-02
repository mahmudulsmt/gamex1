"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin } from "lucide-react"
import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[GameX] Contact form submitted:", { ...formData, timestamp: new Date().toISOString() })
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 md:pt-32 md:pb-40 border-b border-border">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl opacity-60" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-black text-foreground">
            Get in{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Have a question? We'd love to hear from you</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 border border-border hover:shadow-lg hover:border-primary/30 transition-all text-center">
              <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-lg text-foreground mb-2">Email</h3>
              <p className="text-muted-foreground">support@gamex.com</p>
            </Card>
            <Card className="p-8 border border-border hover:shadow-lg hover:border-primary/30 transition-all text-center">
              <Phone className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="font-bold text-lg text-foreground mb-2">Phone</h3>
              <p className="text-muted-foreground">+91 800-GAMEX-1</p>
            </Card>
            <Card className="p-8 border border-border hover:shadow-lg hover:border-primary/30 transition-all text-center">
              <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="font-bold text-lg text-foreground mb-2">Location</h3>
              <p className="text-muted-foreground">Mumbai, India</p>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="max-w-2xl mx-auto p-8 border border-border">
            <h2 className="text-2xl font-black text-foreground mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none h-32"
                  placeholder="Your message..."
                />
              </div>
              <Button type="submit" className="w-full glow-primary">
                Send Message
              </Button>
            </form>
            {submitted && (
              <p className="mt-4 text-sm text-secondary font-semibold animate-in fade-in">
                Thanks for your message! We'll get back to you soon.
              </p>
            )}
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
