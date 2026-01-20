import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Dr. Sahil Girdhar - Expert Orthopedic Surgeon | Hisar",
    description:
      "Dr. Sahil Girdhar, MBBS, MS Ortho, DNB Ortho - Expert orthopedic surgeon specializing in joint replacement, arthroscopy, trauma surgery, sports medicine, and minimally invasive procedures. Based at Jindal Hospital Hisar.",
  keywords: [
    "orthopedic surgeon",
    "joint replacement",
    "knee replacement",
    "hip replacement",
    "arthroscopy",
    "sports injury",
    "trauma surgery",
    "Hisar orthopedic",
    "Dr. Sahil Girdhar",
  ],
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Dr. Sahil Girdhar - Expert Orthopedic Surgeon",
    description: "Specialized orthopedic care with expertise in joint replacement, arthroscopy, and trauma surgery.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${_geist.variable} ${_geistMono.variable}`}>
      <body className={`${_geist.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
