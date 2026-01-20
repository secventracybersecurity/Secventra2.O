"use client"

import type React from "react"

import { Component, type ReactNode } from "react"

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("[v0] 3D Model Error:", error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/5 to-emerald-500/5 rounded-lg">
            <div className="text-center space-y-4 p-8">
              <div className="text-6xl">⚕️</div>
              <p className="text-sm text-muted-foreground">3D model temporarily unavailable</p>
            </div>
          </div>
        )
      )
    }

    return this.props.children
  }
}
