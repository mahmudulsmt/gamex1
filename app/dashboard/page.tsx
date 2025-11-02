"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Wallet,
  History,
  Trophy,
  LogOut,
  Settings,
  Bell,
  CreditCard,
  ArrowUpRight,
  ArrowDownLeft,
  Target,
} from "lucide-react"
import Link from "next/link"

// Mock user data
const userData = {
  id: "player-001",
  name: "Raj Kumar",
  username: "GamerPro",
  email: "raj@example.com",
  level: "Gold",
  joinedDate: "2024-01-15",
  totalWins: 234,
  totalGames: 512,
  winRate: "45.7%",
}

// Mock wallet data
const walletData = {
  balance: 2850.5,
  bonus: 500.0,
  withdrawable: 2350.5,
}

// Mock active rooms
const activeRooms = [
  {
    id: "room-1",
    name: "Diamond Dice Arena",
    game: "Ludo",
    entryFee: "₹10",
    status: "running",
    joinedAt: "2 mins ago",
    players: [
      { name: "You", status: "playing" },
      { name: "Player2", status: "playing" },
      { name: "Player3", status: "playing" },
      { name: "Player4", status: "playing" },
    ],
  },
  {
    id: "room-2",
    name: "Chess Blitz",
    game: "Chess",
    entryFee: "₹50",
    status: "waiting",
    joinedAt: "30 secs ago",
    players: [
      { name: "You", status: "waiting" },
      { name: "Opponent", status: "ready" },
    ],
  },
]

// Mock transaction history
const transactions = [
  {
    id: "txn-1",
    type: "win",
    game: "Ludo",
    amount: 85,
    room: "Diamond Dice Arena",
    date: "2025-01-02T14:30:00",
    status: "completed",
  },
  {
    id: "txn-2",
    type: "entry",
    game: "Chess",
    amount: -50,
    room: "Master Mind Clash",
    date: "2025-01-02T14:00:00",
    status: "completed",
  },
  {
    id: "txn-3",
    type: "bonus",
    game: "New Year Bonus",
    amount: 100,
    room: "Promotional Bonus",
    date: "2025-01-01T00:00:00",
    status: "completed",
  },
  {
    id: "txn-4",
    type: "withdrawal",
    game: "Bank Transfer",
    amount: -500,
    room: "HDFC Bank",
    date: "2024-12-31T10:30:00",
    status: "completed",
  },
  {
    id: "txn-5",
    type: "win",
    game: "Poker",
    amount: 250,
    room: "Poker Kings Table",
    date: "2024-12-30T19:45:00",
    status: "completed",
  },
]

export default function DashboardPage() {
  const [selectedTab, setSelectedTab] = useState("overview")

  const handleLogout = () => {
    console.log("[GameRoomX] Player logged out:", {
      userId: userData.id,
      username: userData.username,
      timestamp: new Date().toISOString(),
      action: "logout",
    })
  }

  const handleWithdraw = (amount: number) => {
    console.log("[GameRoomX] Withdrawal initiated:", {
      userId: userData.id,
      amount,
      timestamp: new Date().toISOString(),
      action: "withdrawal_request",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Welcome back, {userData.name}!</h1>
            <p className="text-muted-foreground">Manage your games, wallet, and account here</p>
          </div>

          <div className="flex gap-2">
            <Link href="/dashboard/settings">
              <Button variant="outline" size="icon">
                <Settings className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/dashboard/notifications">
              <Button variant="outline" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
            </Link>
            <Button onClick={handleLogout} variant="outline">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 border-border">
            <p className="text-sm text-muted-foreground mb-2">Total Wins</p>
            <p className="text-3xl font-bold text-primary">{userData.totalWins}</p>
          </Card>
          <Card className="p-6 border-border">
            <p className="text-sm text-muted-foreground mb-2">Win Rate</p>
            <p className="text-3xl font-bold text-secondary">{userData.winRate}</p>
          </Card>
          <Card className="p-6 border-border">
            <p className="text-sm text-muted-foreground mb-2">Level</p>
            <p className="text-3xl font-bold text-accent">{userData.level}</p>
          </Card>
          <Card className="p-6 border-border">
            <p className="text-sm text-muted-foreground mb-2">Total Games</p>
            <p className="text-3xl font-bold text-foreground">{userData.totalGames}</p>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="rooms">My Rooms</TabsTrigger>
            <TabsTrigger value="wallet">Wallet</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Card */}
              <Card className="p-6 border-border">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary-foreground">{userData.name[0]}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{userData.name}</h3>
                  <p className="text-sm text-muted-foreground">@{userData.username}</p>
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="text-foreground font-medium">{userData.email}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Member Since</p>
                    <p className="text-foreground font-medium">{new Date(userData.joinedDate).toLocaleDateString()}</p>
                  </div>
                </div>

                <Button className="w-full mt-6 glow-primary">Edit Profile</Button>
              </Card>

              {/* Wallet Summary */}
              <Card className="p-6 border-border lg:col-span-2 bg-gradient-to-br from-primary/5 to-transparent">
                <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-primary" />
                  Wallet Balance
                </h3>

                <div className="space-y-4">
                  <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <p className="text-sm text-muted-foreground mb-1">Total Balance</p>
                    <p className="text-3xl font-bold text-primary">₹{walletData.balance.toFixed(2)}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Withdrawable</p>
                      <p className="text-lg font-bold text-foreground">₹{walletData.withdrawable.toFixed(2)}</p>
                    </div>
                    <div className="p-4 bg-secondary/10 rounded-lg">
                      <p className="text-xs text-muted-foreground mb-1">Bonus Balance</p>
                      <p className="text-lg font-bold text-secondary">₹{walletData.bonus.toFixed(2)}</p>
                    </div>
                  </div>

                  <Button className="w-full glow-primary" onClick={() => handleWithdraw(walletData.withdrawable)}>
                    <CreditCard className="w-4 h-4 mr-2" />
                    Withdraw Funds
                  </Button>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* My Rooms Tab */}
          <TabsContent value="rooms" className="space-y-6">
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Active Rooms
            </h3>

            {activeRooms.length > 0 ? (
              <div className="space-y-4">
                {activeRooms.map((room) => (
                  <Card key={room.id} className="p-6 border-border hover:shadow-lg transition-all">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-foreground mb-2">{room.name}</h4>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span>Game: {room.game}</span>
                          <span>Entry: {room.entryFee}</span>
                          <span>Joined: {room.joinedAt}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          className={`text-xs font-bold px-3 py-1 rounded-full ${
                            room.status === "running" ? "bg-primary/20 text-primary" : "bg-secondary/20 text-secondary"
                          }`}
                        >
                          {room.status === "running" ? "Playing" : "Waiting"}
                        </span>
                        <Link href={`/room/ludo/${room.id}`}>
                          <Button size="sm" className="glow-primary">
                            View Room
                          </Button>
                        </Link>
                      </div>
                    </div>

                    {/* Players in room */}
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-xs text-muted-foreground mb-2">Players ({room.players.length})</p>
                      <div className="flex gap-2">
                        {room.players.map((player, idx) => (
                          <div key={idx} className="flex items-center gap-1 px-2 py-1 bg-muted/50 rounded text-xs">
                            <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center">
                              <div
                                className={`w-2 h-2 rounded-full ${
                                  player.status === "playing" ? "bg-primary" : "bg-secondary"
                                }`}
                              />
                            </div>
                            <span>{player.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 border-border text-center">
                <p className="text-muted-foreground mb-4">No active rooms</p>
                <Link href="/games">
                  <Button className="glow-primary">Join a Game</Button>
                </Link>
              </Card>
            )}
          </TabsContent>

          {/* Wallet Tab */}
          <TabsContent value="wallet" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Balance Cards */}
              <Card className="p-6 border-border bg-gradient-to-br from-primary/10 to-transparent">
                <p className="text-sm text-muted-foreground mb-2">Total Balance</p>
                <p className="text-4xl font-bold text-primary mb-4">₹{walletData.balance.toFixed(2)}</p>
                <Button className="w-full glow-primary" size="sm">
                  <ArrowDownLeft className="w-4 h-4 mr-2" />
                  Add Funds
                </Button>
              </Card>

              <Card className="p-6 border-border bg-gradient-to-br from-secondary/10 to-transparent">
                <p className="text-sm text-muted-foreground mb-2">Bonus Balance</p>
                <p className="text-4xl font-bold text-secondary mb-4">₹{walletData.bonus.toFixed(2)}</p>
                <Button className="w-full bg-transparent" variant="outline" size="sm">
                  <Trophy className="w-4 h-4 mr-2" />
                  How to Earn
                </Button>
              </Card>

              <Card className="p-6 border-border bg-gradient-to-br from-accent/10 to-transparent">
                <p className="text-sm text-muted-foreground mb-2">Withdrawable</p>
                <p className="text-4xl font-bold text-accent mb-4">₹{walletData.withdrawable.toFixed(2)}</p>
                <Button
                  className="w-full glow-primary"
                  size="sm"
                  onClick={() => handleWithdraw(walletData.withdrawable)}
                >
                  <ArrowUpRight className="w-4 h-4 mr-2" />
                  Withdraw
                </Button>
              </Card>
            </div>

            {/* Payment Methods */}
            <Card className="p-6 border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">Saved Payment Methods</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">HDFC Bank</p>
                      <p className="text-xs text-muted-foreground">Account ending in 7842</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">ICICI Credit Card</p>
                      <p className="text-xs text-muted-foreground">Card ending in 4567</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4 bg-transparent">
                Add Payment Method
              </Button>
            </Card>
          </TabsContent>

          {/* Transaction History Tab */}
          <TabsContent value="history" className="space-y-6">
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              Transaction History
            </h3>

            <Card className="p-0 border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 border-b border-border">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Type</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Game/Reference</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Date</th>
                      <th className="px-6 py-4 text-right font-semibold text-foreground">Amount</th>
                      <th className="px-6 py-4 text-left font-semibold text-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((txn) => (
                      <tr key={txn.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            {txn.type === "win" && <ArrowUpRight className="w-4 h-4 text-primary" />}
                            {txn.type === "entry" && <ArrowDownLeft className="w-4 h-4 text-destructive" />}
                            {txn.type === "bonus" && <Trophy className="w-4 h-4 text-secondary" />}
                            {txn.type === "withdrawal" && <CreditCard className="w-4 h-4 text-accent" />}
                            <span className="capitalize font-medium text-foreground">{txn.type}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">{txn.room}</td>
                        <td className="px-6 py-4 text-muted-foreground">
                          {new Date(txn.date).toLocaleDateString()} {new Date(txn.date).toLocaleTimeString()}
                        </td>
                        <td
                          className={`px-6 py-4 text-right font-semibold ${txn.amount > 0 ? "text-primary" : "text-foreground"}`}
                        >
                          {txn.amount > 0 ? "+" : ""}₹{Math.abs(txn.amount).toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/20 text-primary capitalize">
                            {txn.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
