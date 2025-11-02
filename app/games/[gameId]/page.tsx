"use client"

import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"

const gameDetails: Record<string, any> = {
  ludo: {
    name: "Ludo",
    icon: "🎲",
    description: "Classic Ludo game - Race your tokens to victory",
    players: 15420,
    rooms: 234,
    prizePool: "₹50L+",
    rules: [
      "Roll the dice to move your tokens",
      "Reach home before your opponents",
      "Capture opponent tokens by landing on them",
      "First player to reach home with all tokens wins",
    ],
  },
  chess: {
    name: "Chess",
    icon: "♟️",
    description: "Strategic chess - Test your mind against skilled players",
    players: 12890,
    rooms: 189,
    prizePool: "₹30L+",
    rules: [
      "Move pieces according to chess rules",
      "Protect your king at all costs",
      "Checkmate your opponent to win",
      "Each piece has unique movement patterns",
    ],
  },
  poker: {
    name: "Poker",
    icon: "🎰",
    description: "High-stakes poker - Test your luck and strategy",
    players: 8954,
    rooms: 156,
    prizePool: "₹75L+",
    rules: [
      "Bet strategically based on your hand",
      "Highest hand wins the pot",
      "Bluff wisely to deceive opponents",
      "Know when to fold and when to go all-in",
    ],
  },
  "free-fire": {
    name: "Free Fire",
    icon: "🔥",
    description: "Intense battle royale - Be the last one standing",
    players: 22340,
    rooms: 412,
    prizePool: "₹100L+",
    rules: [
      "Land on the map and collect weapons",
      "Eliminate other players to survive",
      "Avoid the shrinking play zone",
      "Last player standing wins",
    ],
  },
  pubg: {
    name: "PUBG",
    icon: "🎯",
    description: "Ultimate survival shooter - Fight for glory",
    players: 19870,
    rooms: 367,
    prizePool: "₹120L+",
    rules: [
      "Land and gather weapons and items",
      "Eliminate opponents to advance",
      "Stay within the safe zone",
      "Be the last team standing",
    ],
  },
}

export default function GamePage({ params }: { params: { gameId: string } }) {
  const game = gameDetails[params.gameId]

  if (!game) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-lg text-muted-foreground">Game not found</p>
        </div>
      </div>
    )
  }

  console.log("[GameRoomX] Game page viewed:", {
    gameId: params.gameId,
    gameName: game.name,
    timestamp: new Date().toISOString(),
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Game Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-6xl">{game.icon}</span>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">{game.name}</h1>
              <p className="text-lg text-muted-foreground mt-2">{game.description}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 md:gap-12">
            <div>
              <p className="text-3xl font-bold text-primary">{game.players.toLocaleString()}</p>
              <p className="text-muted-foreground">Active Players</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-secondary">{game.rooms}</p>
              <p className="text-muted-foreground">Active Rooms</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">{game.prizePool}</p>
              <p className="text-muted-foreground">Prize Pool</p>
            </div>
          </div>
        </div>

        {/* Rules Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <Card className="p-8 border-border">
            <h2 className="text-2xl font-bold text-foreground mb-6">How to Play</h2>
            <ul className="space-y-4">
              {game.rules.map((rule: string, index: number) => (
                <li key={index} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold text-primary">{index + 1}</span>
                  </div>
                  <p className="text-foreground">{rule}</p>
                </li>
              ))}
            </ul>
          </Card>

          <div className="space-y-6">
            <Card className="p-8 border-border bg-gradient-to-br from-primary/5 to-transparent">
              <h3 className="text-xl font-bold text-foreground mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-foreground">
                  <span>Minimum Entry Fee</span>
                  <span className="font-semibold">₹10</span>
                </div>
                <div className="flex justify-between text-foreground">
                  <span>Average Players/Room</span>
                  <span className="font-semibold">4-8</span>
                </div>
                <div className="flex justify-between text-foreground">
                  <span>Game Duration</span>
                  <span className="font-semibold">5-30 mins</span>
                </div>
                <div className="flex justify-between text-foreground">
                  <span>Win Rate</span>
                  <span className="font-semibold">20-50%</span>
                </div>
              </div>
            </Card>

            <Card className="p-8 border-border bg-gradient-to-br from-secondary/5 to-transparent">
              <h3 className="text-xl font-bold text-foreground mb-4">Tips to Win</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Practice regularly to improve skills</li>
                <li>✓ Study successful player strategies</li>
                <li>✓ Manage your bankroll wisely</li>
                <li>✓ Stay focused during gameplay</li>
                <li>✓ Learn from losses and adapt</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
