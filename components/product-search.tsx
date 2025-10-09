"use client"

import { useState, useEffect, useCallback } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Product, BundleProduct } from "./bundle-creator"

type ProductSearchProps = {
  onAddProduct: (product: Product) => void
  selectedProducts: BundleProduct[]
  onRemoveProduct: (productId: string) => void
}

const SearchIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
)

const PlusIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M12 5v14M5 12h14" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const XIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M18 6 6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export function ProductSearch({ onAddProduct, selectedProducts, onRemoveProduct }: ProductSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [isSearching, setIsSearching] = useState(false)

  // Debounced search function
  const searchProducts = useCallback(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([])
      return
    }

    setIsSearching(true)
    try {
      // TODO: Replace with actual API call
      // const response = await fetch(`/api/products/search?q=${encodeURIComponent(query)}`)
      // const data = await response.json()

      // Mock data for demonstration
      await new Promise((resolve) => setTimeout(resolve, 500))
      const mockProducts: Product[] = [
        { id: "1", name: "Complete Web Development Course", price: 4999, description: "Learn full-stack development" },
        { id: "2", name: "Advanced JavaScript Masterclass", price: 3499, description: "Master modern JavaScript" },
        { id: "3", name: "React & Next.js Bundle", price: 5999, description: "Build modern web apps" },
        { id: "4", name: "Python Programming Bootcamp", price: 4499, description: "From basics to advanced" },
        { id: "5", name: "Data Science Fundamentals", price: 6999, description: "Learn data analysis" },
      ].filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))

      setSearchResults(mockProducts)
    } catch (error) {
      console.error("Search failed:", error)
      setSearchResults([])
    } finally {
      setIsSearching(false)
    }
  }, [])

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      searchProducts(searchQuery)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchQuery, searchProducts])

  const isProductSelected = (productId: string) => {
    return selectedProducts.some((p) => p.id === productId)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Search Products</h2>
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            <SearchIcon />
          </div>
          <Input
            placeholder="Search for products to add to bundle..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {isSearching && <div className="text-center py-8 text-muted-foreground">Searching...</div>}

      {!isSearching && searchResults.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground">Search Results</h3>
          {searchResults.map((product) => (
            <Card key={product.id} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h4 className="font-medium mb-1">{product.name}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{product.description}</p>
                  <p className="text-sm font-semibold">৳{product.price.toLocaleString()}</p>
                </div>
                <Button size="sm" onClick={() => onAddProduct(product)} disabled={isProductSelected(product.id)}>
                  <PlusIcon />
                  <span className="ml-1">{isProductSelected(product.id) ? "Added" : "Add"}</span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {!isSearching && searchQuery && searchResults.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">No products found for "{searchQuery}"</div>
      )}

      {selectedProducts.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-muted-foreground">Selected Products ({selectedProducts.length})</h3>
          </div>
          <div className="space-y-2">
            {selectedProducts.map((product) => (
              <Card key={product.id} className="p-3 bg-accent">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-sm">{product.name}</h4>
                      {product.isBaseProduct && (
                        <Badge variant="secondary" className="text-xs">
                          Base Product
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">৳{product.price.toLocaleString()}</p>
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => onRemoveProduct(product.id)}>
                    <XIcon />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
