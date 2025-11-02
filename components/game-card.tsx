"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Zap, Trophy } from "lucide-react"

interface GameCardProps {
  id: string
  name: string
  icon: string
  players: number
  rooms: number
  prizePool: string
  color: string
}

export function GameCard({ id, name, icon, players, rooms, prizePool, color }: GameCardProps) {
  return (
    <Link href={`/games/${id}`} className="group">
      <Card
        className={`overflow-hidden cursor-pointer hover:shadow-2xl transition-all hover:-translate-y-2 border-0 bg-gradient-to-br ${color} relative h-full min-h-80`}
      >
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all" />

        {/* Animated background elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:blur-3xl transition-all opacity-0 group-hover:opacity-100" />

        <div className="p-6 text-white relative z-10 flex flex-col h-full">
          {/* Icon */}
          <div className="text-5xl mb-3 group-hover:scale-125 transition-transform duration-300">{icon}</div>

          {/* Title */}
          <h3 className="text-2xl font-black mb-1 text-white group-hover:text-white/90 transition-colors">{name}</h3>
          <p className="text-xs font-bold text-white/60 uppercase tracking-wider mb-4">Competitive Gaming</p>

          {/* Stats */}
          <div className="space-y-3 mb-6 flex-grow">
            <div className="flex items-center gap-2 text-sm text-white/90 group-hover:text-white transition-colors">
              <Users className="w-4 h-4" />
              <span className="font-semibold">{players.toLocaleString()} Players</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/90 group-hover:text-white transition-colors">
              <Zap className="w-4 h-4" />
              <span className="font-semibold">{rooms} Active Rooms</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/90 group-hover:text-white transition-colors">
              <Trophy className="w-4 h-4" />
              <span className="font-semibold">Prize: {prizePool}</span>
            </div>
          </div>

          {/* Button */}
          <Button
            size="sm"
            className="w-full bg-white text-black hover:bg-white/90 font-bold h-10 group-hover:shadow-lg group-hover:shadow-black/30 transition-all"
          >
            Play Now
          </Button>
        </div>

        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent group-hover:via-white transition-all" />
      </Card>
    </Link>
  )
}
