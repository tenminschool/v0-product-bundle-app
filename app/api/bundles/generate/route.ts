import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { bundleConfig, products } = body

    // TODO: Replace with actual API call to 10 Minute School catalog service
    // const response = await fetch('https://api.10minuteschool.com/catalog/bundles/generate', {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     'Authorization': `Bearer ${process.env.CATALOG_API_KEY}`
    //   },
    //   body: JSON.stringify({
    //     name: bundleConfig.name,
    //     startDate: bundleConfig.startDate,
    //     endDate: bundleConfig.endDate,
    //     products: products.map(p => ({
    //       trackId: p.id,
    //       isBaseProduct: p.isBaseProduct,
    //       discountType: p.discountType,
    //       discountValue: p.discountValue
    //     }))
    //   })
    // })
    // const data = await response.json()

    // Mock response
    const totalOriginalPrice = products.reduce((sum: number, p: any) => sum + p.price, 0)
    const totalDiscountedPrice = products.reduce((sum: number, p: any) => {
      const discountedPrice =
        p.discountType === "percentage" ? p.price * (1 - p.discountValue / 100) : p.price - p.discountValue
      return sum + discountedPrice
    }, 0)

    const bundle = {
      id: `bundle-${Date.now()}`,
      name: bundleConfig.name,
      price: totalDiscountedPrice,
      originalPrice: totalOriginalPrice,
      savings: totalOriginalPrice - totalDiscountedPrice,
      products: products.map((p: any) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        discountedPrice:
          p.discountType === "percentage" ? p.price * (1 - p.discountValue / 100) : p.price - p.discountValue,
      })),
    }

    return NextResponse.json({ bundle })
  } catch (error) {
    console.error("Bundle generation failed:", error)
    return NextResponse.json({ error: "Failed to generate bundle" }, { status: 500 })
  }
}
