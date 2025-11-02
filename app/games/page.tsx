"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { RoomCard } from "@/components/room-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter } from "lucide-react"

const games = [
  { id: "ludo", name: "Ludo", icon: "🎲" },
  { id: "chess", name: "Chess", icon: "♟️" },
  { id: "poker", name: "Poker", icon: "🎰" },
  { id: "free-fire", name: "Free Fire", icon: "🔥" },
  { id: "pubg", name: "PUBG", icon: "🎯" },
]

// Mock room data
const allRooms = [
  {
    id: "room-1",
    gameId: "ludo",
    name: "Diamond Dice Arena",
    game: "Ludo",
    players: 2,
    maxPlayers: 4,
    entryFee: "₹10",
    prizePool: "₹40",
    status: "waiting" as const,
    startsIn: "2m",
  },
  {
    id: "room-2",
    gameId: "ludo",
    name: "Gold Rush Challenge",
    game: "Ludo",
    players: 4,
    maxPlayers: 4,
    entryFee: "₹20",
    prizePool: "₹80",
    status: "full" as const,
    startsIn: "Starting",
  },
  {
    id: "room-3",
    gameId: "chess",
    name: "Master Mind Clash",
    game: "Chess",
    players: 1,
    maxPlayers: 2,
    entryFee: "₹50",
    prizePool: "₹100",
    status: "waiting" as const,
    startsIn: "5m",
  },
  {
    id: "room-4",
    gameId: "chess",
    name: "Grandmaster Battle",
    game: "Chess",
    players: 2,
    maxPlayers: 2,
    entryFee: "₹100",
    prizePool: "₹200",
    status: "running" as const,
    startsIn: "Running",
  },
  {
    id: "room-5",
    gameId: "poker",
    name: "Poker Kings Table",
    game: "Poker",
    players: 5,
    maxPlayers: 8,
    entryFee: "₹100",
    prizePool: "₹800",
    status: "waiting" as const,
    startsIn: "1m",
  },
  {
    id: "room-6",
    gameId: "free-fire",
    name: "Commando Strike Force",
    game: "Free Fire",
    players: 3,
    maxPlayers: 4,
    entryFee: "₹50",
    prizePool: "₹200",
    status: "running" as const,
    startsIn: "Running",
  },
  {
    id: "room-7",
    gameId: "free-fire",
    name: "Elite Warriors Team",
    game: "Free Fire",
    players: 4,
    maxPlayers: 4,
    entryFee: "₹75",
    prizePool: "₹300",
    status: "full" as const,
    startsIn: "Starting",
  },
  {
    id: "room-8",
    gameId: "pubg",
    name: "PUBG Pro League",
    game: "PUBG",
    players: 2,
    maxPlayers: 4,
    entryFee: "₹200",
    prizePool: "₹800",
    status: "waiting" as const,
    startsIn: "3m",
  },
]

type SortOption = "newest" | "entryFee-low" | "entryFee-high" | "players"

export default function GamesPage() {
  const [selectedGame, setSelectedGame] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<SortOption>("newest")
  const [showFilters, setShowFilters] = useState(false)

  // Filter and sort rooms
  const filteredRooms = useMemo(() => {
    let rooms = allRooms

    // Filter by game
    if (selectedGame) {
      rooms = rooms.filter((room) => room.gameId === selectedGame)
    }

    // Filter by search term
    if (searchTerm) {
      rooms = rooms.filter(
        (room) =>
          room.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          room.game.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Sort rooms
    const sorted = [...rooms].sort((a, b) => {
      switch (sortBy) {
        case "entryFee-low":
          return Number.parseInt(a.entryFee.replace(/[^\d]/g, "")) - Number.parseInt(b.entryFee.replace(/[^\d]/g, ""))
        case "entryFee-high":
          return Number.parseInt(b.entryFee.replace(/[^\d]/g, "")) - Number.parseInt(a.entryFee.replace(/[^\d]/g, ""))
        case "players":
          return b.players - a.players
        default:
          return 0
      }
    })

    // Log filter action
    console.log("[GameRoomX] Rooms filtered:", {
      game: selectedGame || "all",
      searchTerm,
      sortBy,
      resultsCount: sorted.length,
      timestamp: new Date().toISOString(),
    })

    return sorted
  }, [selectedGame, searchTerm, sortBy])

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Game Rooms</h1>
          <p className="text-lg text-muted-foreground">Browse active rooms and join your favorite game instantly</p>
        </div>

        {/* Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search rooms..."
              className="pl-10 h-12"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Button
            variant={showFilters ? "default" : "outline"}
            onClick={() => setShowFilters(!showFilters)}
            className="md:w-auto h-12"
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* Filters Section */}
        {showFilters && (
          <div className="bg-muted/50 rounded-lg p-6 mb-8 space-y-6">
            <div>
              <h3 className="font-semibold text-foreground mb-3">Game Type</h3>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedGame === null ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedGame(null)}
                  className="glow-primary"
                >
                  All Games
                </Button>
                {games.map((game) => (
                  <Button
                    key={game.id}
                    variant={selectedGame === game.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedGame(game.id)}
                    className={selectedGame === game.id ? "glow-primary" : ""}
                  >
                    {game.icon} {game.name}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-3">Sort By</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { value: "newest" as SortOption, label: "Newest" },
                  { value: "entryFee-low" as SortOption, label: "Entry Fee (Low)" },
                  { value: "entryFee-high" as SortOption, label: "Entry Fee (High)" },
                  { value: "players" as SortOption, label: "Most Players" },
                ].map((option) => (
                  <Button
                    key={option.value}
                    variant={sortBy === option.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSortBy(option.value)}
                    className={sortBy === option.value ? "glow-primary" : ""}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results Info */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filteredRooms.length} room{filteredRooms.length !== 1 ? "s" : ""}
            {selectedGame && ` in ${games.find((g) => g.id === selectedGame)?.name}`}
          </p>
        </div>

        {/* Rooms Grid */}
        {filteredRooms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} {...room} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground mb-4">No rooms found</p>
            <Button
              onClick={() => {
                setSelectedGame(null)
                setSearchTerm("")
              }}
              variant="outline"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
