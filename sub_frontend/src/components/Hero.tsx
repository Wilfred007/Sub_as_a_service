"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Zap, Globe, X, User, UserCog } from "lucide-react"

export default function Hero() {
  const [showRoleModal, setShowRoleModal] = useState(false)
  const router = useRouter()

  const handleGetStarted = () => {
    setShowRoleModal(true)
  }

  const handleRoleChoice = (role: "user" | "admin") => {
    setShowRoleModal(false)
    if (role === "user") {
      router.push("/Planlist")
    } else if (role === "admin") {
      router.push("/AdminPage")
    }
  }

  return (
    <>
      <div
        className={`min-h-screen bg-gradient-to-br from-background via-background to-muted transition-all duration-300 ${showRoleModal ? "blur-sm" : ""}`}
      >
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="max-w-4xl mx-auto text-center">
            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance">
              Unlock the Future of <span className="text-primary text-rose-500">Subscriptions</span> with Web3
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Seamless payments in ETH/USDT. Experience true decentralization and convenience with our next-generation
              subscription platform.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button size="lg" className="text-lg px-8 py-6 group" onClick={handleGetStarted}>
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                Watch Demo
              </Button>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              <div className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Secure & Decentralized</h3>
                <p className="text-muted-foreground text-pretty">
                  Built on blockchain technology for maximum security and transparency in all transactions.
                </p>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Zap className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Lightning Fast</h3>
                <p className="text-muted-foreground text-pretty">
                  Instant payments and subscription management with optimized smart contracts.
                </p>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-sm border border-border hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Globe className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">Global Access</h3>
                <p className="text-muted-foreground text-pretty">
                  Accept payments from anywhere in the world with ETH and USDT support.
                </p>
              </div>
            </div>

            {/* Stats Section */}
            <div className="mt-20 pt-16 border-t border-border">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">10K+</div>
                  <div className="text-muted-foreground">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">$2M+</div>
                  <div className="text-muted-foreground">Volume Processed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">99.9%</div>
                  <div className="text-muted-foreground">Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-muted-foreground">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showRoleModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50 animate-in fade-in duration-200">
          <div className="bg-card p-8 rounded-2xl shadow-2xl w-[480px] max-w-[90vw] border border-border animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold text-card-foreground mb-2 text-white">Choose Your Path</h2>
                <p className="text-muted-foreground text-white">Select how you would like to join our Web3 subscription platform</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowRoleModal(false)}
                className="h-10 w-10 p-0 hover:bg-destructive/10 hover:text-destructive rounded-full"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-4">
              <div
                onClick={() => handleRoleChoice("user")}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] hover:border-primary/50"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <User className="h-6 w-6 text-primary text-blue-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors text-white">
                      Join as User
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed text-white">
                      Subscribe to plans, manage your subscriptions, and enjoy seamless Web3 payments with ETH and USDT.
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </div>

              <div
                onClick={() => handleRoleChoice("admin")}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] hover:border-accent/50"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <UserCog className="h-6 w-6 text-accent text-blue-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-card-foreground text-white mb-2 group-hover:text-accent transition-colors">
                      Join as Admin
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed text-white">
                      Create and manage subscription plans, track analytics, and build your Web3 subscription business.
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border/50">
              <p className="text-xs text-muted-foreground text-center text-white">
                You can always switch roles later in your account settings
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
