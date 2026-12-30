import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Check } from "lucide-react"
import { notFound } from "next/navigation"
import { getProduct, products } from "@/lib/products"
import { BuyNowButton } from "./buy-now-button"

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#fafafa] px-4 pb-16 pt-28 text-[#111] md:px-12 md:pt-32">
      <div className="mx-auto max-w-[1200px]">
        <Link
          href="/#products"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#555] transition-colors hover:text-[#ff4d8c]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to products
        </Link>

        <section className="grid items-center gap-10 rounded-[32px] bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.05)] md:grid-cols-2 md:gap-16 md:p-12">
          <div className="relative aspect-square overflow-hidden rounded-[24px] bg-[#f5f5f5]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="py-2 md:py-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#ee8f00]">
              {product.type}
            </p>
            <h1 className="mb-4 font-['Space_Grotesk'] text-4xl font-semibold leading-tight tracking-[-0.03em] md:text-5xl">
              {product.name}
            </h1>
            <p className="mb-6 text-lg text-[#555]">{product.summary}</p>
            <p className="mb-8 leading-relaxed text-[#666]">{product.description}</p>

            <ul className="mb-9 space-y-3">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3 text-sm text-[#444]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d8c]" />
                  {detail}
                </li>
              ))}
            </ul>

            <BuyNowButton />
            <p className="mt-4 text-center text-xs text-[#888]">
              Questions about this product? Explore our{" "}
              <Link href="/#products" className="underline underline-offset-2 hover:text-[#111]">
                product collection
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
