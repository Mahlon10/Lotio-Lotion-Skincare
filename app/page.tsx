"use client"

import { Search, ShoppingBag, ArrowRight, Menu, X, ArrowUp } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="relative min-h-screen bg-[#fafafa] text-[#111] overflow-x-hidden">
      {/* Ambient Background Blobs */}
      <div className="blob blob-1 fixed top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-60 blur-[80px] -z-10 bg-[radial-gradient(circle,rgb(224,231,255)_0%,rgba(255,255,255,0)_70%)]" />
      <div className="blob blob-2 fixed bottom-0 right-[-10%] w-[600px] h-[600px] rounded-full opacity-60 blur-[80px] -z-10 bg-[radial-gradient(circle,rgb(255,228,230)_0%,rgba(255,255,255,0)_70%)]" />

      {/* Header */}
      <header className="fixed top-0 z-[1000] w-full h-20 flex justify-between items-center px-4 md:px-12 bg-[rgba(250,250,250,0.85)] backdrop-blur-xl border-b border-[rgba(0,0,0,0.03)]">
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-lg transition-transform hover:scale-110"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <Image
          src="/lotio.png"
          alt="Lotio Lotion"
          width={150}
          height={100}
          className="absolute left-1/2 top-1/2 w-24 -translate-x-1/2 -translate-y-1/2 object-contain md:w-28"
        />
      </header>

      {/* Main Hero */}
      <main
        className="relative w-full min-h-screen pt-36 pb-16 px-4 md:px-12 grid md:grid-cols-2 items-center gap-16 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/bg1.jpg')",
            
        }}
      >
        <div className="z-[2]">
        
          <p className="text-lg leading-relaxed text-[#555] max-w-[460px] mb-10">
            Give your skin the nourishment it deserves with <br></br>Lotio Deep Moisture Body Lotion. Specially crafted <br></br>with the goodness of Shea Butter and Coconut Oil, <br></br>this moisturizing formula helps replenish skin moisture, leaving your skin feeling soft, smooth, supple, and beautifully radiant.
          </p>
        </div>

        <div className="relative h-[700px] w-full">
          <div className="group w-full h-full rounded-[40px] overflow-hidden relative -rotate-2 transition-transform duration-500 shadow-[0_30px_60px_rgba(0,0,0,0.1)] hover:rotate-0">
            <img
              src="/first3.jpg"
              alt="Model with glowing skin"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

          </div>

          {/* Floating Glassmorphism Product Card 1 */}
          <div className="floating-card absolute bottom-[60px] left-[-40px] bg-[rgba(255,255,255,0.7)] backdrop-blur-2xl p-4 rounded-[20px] border border-[rgba(255,255,255,0.6)] shadow-[0_20px_40px_rgba(0,0,0,0.05)] flex items-center gap-3 z-[3] animate-[float_6s_ease-in-out_infinite]">
            <img
              src="jh.jpg"
              alt="Serum"
              className="w-12 h-12 rounded-xl object-cover"
            />
            <div>
              <h4 className="text-sm font-semibold mb-0.5">Coconut Oil</h4>
            </div>
          </div>

          {/* Floating Glassmorphism Product Card 2 */}
          <div className="floating-card absolute top-20 right-[-20px] bg-[rgba(255,255,255,0.7)] backdrop-blur-2xl p-4 rounded-[20px] border border-[rgba(255,255,255,0.6)] shadow-[0_20px_40px_rgba(0,0,0,0.05)] flex items-center gap-3 z-[3] animate-[float_6s_ease-in-out_1.5s_infinite]">
            <img
              src="/bk.jpg"
              alt="Cream"
              className="w-12 h-12 rounded-xl object-cover"
            />
            <div>
              <h4 className="text-sm font-semibold mb-0.5">Authentic Shea Butter</h4>
 
            </div>
          </div>
        </div>
      </main>

      {/* Marquee Ticker */}
      <div className="w-full bg-[#111] text-white py-4 overflow-hidden whitespace-nowrap relative -rotate-1 scale-[1.02] -mt-10 z-[5] border-t border-b border-[#333]">
        <div className="inline-block animate-[marquee_20s_linear_infinite]">
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Black Friday
          </span>
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Promo Ad Banner
          </span>
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Black Friday
          </span>
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Promo Ad Banner
          </span>
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Black Friday
          </span>
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Promo Ad Banner
          </span>
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Black Friday
          </span>
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Promo Ad Banner
          </span>
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Black Friday
          </span>
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Promo Ad Banner
          </span>
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Black Friday
          </span>
          <span className="font-['Space_Grotesk'] text-lg font-medium uppercase px-10 tracking-wider">
            Promo Ad Banner
          </span>
        </div>
      </div>

      {/* Featured Products Strip */}
      <section id="products" className="py-40 px-4 md:px-12 max-w-[1400px] mx-auto">
        <div className="flex justify-between items-end mb-10 ml-6">
          <h3 className="font-['Space_Grotesk'] text-[32px]">Varities</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Product 1 */}
          <Link href="/products/deep-hydration-body-lotion" className="group bg-white rounded-[20px] p-6 transition-all duration-300 cursor-pointer border border-transparent hover:translate-y-[-10px] hover:border-[#eee] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]">
            <div className="w-full h-60 rounded-xl overflow-hidden mb-5 bg-[#f5f5f5]">
              <img
                src="/white1.jpg"
                alt="Deep Hydration Body Lotion"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="font-semibold text-base block mb-1">Deep Hydration Body Lotion</span>
                <span className="text-xs text-[#888]">XX Type</span>
              </div>
            </div>
          </Link>

          {/* Product 2 */}
          <Link href="/products/natural-glow-moisturising-lotion" className="group bg-white rounded-[20px] p-6 transition-all duration-300 cursor-pointer border border-transparent hover:translate-y-[-10px] hover:border-[#eee] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]">
            <div className="w-full h-60 rounded-xl overflow-hidden mb-5 bg-[#f5f5f5]">
              <img
                src="/red.jpg"
                alt="Natural Glow Moisturising Lotion"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="font-semibold text-base block mb-1">Natural Glow Moisturising Lotion</span>
                <span className="text-xs text-[#888]">XY Type</span>
              </div>
            </div>
          </Link>

          {/* Product 3 */}
          <Link href="/products/velvet-touch-body-lotion" className="group bg-white rounded-[20px] p-6 transition-all duration-300 cursor-pointer border border-transparent hover:translate-y-[-10px] hover:border-[#eee] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]">
            <div className="w-full h-60 rounded-xl overflow-hidden mb-5 bg-[#f5f5f5]">
              <img
                src="/velvet.jpg"
                alt="Velvet Touch Body Lotion"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="font-semibold text-base block mb-1">Velvet Touch Body Lotion</span>
                <span className="text-xs text-[#888]">YY Type</span>
              </div>
            </div>
          </Link>

          {/* Product 4 */}
          <Link href="/products/radiance-nourish-body-lotion" className="group bg-white rounded-[20px] p-6 transition-all duration-300 cursor-pointer border border-transparent hover:translate-y-[-10px] hover:border-[#eee] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]">
            <div className="w-full h-60 rounded-xl overflow-hidden mb-5 bg-[#f5f5f5]">
              <img
                src="/green.jpg"
                alt="Radiance & Nourish Body Lotion"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="font-semibold text-base block mb-1">Radiance & Nourish Body Lotion</span>
                <span className="text-xs text-[#888]">Z Type</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* New Product Launch Signup Section */}
      <section className="relative py-3 px-4 md:px-12 max-w-[1400px] mx-auto">
        <img
                src="/pack.jpg"
                alt="Radiance & Nourish Body Lotion"
                className="rounded-2xl"
              />
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 md:px-12 max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <h3 className="font-['Space_Grotesk'] text-[42px] font-semibold mb-4">
            Loved by{" "}
            <span className="italic font-normal bg-gradient-to-r from-[#ff4d8c] to-[#ff8f70] bg-clip-text text-transparent">
              Thousands
            </span>
          </h3>
          <p className="text-lg text-[#666]">Real results from real people</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <div className="group bg-white rounded-[24px] p-8 border border-[#eee] transition-all duration-300 hover:translate-y-[-8px] hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)]">
            <div className="flex text-[#ffb800] text-lg mb-4">★★★★★</div>
            <p className="text-base leading-relaxed text-[#444] mb-6">
              "My skin has never looked better! The Vit-C Booster completely transformed my morning routine. Glowing
              skin without any filters."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ff4d8c] to-[#ff8f70]" />
              <div>
                <h4 className="font-semibold text-sm">Sarah Chen</h4>
                <p className="text-xs text-[#888]">Verified Buyer</p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="group bg-white rounded-[24px] p-8 border border-[#eee] transition-all duration-300 hover:translate-y-[-8px] hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)]">
            <div className="flex text-[#ffb800] text-lg mb-4">★★★★★</div>
            <p className="text-base leading-relaxed text-[#444] mb-6">
              "Finally found skincare that actually works for sensitive skin. The Barrier Repair is a game changer.
              Worth every penny!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#e0e7ff] to-[#c7d2fe]" />
              <div>
                <h4 className="font-semibold text-sm">Maya Rodriguez</h4>
                <p className="text-xs text-[#888]">Verified Buyer</p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="group bg-white rounded-[24px] p-8 border border-[#eee] transition-all duration-300 hover:translate-y-[-8px] hover:shadow-[0_30px_60px_rgba(0,0,0,0.06)]">
            <div className="flex text-[#ffb800] text-lg mb-4">★★★★★</div>
            <p className="text-base leading-relaxed text-[#444] mb-6">
              "Obsessed with the Glow Tonic! My pores are smaller and my skin texture is so smooth. This brand is the
              real deal."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ffe4e6] to-[#fecdd3]" />
              <div>
                <h4 className="font-semibold text-sm">Zoe Williams</h4>
                <p className="text-xs text-[#888]">Verified Buyer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative mt-20 bg-gradient-to-br from-[#111] to-[#1a1a1a] text-white pt-20 pb-8 px-4 md:px-12 overflow-hidden">
        {/* Decorative blur */}
        <div className="absolute top-0 right-[20%] w-[400px] h-[400px] rounded-full opacity-10 blur-[80px] bg-[radial-gradient(circle,rgb(255,77,140)_0%,rgba(255,255,255,0)_70%)]" />

        <div className="relative max-w-[1400px] mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            {/* Brand Column */}
            <div>
              <div className="mb-4">
                <Image
          src="/lotio.png"
          alt="Lotio Lotion"
          width={110}
          height={90}
        />
              </div>
              <p className="text-sm text-[#999] leading-relaxed mb-6">
                Radically transparent skincare for the main character. Made with botanical ingredients and lots of love.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.1)] flex items-center justify-center transition-all hover:bg-[rgba(255,77,140,0.2)] hover:scale-110"
                >
                  <span className="text-sm">𝕏</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.1)] flex items-center justify-center transition-all hover:bg-[rgba(255,77,140,0.2)] hover:scale-110"
                >
                  <span className="text-sm">IG</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.1)] flex items-center justify-center transition-all hover:bg-[rgba(255,77,140,0.2)] hover:scale-110"
                >
                  <span className="text-sm">TT</span>
                </a>
              </div>
            </div>

            {/* Support Column */}
            <div className="ml-30">
              <h4 className="font-['Space_Grotesk'] font-semibold text-base mb-6">Support</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-sm text-[#999] hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-[#999] hover:text-white transition-colors">
                    Product Varities
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-[#999] hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-[#999] hover:text-white transition-colors">
                    Orders
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-[rgba(255,255,255,0.1)] flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col items-center md:items-start gap-2">
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-[#666] hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-xs text-[#666] hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-xs text-[#666] hover:text-white transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </footer>

      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-[999] w-12 h-12 rounded-full bg-white/80 backdrop-blur-xl border border-[rgba(0,0,0,0.06)] shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] active:scale-95 ${
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5 text-[#ff4d8c]" />
      </button>
    </div>
  )
}
