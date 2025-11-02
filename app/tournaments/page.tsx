"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Users, Trophy } from "lucide-react"

export default function Tournaments() {
  const tournaments = [
    {
      id: 1,
      name: "Grand Ludo Championship 2025",
      game: "Ludo",
      icon: "🎲",
      startDate: "Jan 25, 2025",
      players: 1250,
      prizePool: "₹50,00,000",
      status: "Live",
    },
    {
      id: 2,
      name: "Chess Masters Tournament",
      game: "Chess",
      icon: "♟️",
      startDate: "Feb 1, 2025",
      players: 850,
      prizePool: "₹35,00,000",
      status: "Coming Soon",
    },
    {
      id: 3,
      name: "Poker Pro League",
      game: "Poker",
      icon: "🎰",
      startDate: "Feb 10, 2025",
      players: 620,
      prizePool: "₹45,00,000",
      status: "Coming Soon",
    },
    {
      id: 4,
      name: "Free Fire Fighters Cup",
      game: "Free Fire",
      icon: "🔥",
      startDate: "Feb 15, 2025",
      players: 2100,
      prizePool: "₹60,00,000",
      status: "Coming Soon",
    },
    {
      id: 5,
      name: "PUBG World Cup",
      game: "PUBG",
      icon: "🎯",
      startDate: "Mar 1, 2025",
      players: 1800,
      prizePool: "₹75,00,000",
      status: "Coming Soon",
    },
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
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Tournaments
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Compete for massive prize pools in epic gaming tournaments
          </p>
        </div>
      </section>

      {/* Tournaments Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
            {tournaments.map((tournament) => (
              <Card
                key={tournament.id}
                className="overflow-hidden border border-border hover:shadow-xl hover:border-primary/30 transition-all group"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Left Side - Game Info */}
                  <div className="md:w-1/3 bg-gradient-to-br from-muted to-muted/50 p-6 md:p-8 flex flex-col items-center justify-center text-center">
                    <p className="text-6xl mb-4 group-hover:scale-110 transition-transform">{tournament.icon}</p>
                    <h3 className="font-black text-lg text-foreground mb-2">{tournament.name}</h3>
                    <p className="text-sm text-muted-foreground">{tournament.game}</p>
                  </div>

                  {/* Right Side - Tournament Details */}
                  <div className="md:w-2/3 p-6 md:p-8 flex flex-col justify-between">
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <Calendar className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Starts</span>
                        </div>
                        <p className="font-bold text-foreground">{tournament.startDate}</p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <Users className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Players</span>
                        </div>
                        <p className="font-bold text-foreground">{tournament.players}</p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <Trophy className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase">Prize</span>
                        </div>
                        <p className="font-bold text-primary">{tournament.prizePool}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                          tournament.status === "Live"
                            ? "bg-primary/20 text-primary border border-primary/50"
                            : "bg-secondary/20 text-secondary border border-secondary/50"
                        }`}
                      >
                        {tournament.status === "Live" && <span className="animate-pulse">● </span>}
                        {tournament.status}
                      </span>
                      <Button className="glow-primary font-bold">
                        {tournament.status === "Live" ? "Join Now" : "Notify Me"}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
