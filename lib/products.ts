export const products = [
  {
    slug: "deep-hydration-body-lotion",
    name: "Deep Hydration Body Lotion",
    type: "XX Type",
    image: "/white1.jpg",
    summary: "A rich, daily body lotion for soft, comfortable-feeling skin.",
    description:
      "Give dry-feeling skin a comforting boost of moisture. This everyday lotion absorbs into your routine easily and leaves skin feeling soft and smooth.",
    details: ["Daily body care", "Soft, smooth-feeling finish", "Inspired by shea butter and coconut oil"],
  },
  {
    slug: "natural-glow-moisturising-lotion",
    name: "Natural Glow Moisturising Lotion",
    type: "XY Type",
    image: "/red.jpg",
    summary: "An easy-to-use moisturiser for a fresh, healthy-looking glow.",
    description:
      "Bring a little extra care to your daily routine. This moisturising lotion helps keep skin feeling soft while giving it a naturally radiant look.",
    details: ["Daily moisturising care", "For a fresh, radiant look", "Smooth, lightweight feel"],
  },
  {
    slug: "velvet-touch-body-lotion",
    name: "Velvet Touch Body Lotion",
    type: "YY Type",
    image: "/velvet.jpg",
    summary: "A comforting body lotion with a soft, velvety feel.",
    description:
      "Make everyday moisturising feel like a treat. Velvet Touch glides over skin and leaves it feeling supple, smooth, and touchably soft.",
    details: ["Made for everyday use", "Velvety-soft feel", "A comforting addition to your body-care routine"],
  },
  {
    slug: "radiance-nourish-body-lotion",
    name: "Radiance & Nourish Body Lotion",
    type: "Z Type",
    image: "/green.jpg",
    summary: "A nourishing daily lotion for soft, radiant-looking skin.",
    description:
      "Keep skin feeling cared for with a nourishing moisturiser designed for daily use. Its easy-to-apply texture leaves skin feeling smooth and looking radiant.",
    details: ["Daily nourishing care", "For radiant-looking skin", "Smooth, comfortable finish"],
  },
] as const

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}
