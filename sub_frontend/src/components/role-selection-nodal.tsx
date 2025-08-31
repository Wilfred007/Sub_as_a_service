"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  const handleChoice = (role: "user" | "admin") => {
    setOpen(false)
    if (role === "user") {
      router.push("/signup/user")
    } else if (role === "admin") {
      router.push("/signup/admin")
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      {/* Get Started Button */}
      <button onClick={() => setOpen(true)} className="px-6 py-3 bg-blue-600 text-white rounded-lg">
        Get Started
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center">
            <h2 className="text-lg font-semibold mb-4">Sign up as:</h2>
            <div className="flex flex-col gap-3">
              <button onClick={() => handleChoice("user")} className="px-4 py-2 bg-green-500 text-white rounded-lg">
                User
              </button>
              <button onClick={() => handleChoice("admin")} className="px-4 py-2 bg-red-500 text-white rounded-lg">
                Admin
              </button>
              <button onClick={() => setOpen(false)} className="px-4 py-2 bg-gray-300 rounded-lg">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
