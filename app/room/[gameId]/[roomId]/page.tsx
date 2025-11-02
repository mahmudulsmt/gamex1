"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Users, Clock, Trophy, Zap, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import Link from "next/link"

// Mock room data
const roomsData: Record<string, Record<string, any>> = {
  ludo: {
    "room-1": {
      id: "room-1",
      gameId: "ludo",
      name: "Diamond Dice Arena",
      game: "Ludo",
      description: "Classic Ludo game for 4 players - Fast-paced and exciting",
      entryFee: "₹10",
      prizePool: "₹40",
      prizeDistribution: [
        { position: "1st Place", amount: "₹25", percentage: "62.5%" },
        { position: "2nd Place", amount: "₹10", percentage: "25%" },
        { position: "3rd Place", amount: "₹5", percentage: "12.5%" },
      ],
      players: 2,
      maxPlayers: 4,
      status: "waiting",
      startsIn: "2:45",
      playersInfo: [
        { id: "1", name: "GamerPro", level: "Gold", wins: 234 },
        { id: "2", name: "LuckyDice", level: "Silver", wins: 156 },
      ],
      gameRules: [
        "Roll dice to move tokens",
        "First to get all tokens home wins",
        "Can capture opponent tokens",
        "Game timeout after 30 minutes",
      ],
    },
  },
  chess: {
    "room-3": {
      id: "room-3",
      gameId: "chess",
      name: "Master Mind Clash",
      game: "Chess",
      description: "Strategic chess match - Perfect for serious players",
      entryFee: "₹50",
      prizePool: "₹100",
      prizeDistribution: [
        { position: "1st Place", amount: "₹60", percentage: "60%" },
        { position: "2nd Place", amount: "₹40", percentage: "40%" },
      ],
      players: 1,
      maxPlayers: 2,
      status: "waiting",
      startsIn: "5:30",
      playersInfo: [{ id: "3", name: "ChessMaster", level: "Platinum", wins: 512 }],
      gameRules: [
        "Standard chess rules apply",
        " 15 minutes per player",
        "Checkmate wins the game",
        "Draw if offered and accepted",
      ],
    },
  },
}

export default function RoomPage({ params }: { params: { gameId: string; roomId: string } }) {
  const [joining, setJoining] = useState(false)
  const [joined, setJoined] = useState(false)
  const [showRules, setShowRules] = useState(true)

  const room = roomsData[params.gameId]?.[params.roomId]

  if (!room) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-lg text-muted-foreground">Room not found</p>
        </div>
      </div>
    )
  }

  const isFull = room.players === room.maxPlayers
  const canJoin = !isFull && room.status === "waiting" && !joined

  const handleJoinRoom = () => {
    setJoining(true)

    // Log join action
    console.log("[GameRoomX] Player joined room:", {
      roomId: room.id,
      roomName: room.name,
      gameId: params.gameId,
      gameName: room.game,
      entryFee: room.entryFee,
      timestamp: new Date().toISOString(),
      action: "room_join",
    })

    // Simulate joining delay
    setTimeout(() => {
      setJoining(false)
      setJoined(true)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Room Header */}
        <div className="mb-8">
          <Link
            href={`/games/${params.gameId}`}
            className="text-primary hover:text-primary/80 transition-colors mb-4 inline-block"
          >
            ← Back to {room.game}
          </Link>

          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">{room.name}</h1>
              <p className="text-lg text-muted-foreground">{room.description}</p>
            </div>

            <div
              className={`text-xs font-bold px-4 py-2 rounded-full ${
                room.status === "waiting"
                  ? "bg-secondary/20 text-secondary"
                  : room.status === "running"
                    ? "bg-primary/20 text-primary"
                    : "bg-destructive/20 text-destructive"
              }`}
            >
              {room.status === "waiting"
                ? "Waiting for Players"
                : room.status === "running"
                  ? "Game Running"
                  : "Game Full"}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="p-4 border-border">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <Users className="w-4 h-4" />
                  <span>Players</span>
                </div>
                <p className="text-2xl font-bold text-foreground">
                  {room.players}/{room.maxPlayers}
                </p>
              </Card>

              <Card className="p-4 border-border">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <Clock className="w-4 h-4" />
                  <span>Starts In</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{room.startsIn}</p>
              </Card>

              <Card className="p-4 border-border">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <Trophy className="w-4 h-4" />
                  <span>Prize Pool</span>
                </div>
                <p className="text-2xl font-bold text-secondary">{room.prizePool}</p>
              </Card>

              <Card className="p-4 border-border">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <Zap className="w-4 h-4" />
                  <span>Entry Fee</span>
                </div>
                <p className="text-2xl font-bold text-accent">{room.entryFee}</p>
              </Card>
            </div>

            {/* Prize Distribution */}
            <Card className="p-6 border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">Prize Distribution</h3>
              <div className="space-y-4">
                {room.prizeDistribution.map((prize: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <Trophy className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-semibold text-foreground">{prize.position}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary text-lg">{prize.amount}</p>
                      <p className="text-xs text-muted-foreground">{prize.percentage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Players in Room */}
            <Card className="p-6 border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">Players in Room</h3>
              <div className="space-y-3">
                {room.playersInfo.map((player: any, index: number) => (
                  <div key={player.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center font-bold">
                        {player.name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{player.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {player.level} • {player.wins} wins
                        </p>
                      </div>
                    </div>
                    <div className={`text-sm font-semibold ${index === 0 ? "text-secondary" : "text-foreground"}`}>
                      #{index + 1}
                    </div>
                  </div>
                ))}

                {/* Empty Slots */}
                {Array.from({ length: room.maxPlayers - room.players }).map((_, index) => (
                  <div key={`empty-${index}`} className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg opacity-50">
                    <div className="w-10 h-10 rounded-lg bg-border flex items-center justify-center">
                      <Users className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">Waiting for player...</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Game Rules Tab */}
            <div>
              <div className="flex gap-2 mb-6">
                <Button
                  variant={showRules ? "default" : "outline"}
                  onClick={() => setShowRules(true)}
                  className={showRules ? "glow-primary" : ""}
                >
                  Game Rules
                </Button>
                <Button
                  variant={!showRules ? "default" : "outline"}
                  onClick={() => setShowRules(false)}
                  className={!showRules ? "glow-primary" : ""}
                >
                  Room Info
                </Button>
              </div>

              {showRules ? (
                <Card className="p-6 border-border">
                  <h3 className="text-xl font-bold text-foreground mb-6">Game Rules</h3>
                  <ul className="space-y-3">
                    {room.gameRules.map((rule: string, index: number) => (
                      <li key={index} className="flex gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ) : (
                <Card className="p-6 border-border space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Room ID</p>
                    <p className="font-mono text-foreground font-bold">ROOM-{room.id.toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Created</p>
                    <p className="text-foreground">Today at {new Date().toLocaleTimeString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Status</p>
                    <p className="text-foreground capitalize font-semibold">{room.status}</p>
                  </div>
                </Card>
              )}
            </div>
          </div>

          {/* Sidebar - Join Section */}
          <div className="lg:col-span-1">
            <Card className="p-6 md:p-8 border-border sticky top-20 space-y-6">
              {/* Fee Summary */}
              <div>
                <h3 className="font-bold text-foreground mb-4">Entry Summary</h3>
                <div className="space-y-3 p-4 bg-muted/50 rounded-lg mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Entry Fee</span>
                    <span className="font-semibold text-foreground">{room.entryFee}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Platform Fee</span>
                    <span className="font-semibold text-foreground">Free</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="font-bold text-primary text-lg">{room.entryFee}</span>
                  </div>
                </div>
              </div>

              {/* Warnings */}
              {isFull && (
                <div className="p-4 bg-destructive/10 border border-destructive/30 rounded-lg flex gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-destructive font-medium">Room is full. Try another room.</p>
                </div>
              )}

              {joined && (
                <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-primary font-medium">Room joined successfully!</p>
                    <p className="text-xs text-primary/70 mt-1">You'll be redirected to the game shortly...</p>
                  </div>
                </div>
              )}

              {/* Join Button */}
              <Button
                onClick={handleJoinRoom}
                disabled={!canJoin || joining || joined}
                className="w-full h-12 glow-primary text-base font-semibold"
              >
                {joining ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Joining...
                  </>
                ) : joined ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Joined
                  </>
                ) : isFull ? (
                  "Room Full"
                ) : (
                  "Join Room Now"
                )}
              </Button>

              {!canJoin && !joined && (
                <p className="text-xs text-muted-foreground text-center">Please login to join this room</p>
              )}

              {/* Trust Badges */}
              <div className="space-y-2 pt-4 border-t border-border">
                <p className="text-xs font-semibold text-foreground mb-3">Why Play Here?</p>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex gap-2">
                    <div className="text-primary">✓</div>
                    <span>100% Fair & Secure</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="text-primary">✓</div>
                    <span>Instant Payouts</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="text-primary">✓</div>
                    <span>24/7 Support</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
