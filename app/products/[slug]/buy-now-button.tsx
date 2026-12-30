"use client"

import { useState } from "react"

export function BuyNowButton() {

  return (
    <div>
      <button
        type="button"
        className="w-full rounded-full bg-[#111] px-8 py-4 font-semibold text-white transition-colors hover:bg-[#d88200] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4d8c] focus-visible:ring-offset-2 cursor-pointer"
      >
        Buy now
      </button>
    </div>
  )
}
