export const BGN_PER_EUR = 1.96

export function bgnToEur(priceBgn: number): number {
  return priceBgn / BGN_PER_EUR
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
}

type MetaAddToCartParams = {
  productId: string
  productName: string
  unitPriceEur: number
  quantity: number
}

const roundToCents = (amount: number): number => Math.round(amount * 100) / 100

// The Pixel loads with afterInteractive, so it may not exist yet on the first click.
export function trackMetaAddToCart({ productId, productName, unitPriceEur, quantity }: MetaAddToCartParams): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return

  window.fbq("track", "AddToCart", {
    content_ids: [productId],
    content_name: productName,
    content_type: "product",
    contents: [{ id: productId, quantity, item_price: roundToCents(unitPriceEur) }],
    value: roundToCents(unitPriceEur * quantity),
    currency: "EUR",
  })
}
