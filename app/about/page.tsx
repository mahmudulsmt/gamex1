"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Target, Zap, Shield, Award, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function About() {
  const team = [
    { name: "Rajesh Kumar", role: "Founder & CEO", icon: "👨‍💼" },
    { name: "Priya Singh", role: "CTO", icon: "👩‍💻" },
    { name: "Arjun Patel", role: "Head of Gaming", icon: "🎮" },
    { name: "Neha Sharma", role: "Community Manager", icon: "👩‍🤝‍👨" },
  ]

  const values = [
    { icon: Target, title: "Fair Play", desc: "100% transparent and certified fair gameplay" },
    { icon: Users, title: "Community", desc: "Building a thriving gaming community" },
    { icon: Zap, title: "Innovation", desc: "Cutting-edge technology for better experience" },
    { icon: Shield, title: "Security", desc: "Bank-level security for your data" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 md:pt-32 md:pb-40 border-b border-border">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl opacity-60" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-60" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-black text-foreground">
            About{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">GameX</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Redefining competitive gaming with fair play, innovation, and a thriving community
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-black text-foreground">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                GameX is dedicated to creating the world's most trusted competitive gaming platform. We believe in fair
                play, community engagement, and rewarding skill-based competition.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our vision is to make competitive gaming accessible to everyone, regardless of their background or
                experience level. We're building a platform where players can compete fairly and win real rewards.
              </p>
              <Link href="/games">
                <Button className="glow-primary">Start Playing Now</Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 border border-border hover:shadow-lg transition-all">
                <Award className="w-8 h-8 text-primary mb-4" />
                <p className="text-3xl font-black text-foreground mb-2">500K+</p>
                <p className="text-sm text-muted-foreground">Players Trusted</p>
              </Card>
              <Card className="p-6 border border-border hover:shadow-lg transition-all">
                <TrendingUp className="w-8 h-8 text-secondary mb-4" />
                <p className="text-3xl font-black text-foreground mb-2">₹500L+</p>
                <p className="text-sm text-muted-foreground">Distributed</p>
              </Card>
              <Card className="p-6 border border-border hover:shadow-lg transition-all col-span-2">
                <Zap className="w-8 h-8 text-accent mb-4" />
                <p className="text-2xl font-black text-foreground mb-2">99.9% Uptime</p>
                <p className="text-sm text-muted-foreground">Reliable Platform</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-foreground text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <Card
                  key={value.title}
                  className="p-6 border border-border hover:shadow-lg hover:border-primary/30 transition-all"
                >
                  <Icon className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-bold text-lg text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.desc}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-black text-foreground text-center mb-12">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <Card
                key={member.name}
                className="p-6 border border-border hover:shadow-lg hover:border-primary/30 transition-all text-center"
              >
                <p className="text-4xl mb-4">{member.icon}</p>
                <h3 className="font-bold text-lg text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
