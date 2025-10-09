import { NextResponse } from "next/server"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get("q")

  if (!query) {
    return NextResponse.json({ products: [] })
  }

  try {
    const apiUrl = new URL("https://local-api.10minuteschool.net/catalog-service/api/v2/admin/products")
    apiUrl.searchParams.set("search", query)
    apiUrl.searchParams.set("page", "1")
    apiUrl.searchParams.set("limit", "50")
    apiUrl.searchParams.set("product_availability", "offline")

    console.log("[v0] Fetching products from:", apiUrl.toString())

    const response = await fetch(apiUrl.toString(), {
      headers: {
        Authorization: `Bearer ${process.env.CATALOG_API_KEY}`,
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      console.error("[v0] API response not OK:", response.status, response.statusText)
      throw new Error(`API returned ${response.status}`)
    }

    const data = await response.json()
    console.log("[v0] API response received: Success")
    console.log("[v0] API response status:", response.status)
    console.log("[v0] API response data:", JSON.stringify(data).substring(0, 500) + "...")

    // API returns: { products: { products: [...], paginate_meta: {...} } }
    const apiProducts = data.products?.products || []

    const transformedProducts = apiProducts.map((product: any) => ({
      id: String(product.id),
      name: product.title?.en || product.title?.bn || "Untitled Product",
      description: product.description?.en || product.description?.bn || "",
      price: product.base_distribution_price || 0,
      image: product.media?.thumbnail || product.media?.image || undefined,
    }))

    console.log("[v0] Transformed products count:", transformedProducts.length)

    return NextResponse.json({ products: transformedProducts })
  } catch (error) {
    console.error("Product search failed:", error)
    return NextResponse.json({ error: "Failed to search products" }, { status: 500 })
  }
}
