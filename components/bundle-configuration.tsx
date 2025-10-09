"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import type { BundleConfig, BundleProduct } from "./bundle-creator"

type BundleConfigurationProps = {
  bundleConfig: BundleConfig
  onConfigChange: (config: BundleConfig) => void
  selectedProducts: BundleProduct[]
  onUpdateProduct: (productId: string, updates: Partial<BundleProduct>) => void
  onRemoveProduct: (productId: string) => void
}

const XIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M18 6 6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const PercentIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M19 5 5 19M6.5 6.5h.01M17.5 17.5h.01" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

const DollarIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export function BundleConfiguration({
  bundleConfig,
  onConfigChange,
  selectedProducts,
  onUpdateProduct,
  onRemoveProduct,
}: BundleConfigurationProps) {
  const handleConfigChange = (field: keyof BundleConfig, value: string) => {
    onConfigChange({ ...bundleConfig, [field]: value })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Bundle Information</h2>
        <Card className="p-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="bundle-name">Bundle Name *</Label>
            <Input
              id="bundle-name"
              placeholder="e.g., Complete Development Bundle"
              value={bundleConfig.name}
              onChange={(e) => handleConfigChange("name", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-date">Start Date *</Label>
              <Input
                id="start-date"
                type="date"
                value={bundleConfig.startDate}
                onChange={(e) => handleConfigChange("startDate", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-date">End Date *</Label>
              <Input
                id="end-date"
                type="date"
                value={bundleConfig.endDate}
                onChange={(e) => handleConfigChange("endDate", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="short-description">Short Description</Label>
            <Input
              id="short-description"
              placeholder="Brief description for cards and listings"
              value={bundleConfig.shortDescription}
              onChange={(e) => handleConfigChange("shortDescription", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="long-description">Long Description</Label>
            <Textarea
              id="long-description"
              placeholder="Detailed description of the bundle and its benefits"
              value={bundleConfig.longDescription}
              onChange={(e) => handleConfigChange("longDescription", e.target.value)}
              rows={4}
            />
          </div>
        </Card>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Product Configuration</h2>
        <div className="space-y-3">
          {selectedProducts.map((product, index) => (
            <Card key={product.id} className="p-4">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{product.name}</h4>
                      {product.isBaseProduct && (
                        <Badge variant="secondary" className="text-xs">
                          Base Product
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">Original Price: ৳{product.price.toLocaleString()}</p>
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => onRemoveProduct(product.id)}>
                    <XIcon />
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor={`base-${product.id}`} className="text-sm">
                      Base Product
                    </Label>
                    <div className="flex items-center gap-2">
                      <Switch
                        id={`base-${product.id}`}
                        checked={product.isBaseProduct}
                        onCheckedChange={(checked) => {
                          // Ensure only one base product
                          if (checked) {
                            selectedProducts.forEach((p) => {
                              if (p.id !== product.id && p.isBaseProduct) {
                                onUpdateProduct(p.id, { isBaseProduct: false })
                              }
                            })
                          }
                          onUpdateProduct(product.id, { isBaseProduct: checked })
                        }}
                      />
                      <span className="text-sm text-muted-foreground">{product.isBaseProduct ? "Yes" : "No"}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`discount-type-${product.id}`} className="text-sm">
                      Discount Type
                    </Label>
                    <Select
                      value={product.discountType}
                      onValueChange={(value: "percentage" | "fixed") =>
                        onUpdateProduct(product.id, { discountType: value })
                      }
                    >
                      <SelectTrigger id={`discount-type-${product.id}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="percentage">
                          <div className="flex items-center gap-2">
                            <PercentIcon />
                            Percentage
                          </div>
                        </SelectItem>
                        <SelectItem value="fixed">
                          <div className="flex items-center gap-2">
                            <DollarIcon />
                            Fixed Amount
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`discount-value-${product.id}`} className="text-sm">
                      Discount Value
                    </Label>
                    <div className="relative">
                      <Input
                        id={`discount-value-${product.id}`}
                        type="number"
                        min="0"
                        max={product.discountType === "percentage" ? "100" : undefined}
                        value={product.discountValue}
                        onChange={(e) =>
                          onUpdateProduct(product.id, { discountValue: Number.parseFloat(e.target.value) || 0 })
                        }
                        className="pr-8"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                        {product.discountType === "percentage" ? "%" : "৳"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Discounted Price:</span>
                    <span className="font-semibold">
                      ৳
                      {(product.discountType === "percentage"
                        ? product.price * (1 - product.discountValue / 100)
                        : product.price - product.discountValue
                      ).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <div>
          <p className="text-sm text-muted-foreground">
            {selectedProducts.length} product{selectedProducts.length !== 1 ? "s" : ""} in bundle
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground mb-1">Total Bundle Price</p>
          <p className="text-2xl font-bold">
            ৳
            {selectedProducts
              .reduce((total, product) => {
                const discountedPrice =
                  product.discountType === "percentage"
                    ? product.price * (1 - product.discountValue / 100)
                    : product.price - product.discountValue
                return total + discountedPrice
              }, 0)
              .toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
        </div>
      </div>
    </div>
  )
}
