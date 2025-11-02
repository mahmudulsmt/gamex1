"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { CheckCircle, Users, Wallet, Trophy, Shield, Zap } from "lucide-react"

export default function HowItWorks() {
  const steps = [
    { icon: CheckCircle, title: "Create Account", desc: "Sign up in seconds with your phone or email" },
    { icon: Wallet, title: "Add Funds", desc: "Securely add money using multiple payment methods" },
    { icon: Users, title: "Join a Room", desc: "Pick your game and join a room with other players" },
    { icon: Trophy, title: "Compete", desc: "Play with skill-based matching and fair algorithms" },
    { icon: Shield, title: "Win Securely", desc: "Transparent winner selection and instant payouts" },
    { icon: Zap, title: "Withdraw Instantly", desc: "Cash out your winnings to your bank account" },
  ]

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
            How It{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Works</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Start playing in 6 simple steps</p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={index} className="group">
                  <Card className="p-8 border border-border hover:shadow-lg hover:border-primary/30 transition-all h-full">
                    <div className="relative mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-black text-sm">
                        {index + 1}
                      </div>
                    </div>
                    <h3 className="font-bold text-lg text-foreground mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </Card>
                </div>
              )
            })}
          </div>

          {/* Features Highlight */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "100% Fair", desc: "Certified random and fair algorithms" },
              { title: "Instant Payouts", desc: "Withdraw anytime, within seconds" },
              { title: "Secure Platform", desc: "Bank-level encryption and security" },
            ].map((feature) => (
              <Card key={feature.title} className="p-6 border border-border hover:shadow-lg transition-all text-center">
                <h3 className="font-bold text-lg text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
