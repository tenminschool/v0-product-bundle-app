"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { BundleConfig, BundleProduct } from "./bundle-creator"

type BundlePreviewProps = {
  bundleConfig: BundleConfig
  selectedProducts: BundleProduct[]
}

type GeneratedBundle = {
  id: string
  name: string
  price: number
  originalPrice: number
  savings: number
  products: Array<{
    id: string
    name: string
    price: number
    discountedPrice: number
  }>
}

const LoaderIcon = () => (
  <svg className="h-4 w-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const PackageIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      d="M16.5 9.4 7.55 4.24M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
      strokeWidth="2"
    />
    <path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12" strokeWidth="2" />
  </svg>
)

const CalendarIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" />
    <path d="M16 2v4M8 2v4M3 10h18" strokeWidth="2" />
  </svg>
)

const TagIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" strokeWidth="2" />
    <path d="M7 7h.01" strokeWidth="2" />
  </svg>
)

const CheckCircleIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" strokeWidth="2" />
    <path d="m9 12 2 2 4-4" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const AlertCircleIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" strokeWidth="2" />
    <path d="M12 8v4M12 16h.01" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export function BundlePreview({ bundleConfig, selectedProducts }: BundlePreviewProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [generatedBundles, setGeneratedBundles] = useState<GeneratedBundle[]>([])
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleGeneratePreview = async () => {
    setIsGenerating(true)
    setError(null)
    setSuccess(null)

    try {
      // TODO: Replace with actual API call
      // const response = await fetch('/api/bundles/generate', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     bundleConfig,
      //     products: selectedProducts
      //   })
      // })
      // const data = await response.json()

      // Mock API delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Calculate bundle details
      const totalOriginalPrice = selectedProducts.reduce((sum, p) => sum + p.price, 0)
      const totalDiscountedPrice = selectedProducts.reduce((sum, p) => {
        const discountedPrice =
          p.discountType === "percentage" ? p.price * (1 - p.discountValue / 100) : p.price - p.discountValue
        return sum + discountedPrice
      }, 0)

      const mockBundle: GeneratedBundle = {
        id: `bundle-${Date.now()}`,
        name: bundleConfig.name,
        price: totalDiscountedPrice,
        originalPrice: totalOriginalPrice,
        savings: totalOriginalPrice - totalDiscountedPrice,
        products: selectedProducts.map((p) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          discountedPrice:
            p.discountType === "percentage" ? p.price * (1 - p.discountValue / 100) : p.price - p.discountValue,
        })),
      }

      setGeneratedBundles([mockBundle])
    } catch (err) {
      setError("Failed to generate bundle preview. Please try again.")
      console.error("Preview generation failed:", err)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCreateBundle = async (bundleId: string) => {
    setIsCreating(true)
    setError(null)
    setSuccess(null)

    try {
      // TODO: Replace with actual API call
      // const response = await fetch('/api/bundles/create', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     bundleId,
      //     bundleConfig,
      //     products: selectedProducts.map(p => ({
      //       trackId: p.id,
      //       isBaseProduct: p.isBaseProduct,
      //       discountType: p.discountType,
      //       discountValue: p.discountValue
      //     }))
      //   })
      // })
      // const data = await response.json()

      // Mock API delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setSuccess(`Bundle "${bundleConfig.name}" has been created successfully!`)
    } catch (err) {
      setError("Failed to create bundle. Please try again.")
      console.error("Bundle creation failed:", err)
    } finally {
      setIsCreating(false)
    }
  }

  const totalOriginalPrice = selectedProducts.reduce((sum, p) => sum + p.price, 0)
  const totalDiscountedPrice = selectedProducts.reduce((sum, p) => {
    const discountedPrice =
      p.discountType === "percentage" ? p.price * (1 - p.discountValue / 100) : p.price - p.discountValue
    return sum + discountedPrice
  }, 0)
  const totalSavings = totalOriginalPrice - totalDiscountedPrice

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Bundle Summary</h2>
        <Card className="p-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">{bundleConfig.name || "Untitled Bundle"}</h3>
              {bundleConfig.shortDescription && (
                <p className="text-sm text-muted-foreground mb-3">{bundleConfig.shortDescription}</p>
              )}
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <CalendarIcon />
                <span className="text-muted-foreground">
                  {bundleConfig.startDate || "Not set"} - {bundleConfig.endDate || "Not set"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <PackageIcon />
                <span className="text-muted-foreground">
                  {selectedProducts.length} product{selectedProducts.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t space-y-2">
              {selectedProducts.map((product) => {
                const discountedPrice =
                  product.discountType === "percentage"
                    ? product.price * (1 - product.discountValue / 100)
                    : product.price - product.discountValue
                return (
                  <div key={product.id} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span>{product.name}</span>
                      {product.isBaseProduct && (
                        <Badge variant="secondary" className="text-xs">
                          Base
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {product.discountValue > 0 && (
                        <span className="text-muted-foreground line-through">৳{product.price.toLocaleString()}</span>
                      )}
                      <span className="font-medium">
                        ৳{discountedPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="pt-4 border-t">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground">Original Price:</span>
                <span className="line-through text-muted-foreground">
                  ৳{totalOriginalPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground">Bundle Price:</span>
                <span className="text-xl font-bold">
                  ৳{totalDiscountedPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              </div>
              {totalSavings > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">You Save:</span>
                  <div className="flex items-center gap-2">
                    <TagIcon />
                    <span className="text-sm font-semibold text-green-600">
                      ৳{totalSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })} (
                      {((totalSavings / totalOriginalPrice) * 100).toFixed(0)}%)
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircleIcon />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="border-green-600 bg-green-50 text-green-900 dark:bg-green-950 dark:text-green-100">
          <CheckCircleIcon />
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      <div className="flex gap-3">
        <Button onClick={handleGeneratePreview} disabled={isGenerating || isCreating} className="flex-1">
          {isGenerating ? (
            <>
              <LoaderIcon />
              <span className="ml-2">Generating Preview...</span>
            </>
          ) : (
            "Generate Bundle Preview"
          )}
        </Button>
      </div>

      {generatedBundles.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Generated Bundle Preview</h3>
          {generatedBundles.map((bundle) => (
            <Card key={bundle.id} className="p-6 bg-accent">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-semibold mb-1">{bundle.name}</h4>
                    <p className="text-sm text-muted-foreground">Bundle ID: {bundle.id}</p>
                  </div>
                  <Badge variant="secondary">Preview</Badge>
                </div>

                <div className="space-y-2">
                  {bundle.products.map((product) => (
                    <div key={product.id} className="flex items-center justify-between text-sm">
                      <span>{product.name}</span>
                      <div className="flex items-center gap-2">
                        {product.discountedPrice < product.price && (
                          <span className="text-muted-foreground line-through">৳{product.price.toLocaleString()}</span>
                        )}
                        <span className="font-medium">
                          ৳{product.discountedPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Bundle Price</p>
                    <p className="text-2xl font-bold">
                      ৳{bundle.price.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </p>
                    {bundle.savings > 0 && (
                      <p className="text-sm text-green-600 font-medium">
                        Save ৳{bundle.savings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </p>
                    )}
                  </div>
                  <Button onClick={() => handleCreateBundle(bundle.id)} disabled={isCreating} size="lg">
                    {isCreating ? (
                      <>
                        <LoaderIcon />
                        <span className="ml-2">Creating...</span>
                      </>
                    ) : (
                      "Create Bundle"
                    )}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
