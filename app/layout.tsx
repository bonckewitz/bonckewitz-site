import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

//  Properly configured fonts with variable names
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

//  Updated metadata with portfolio information
export const metadata: Metadata = {
  title: "Júlio Bonckewitz | Portfólio",
  description:
    "Portfólio de Júlio Bonckewitz - Cientista de Dados com experiência em Machine Learning, LLMs, NLP, Análise de Dados e Business Intelligence",
  generator: "bonckewitz.dev",
  icons: {
    icon: "/icon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
