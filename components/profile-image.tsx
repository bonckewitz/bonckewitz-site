"use client"

import Image from "next/image"
import { useState } from "react"

export function ProfileImage() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="relative overflow-hidden rounded-xl bg-muted/20 shadow-xl">
      <Image
        src="/images/profile.jpg"
        alt="Foto de perfil de Júlio Bonckewitz"
        width={400}
        height={400}
        priority
        quality={100}
        className={`
          duration-700 ease-in-out
          ${isLoading ? "scale-110 blur-sm" : "scale-100 blur-0"}
        `}
        onLoadingComplete={() => setIsLoading(false)}
      />
    </div>
  )
}
