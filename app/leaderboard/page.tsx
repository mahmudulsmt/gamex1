"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function Leaderboard() {
  const [selectedGame, setSelectedGame] = useState("all")

  const games = [
    { id: "all", name: "All Games", icon: "🏆" },
    { id: "ludo", name: "Ludo", icon: "🎲" },
    { id: "chess", name: "Chess", icon: "♟️" },
    { id: "poker", name: "Poker", icon: "🎰" },
    { id: "free-fire", name: "Free Fire", icon: "🔥" },
    { id: "pubg", name: "PUBG", icon: "🎯" },
  ]

  const leaderboardData = [
    { rank: 1, name: "Raj Kumar", wins: 1250, earnings: "₹2,50,000", game: "Ludo", icon: "👨‍💻", badge: "🥇" },
    { rank: 2, name: "Priya Singh", wins: 1180, earnings: "₹2,10,000", game: "Chess", icon: "👩‍💻", badge: "🥈" },
    { rank: 3, name: "Arjun Patel", wins: 1050, earnings: "₹1,95,000", game: "Poker", icon: "👨‍🎓", badge: "🥉" },
    { rank: 4, name: "Neha Sharma", wins: 980, earnings: "₹1,75,000", game: "Free Fire", icon: "👩‍🎓" },
    { rank: 5, name: "Vikram Singh", wins: 920, earnings: "₹1,65,000", game: "PUBG", icon: "🧑‍🤝‍🧑" },
    { rank: 6, name: "Anjali Gupta", wins: 850, earnings: "₹1,50,000", game: "Ludo", icon: "👩‍🏫" },
    { rank: 7, name: "Rohan Verma", wins: 780, earnings: "₹1,40,000", game: "Chess", icon: "👨‍🎨" },
    { rank: 8, name: "Sakshi Desai", wins: 720, earnings: "₹1,25,000", game: "Poker", icon: "👩‍⚕️" },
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
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Leaderboard
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">See who's dominating the games</p>
        </div>
      </section>

      {/* Leaderboard Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Game Filter */}
          <div className="flex gap-2 overflow-x-auto pb-6 mb-12">
            {games.map((game) => (
              <Button
                key={game.id}
                variant={selectedGame === game.id ? "default" : "outline"}
                className={selectedGame === game.id ? "glow-primary" : "bg-transparent"}
                onClick={() => {
                  setSelectedGame(game.id)
                  console.log("[GameX] Leaderboard filter changed:", {
                    game: game.id,
                    timestamp: new Date().toISOString(),
                  })
                }}
              >
                <span className="mr-2">{game.icon}</span>
                {game.name}
              </Button>
            ))}
          </div>

          {/* Top 3 Podium */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {leaderboardData.slice(0, 3).map((player, index) => (
              <Card
                key={player.rank}
                className={`p-6 border border-border hover:shadow-lg transition-all ${
                  index === 0 ? "md:col-span-1 md:row-span-2 h-full" : ""
                } ${index === 1 ? "order-first md:order-none" : ""} ${index === 2 ? "order-last md:order-none" : ""}`}
              >
                <div className="text-center">
                  <p className="text-4xl mb-2">{player.badge}</p>
                  <p className="text-5xl font-black text-primary mb-2">{player.rank}</p>
                  <p className="text-2xl font-black text-foreground">{player.name}</p>
                  <p className="text-sm text-muted-foreground mb-4">{player.game}</p>
                  <div className="bg-muted/50 rounded-lg p-3 mb-4">
                    <p className="text-xs text-muted-foreground">Wins</p>
                    <p className="text-xl font-bold text-primary">{player.wins}</p>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">Total Earnings</p>
                    <p className="text-xl font-bold text-secondary">{player.earnings}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Full Leaderboard Table */}
          <Card className="overflow-hidden border border-border">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-muted/50 border-b border-border">
                    <th className="px-6 py-4 text-left text-sm font-bold text-foreground">Rank</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-foreground">Player</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-foreground">Game</th>
                    <th className="px-6 py-4 text-right text-sm font-bold text-foreground">Wins</th>
                    <th className="px-6 py-4 text-right text-sm font-bold text-foreground">Earnings</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboardData.map((player, index) => (
                    <tr key={player.rank} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                            {player.rank}
                          </span>
                          {index < 3 && <span className="text-lg">{player.badge}</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-foreground">{player.name}</td>
                      <td className="px-6 py-4 text-muted-foreground">{player.game}</td>
                      <td className="px-6 py-4 text-right font-bold text-primary">{player.wins}</td>
                      <td className="px-6 py-4 text-right font-bold text-secondary">{player.earnings}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
