"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Clock, Trophy, Gamepad2 } from "lucide-react"

interface RoomCardProps {
  id: string
  gameId: string
  name: string
  game: string
  players: number
  maxPlayers: number
  entryFee: string
  prizePool: string
  status: "waiting" | "running" | "full"
  startsIn: string
}

const gameIcons: Record<string, string> = {
  ludo: "🎲",
  chess: "♟️",
  poker: "🎰",
  "free-fire": "🔥",
  pubg: "🎯",
}

const gameColors: Record<string, string> = {
  ludo: "from-blue-500 to-blue-600",
  chess: "from-purple-500 to-purple-600",
  poker: "from-red-500 to-red-600",
  "free-fire": "from-orange-500 to-orange-600",
  pubg: "from-green-500 to-green-600",
}

export function RoomCard({
  id,
  gameId,
  name,
  game,
  players,
  maxPlayers,
  entryFee,
  prizePool,
  status,
  startsIn,
}: RoomCardProps) {
  const isFull = status === "full" || players === maxPlayers
  const gameIcon = gameIcons[gameId as keyof typeof gameIcons] || "🎮"
  const colorClass = gameColors[gameId as keyof typeof gameColors] || "from-primary to-secondary"

  return (
    <Link href={`/room/${gameId}/${id}`} className="group">
      <Card className="overflow-hidden hover:shadow-2xl transition-all border border-border hover:border-primary/50 group-hover:-translate-y-1">
        <div
          className={`bg-gradient-to-br ${colorClass} p-4 flex items-center justify-between relative overflow-hidden group-hover:shadow-lg transition-all`}
        >
          <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white rounded-full blur-2xl" />
          </div>

          <div className="flex items-center gap-3 relative z-10">
            <div className="text-3xl p-2 bg-white/20 rounded-lg group-hover:scale-110 transition-transform duration-300">
              {gameIcon}
            </div>
            <div>
              <p className="text-white/80 text-xs font-bold uppercase tracking-wider">Game</p>
              <p className="text-white font-bold text-sm">{game}</p>
            </div>
          </div>

          <span
            className={`relative z-10 text-xs font-bold px-3 py-1.5 rounded-full transition-all ${
              status === "waiting"
                ? "bg-secondary/30 text-secondary border border-secondary/50"
                : status === "running"
                  ? "bg-primary/30 text-primary border border-primary/50"
                  : "bg-destructive/30 text-destructive border border-destructive/50"
            }`}
          >
            {status === "waiting" ? "Waiting" : status === "running" ? "Running" : "Full"}
          </span>
        </div>

        {/* Room Info */}
        <div className="p-5 space-y-4">
          {/* Room Name */}
          <div className="space-y-1">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Room</p>
            <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{name}</h4>
          </div>

          {/* Stats Grid - Redesigned with icons and better spacing */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-muted/50 group-hover:bg-primary/5 transition-all text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Users className="w-4 h-4 text-primary" />
              </div>
              <p className="text-xs font-bold text-foreground">
                {players}/{maxPlayers}
              </p>
              <p className="text-xs text-muted-foreground">Players</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50 group-hover:bg-secondary/5 transition-all text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Clock className="w-4 h-4 text-secondary" />
              </div>
              <p className="text-xs font-bold text-foreground">{startsIn}</p>
              <p className="text-xs text-muted-foreground">Starts In</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50 group-hover:bg-accent/5 transition-all text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Trophy className="w-4 h-4 text-accent" />
              </div>
              <p className="text-xs font-bold text-foreground">{prizePool}</p>
              <p className="text-xs text-muted-foreground">Prize</p>
            </div>
          </div>

          {/* Entry Fee */}
          <div className="flex items-center justify-between py-2 px-3 bg-muted/30 rounded-lg">
            <span className="text-xs font-bold text-muted-foreground uppercase">Entry Fee</span>
            <span className="text-sm font-bold text-primary">{entryFee}</span>
          </div>

          {/* Join Button - Enhanced with better styling and disabled state */}
          <Link href={`/room/${gameId}/${id}`} className="block">
            <Button
              className={`w-full glow-primary font-bold h-11 transition-all ${isFull && status !== "running" ? "opacity-50 cursor-not-allowed" : "group-hover:shadow-lg"}`}
              disabled={isFull && status !== "running"}
            >
              {isFull && status !== "running" ? (
                "Room Full"
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Gamepad2 className="w-4 h-4" />
                  Join Room
                </span>
              )}
            </Button>
          </Link>
        </div>
      </Card>
    </Link>
  )
}
