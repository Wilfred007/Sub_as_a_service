"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CheckCircle, XCircle, Loader2, ArrowUpRight, Wallet, Calendar, TrendingUp, Activity } from "lucide-react"

interface Transaction {
  id: string
  hash: string
  type: "subscription" | "payment" | "renewal"
  amount: string
  currency: "ETH" | "USDT"
  status: "pending" | "confirmed" | "failed"
  timestamp: Date
  planName?: string
  confirmations?: number
  maxConfirmations?: number
}

interface Subscription {
  id: string
  planName: string
  status: "active" | "expired" | "cancelled"
  nextBilling: Date
  amount: string
  currency: "ETH" | "USDT"
}

export default function UserDashboard() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: "1",
      hash: "0x1234...5678",
      type: "subscription",
      amount: "0.05",
      currency: "ETH",
      status: "confirmed",
      timestamp: new Date(Date.now() - 86400000),
      planName: "Pro Plan",
      confirmations: 12,
      maxConfirmations: 12,
    },
    {
      id: "2",
      hash: "0x9876...5432",
      type: "payment",
      amount: "100",
      currency: "USDT",
      status: "pending",
      timestamp: new Date(Date.now() - 3600000),
      planName: "Premium Plan",
      confirmations: 3,
      maxConfirmations: 12,
    },
    {
      id: "3",
      hash: "0xabcd...efgh",
      type: "renewal",
      amount: "0.03",
      currency: "ETH",
      status: "failed",
      timestamp: new Date(Date.now() - 7200000),
      planName: "Basic Plan",
    },
  ])

  const [subscription, setSubscription] = useState<Subscription>({
    id: "1",
    planName: "Pro Plan",
    status: "active",
    nextBilling: new Date(Date.now() + 2592000000), // 30 days from now
    amount: "0.05",
    currency: "ETH",
  })

  const getStatusIcon = (status: Transaction["status"]) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="h-4 w-4 text-chart-3" />
      case "pending":
        return <Loader2 className="h-4 w-4 text-chart-2 animate-spin" />
      case "failed":
        return <XCircle className="h-4 w-4 text-destructive" />
    }
  }

  const getStatusBadge = (status: Transaction["status"]) => {
    switch (status) {
      case "confirmed":
        return (
          <Badge variant="secondary" className="bg-chart-3/10 text-chart-3 hover:bg-chart-3/20 bg-green-200">
            Confirmed
          </Badge>
        )
      case "pending":
        return (
          <Badge variant="secondary" className="bg-chart-2/10 text-chart-2 hover:bg-chart-2/20 bg-blue-200">
            Pending
          </Badge>
        )
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
    }
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getDaysUntilBilling = () => {
    const now = new Date()
    const diffTime = subscription.nextBilling.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/diverse-user-avatars.png" />
                
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Transaction Tracking */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Transaction History</h2>
                <Button variant="outline" size="sm">
                  <ArrowUpRight className="h-4 w-4 mr-2" />
                  View All
                </Button>
              </div>

              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <Card key={transaction.id} className="border-border">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-4">
                          <div className="flex-shrink-0">{getStatusIcon(transaction.status)}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-2">
                              <p className="text-sm font-medium text-card-foreground">
                                {transaction.planName || "Payment"}
                              </p>
                              {getStatusBadge(transaction.status)}
                            </div>
                            <p className="text-xs text-muted-foreground mb-2">{formatDate(transaction.timestamp)}</p>
                            <p className="text-xs text-muted-foreground font-mono">{transaction.hash}</p>
                            {transaction.status === "pending" && transaction.confirmations && (
                              <div className="mt-3">
                                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                                  <span>Confirmations</span>
                                  <span>
                                    {transaction.confirmations}/{transaction.maxConfirmations}
                                  </span>
                                </div>
                                <Progress
                                  value={(transaction.confirmations / (transaction.maxConfirmations || 12)) * 100}
                                  className="h-2"
                                />
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-card-foreground">
                            {transaction.amount} {transaction.currency}
                          </p>
                          <p className="text-xs text-muted-foreground capitalize">{transaction.type}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Activity Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Transaction Activity</span>
                </CardTitle>
                <CardDescription>Your transaction history over the last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-muted rounded-lg">
                  <div className="text-center">
                    <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Chart visualization coming soon</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Subscription Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Wallet className="h-5 w-5" />
                  <span>Current Subscription</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Plan</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {subscription.planName}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge variant="secondary" className="bg-chart-3/10 text-chart-3">
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Amount</span>
                  <span className="text-sm font-medium">
                    {subscription.amount} {subscription.currency}
                  </span>
                </div>
                <Separator />
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Next Billing</span>
                    <span className="text-sm font-medium">{getDaysUntilBilling()} days</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {subscription.nextBilling.toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <Button className="w-full" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Manage Subscription
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Transactions</span>
                  <span className="text-lg font-bold text-card-foreground">{transactions.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Successful</span>
                  <span className="text-lg font-bold text-chart-3">
                    {transactions.filter((t) => t.status === "confirmed").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Pending</span>
                  <span className="text-lg font-bold text-chart-2">
                    {transactions.filter((t) => t.status === "pending").length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Failed</span>
                  <span className="text-lg font-bold text-destructive">
                    {transactions.filter((t) => t.status === "failed").length}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
