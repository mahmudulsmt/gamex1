"use client"

import type React from "react"

import { Header } from "@/components/header"
import { GameCard } from "@/components/game-card"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Zap, Users, Trophy, Shield, Flame, Eye } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { Footer } from "@/components/footer"

const games = [
  {
    id: "ludo",
    name: "Ludo",
    icon: "🎲",
    players: 15420,
    rooms: 234,
    prizePool: "₹50L+",
    color: "from-blue-600 to-blue-400",
  },
  {
    id: "chess",
    name: "Chess",
    icon: "♟️",
    players: 12890,
    rooms: 189,
    prizePool: "₹30L+",
    color: "from-purple-600 to-purple-400",
  },
  {
    id: "poker",
    name: "Poker",
    icon: "🎰",
    players: 8954,
    rooms: 156,
    prizePool: "₹75L+",
    color: "from-red-600 to-red-400",
  },
  {
    id: "free-fire",
    name: "Free Fire",
    icon: "🔥",
    players: 22340,
    rooms: 412,
    prizePool: "₹100L+",
    color: "from-orange-600 to-orange-400",
  },
  {
    id: "pubg",
    name: "PUBG",
    icon: "🎯",
    players: 19870,
    rooms: 367,
    prizePool: "₹120L+",
    color: "from-green-600 to-green-400",
  },
]

const features = [
  {
    icon: Zap,
    title: "Instant Setup",
    description: "Create and join rooms in seconds with our lightning-fast platform",
  },
  {
    icon: Users,
    title: "Active Community",
    description: "Connect with thousands of skilled players and build your network",
  },
  {
    icon: Trophy,
    title: "Big Rewards",
    description: "Compete for massive prize pools and exclusive rewards daily",
  },
  {
    icon: Shield,
    title: "Fair & Secure",
    description: "100% transparent gameplay with certified fairness algorithms",
  },
]

const testimonials = [
  {
    name: "Raj Kumar",
    title: "Professional Player",
    comment: "GameX has completely transformed how I play competitive games. The platform is so smooth!",
    rating: 5,
  },
  {
    name: "Priya Singh",
    title: "Casual Gamer",
    comment: "Love the variety of games and the prize pools. Best gaming platform I've used.",
    rating: 5,
  },
  {
    name: "Arjun Patel",
    title: "Esports Enthusiast",
    comment: "The tournaments feature is incredible. Finally, a platform for serious competitive gaming.",
    rating: 5,
  },
]

export default function Home() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[GameX] Newsletter subscription:", { email, timestamp: new Date().toISOString() })
    setSubscribed(true)
    setEmail("")
    setTimeout(() => setSubscribed(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section - Premium hero with animated gradient background */}
      <section className="relative overflow-hidden pt-12 pb-24 md:pt-32 md:pb-40">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl opacity-60 animate-pulse" />
          <div
            className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-60 animate-pulse"
            style={{ animationDelay: "1s" }}
          />
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl opacity-40 -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 md:space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="inline-block">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-semibold">
                Welcome to the Future of Gaming
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground leading-tight">
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Play. Compete. Win
                </span>
              </h1>
              <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
                Experience premium competitive gaming with real prizes. Play Ludo, Chess, Poker, Free Fire, and PUBG
                with players worldwide.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link href="/games">
                <Button size="lg" className="glow-primary text-base md:text-lg px-8 h-12 md:h-14 group">
                  Explore Games
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base md:text-lg px-8 h-12 md:h-14 bg-transparent hover:bg-muted/50"
                >
                  Create Account
                </Button>
              </Link>
            </div>

            {/* Stats Grid - Enhanced with better styling and animations */}
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-12 md:pt-20 max-w-4xl mx-auto">
              <div className="p-4 md:p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/0 border border-primary/10 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/20 group cursor-pointer">
                <p className="text-2xl md:text-4xl font-black text-primary group-hover:scale-110 transition-transform">
                  78.2K+
                </p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1 font-semibold">Active Players</p>
              </div>
              <div className="p-4 md:p-6 rounded-2xl bg-gradient-to-br from-secondary/5 to-secondary/0 border border-secondary/10 hover:border-secondary/30 transition-all hover:shadow-lg hover:shadow-secondary/20 group cursor-pointer">
                <p className="text-2xl md:text-4xl font-black text-secondary group-hover:scale-110 transition-transform">
                  1358
                </p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1 font-semibold">Active Rooms</p>
              </div>
              <div className="p-4 md:p-6 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/0 border border-accent/10 hover:border-accent/30 transition-all hover:shadow-lg hover:shadow-accent/20 group cursor-pointer">
                <p className="text-2xl md:text-4xl font-black text-accent group-hover:scale-110 transition-transform">
                  ₹500L+
                </p>
                <p className="text-xs md:text-sm text-muted-foreground mt-1 font-semibold">Prize Pool</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games Section - Redesigned with smooth scroll and hover effects */}
      <section className="py-16 md:py-28 bg-gradient-to-b from-muted/30 to-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-semibold">
                <Flame className="w-4 h-4" />
                Featured Games
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-foreground">Choose Your Battle</h2>
            <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
              Play your favorite games with thousands of competitive players and win amazing prizes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {games.map((game, index) => (
              <div
                key={game.id}
                className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <GameCard {...game} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - New premium features showcase */}
      <section className="py-16 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold">
                <Eye className="w-4 h-4" />
                Why Choose GameX
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-foreground">Premium Experience</h2>
            <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">
              Built for serious gamers who demand the best
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="group p-6 md:p-8 rounded-2xl bg-gradient-to-br from-muted/50 to-muted/0 border border-border hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/10 animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-black text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section - New section added */}
      <section className="py-16 md:py-28 bg-gradient-to-b from-muted/20 to-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-foreground">How It Works</h2>
            <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">Get started in 3 simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "1", title: "Create Account", desc: "Sign up and verify your account in seconds" },
              { step: "2", title: "Add Funds", desc: "Securely add money to your wallet" },
              { step: "3", title: "Play & Win", desc: "Join rooms and start competing for prizes" },
            ].map((item, index) => (
              <div key={index} className="relative text-center group">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-black text-primary-foreground mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-primary/30">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 -right-1/3 w-1/3 h-0.5 bg-gradient-to-r from-primary to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - New social proof section */}
      <section className="py-16 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-foreground">Loved by Gamers</h2>
            <p className="text-muted-foreground md:text-lg max-w-2xl mx-auto">Join thousands of happy players</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="p-6 border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-lg">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="text-foreground mb-4 leading-relaxed text-sm">"{testimonial.comment}"</p>
                <div>
                  <p className="font-bold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.title}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section - New premium newsletter signup */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-t border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-foreground">Stay in the Game</h2>
            <p className="text-muted-foreground md:text-lg">
              Get exclusive tournament announcements, tips, and special offers delivered to your inbox
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
            <Button type="submit" className="glow-primary whitespace-nowrap">
              Subscribe
            </Button>
          </form>

          {subscribed && (
            <p className="text-sm text-secondary font-semibold animate-in fade-in duration-300">
              Thanks for subscribing! Check your email soon.
            </p>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-foreground">Ready to Level Up?</h2>
            <p className="text-lg text-muted-foreground">
              Join our growing community of competitive players and start winning today
            </p>
          </div>
          <Link href="/register">
            <Button size="lg" className="glow-primary px-8 h-12 text-base">
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer - Replaced with separate component */}
      <Footer />
    </div>
  )
}
