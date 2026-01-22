"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useToast } from "@/hooks/use-toast"

export interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  // Check if user is logged in on initial load
  useEffect(() => {
    const checkAuth = () => {
      const currentUserEmail = localStorage.getItem("medease_current_user")
      if (!currentUserEmail) {
        setIsLoading(false)
        return
      }

      const storedUsers = localStorage.getItem("medease_users")
      if (storedUsers) {
        try {
          const users = JSON.parse(storedUsers)
          const currentUser = users.find((u: User) => u.email === currentUserEmail)
          if (currentUser) {
            setUser(currentUser)
            setIsAuthenticated(true)
          }
        } catch (error) {
          console.error("Error parsing stored users:", error)
        }
      }
      setIsLoading(false)
    }

    checkAuth()
    window.addEventListener("storage", checkAuth)
    return () => window.removeEventListener("storage", checkAuth)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // For demo purposes, we're using localStorage instead of a real backend
    // In a real app, this would be an API call with proper password hashing

    // Get users from localStorage
    const storedUsers = localStorage.getItem("medease_users")
    let users = []

    if (storedUsers) {
      try {
        users = JSON.parse(storedUsers)
      } catch (error) {
        console.error("Error parsing stored users:", error)
        toast({
          title: "Login failed",
          description: "An error occurred. Please try again.",
          variant: "destructive",
        })
        return false
      }
    }

    // Check if this is the first login and no users exist yet
    if (users.length === 0 && email === "user@example.com" && password === "password123") {
      // Create a default user for demo purposes
      const newUser = {
        id: "1",
        name: "Demo User",
        email: "user@example.com",
        createdAt: new Date().toISOString(),
      }

      users.push(newUser)
      localStorage.setItem("medease_users", JSON.stringify(users))
      localStorage.setItem("medease_current_user", email)

      setUser(newUser)
      setIsAuthenticated(true)

      toast({
        title: "Login successful",
        description: "Welcome to MedEase!",
      })
      return true
    }

    // Find user with matching email
    const user = users.find((u: User) => u.email === email)

    // In a real app, you would verify the password hash here
    // For demo purposes, we'll accept any password for existing users
    if (user) {
      localStorage.setItem("medease_current_user", email)
      setUser(user)
      setIsAuthenticated(true)

      toast({
        title: "Login successful",
        description: "Welcome back!",
      })
      return true
    } else {
      toast({
        title: "Login failed",
        description: "Invalid email or password",
        variant: "destructive",
      })
      return false
    }
  }

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    // Get existing users from localStorage
    const storedUsers = localStorage.getItem("medease_users")
    let users = []

    if (storedUsers) {
      try {
        users = JSON.parse(storedUsers)

        // Check if email already exists
        const existingUser = users.find((user: User) => user.email === email)
        if (existingUser) {
          toast({
            title: "Signup failed",
            description: "Email already in use",
            variant: "destructive",
          })
          return false
        }
      } catch (error) {
        console.error("Error parsing stored users:", error)
      }
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      // In a real app, you would hash the password before storing
      createdAt: new Date().toISOString(),
    }

    // Add to users array and save to localStorage
    users.push(newUser)
    localStorage.setItem("medease_users", JSON.stringify(users))

    // Set as current user (auto login)
    localStorage.setItem("medease_current_user", email)
    setUser(newUser)
    setIsAuthenticated(true)

    toast({
      title: "Account created successfully",
      description: "You are now logged in",
    })
    return true
  }

  const logout = () => {
    localStorage.removeItem("medease_current_user")
    setUser(null)
    setIsAuthenticated(false)

    toast({
      title: "Logged out successfully",
      description: "See you soon!",
    })
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout }}>
      {!isLoading && children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

