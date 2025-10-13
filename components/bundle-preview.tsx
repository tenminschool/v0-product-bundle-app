"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { makeRequestClient } from "@/lib/services/api-client";
import { API_ROUTES } from "@/lib/constants/api-routes";
import {
  Loader2,
  Package,
  Calendar,
  Tag,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import type { BundleConfig, BundleProduct } from "./bundle-creator";
import type {
  BundleData,
  BundleItem,
  GeneratedBundle,
  BundleCreateRequest,
  BundleGenerateResponse,
  BundleCreateResponse,
} from "@/models/bundle";
import type { AxiosErrorResponse } from "@/models/api";

type BundlePreviewProps = {
  bundleConfig: BundleConfig;
  selectedProducts: BundleProduct[];
};

export function BundlePreview({
  bundleConfig,
  selectedProducts,
}: BundlePreviewProps) {
  const [generatedBundles, setGeneratedBundles] = useState<GeneratedBundle[]>(
    []
  );
  const [success, setSuccess] = useState<string | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const clearError = () => setError(null);

  const handleGeneratePreview = async () => {
    clearError();
    setSuccess(null);
    setIsGenerating(true);

    try {
      // Transform data to match external API format
      const bundleData: BundleData = {
        name: bundleConfig.name,
        promotional_title: bundleConfig.shortDescription || bundleConfig.name,
        description: bundleConfig.longDescription || "",
        internal_name: "",
        start_at: bundleConfig.startDate,
        end_at: bundleConfig.endDate,
        items: selectedProducts.map((product: BundleProduct): BundleItem => {
          const contentId = parseInt(product.variantId || product.id);
          console.log(
            `Product: ${product.name}, Variant ID: ${product.variantId}, Content ID: ${contentId}`
          );
          return {
            is_base: product.isBaseProduct,
            type: "product",
            content_id: contentId,
            discount_type:
              product.discountType === "percentage" ? "percentage" : "fixed",
            discount_value: product.discountValue,
            attributes: [],
          };
        }),
      };

      const response = await makeRequestClient({
        url: API_ROUTES.BUNDLES.generate,
        method: "POST",
        data: bundleData,
      });

      const responseData = response.data as BundleGenerateResponse;
      const result = responseData.data;

      if (!result || !result.bundles || result.bundles.length === 0) {
        throw new Error(responseData.message || "Failed to generate bundle");
      }

      // Convert all bundles from the response
      const previewBundles: GeneratedBundle[] = result.bundles.map(
        (bundle) => ({
          id: bundle.track_id,
          name: bundle.name,
          price: bundle.bundle_price,
          originalPrice: bundle.items_total_price,
          savings: bundle.bundle_discount_amount,
          products: bundle.items.map((item) => ({
            id: String(item.sku_id),
            name: item.name,
            price: item.price,
            discountedPrice:
              item.price -
              (item.discount_type === "percentage"
                ? item.price * (item.discount_value / 100)
                : item.discount_value),
          })),
        })
      );

      setGeneratedBundles(previewBundles);
    } catch (err: unknown) {
      const error = err as AxiosErrorResponse;
      const errorMessage =
        error.response?.data?.message || "Failed to generate bundle";

      // Provide more helpful error messages
      if (
        errorMessage.includes("No sku found") ||
        errorMessage.includes("Some sku not found")
      ) {
        setError(
          "The selected products are not available for bundle creation in the current environment. Please try different products or contact support."
        );
      } else {
        setError(errorMessage);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCreateBundle = async (bundleId: string) => {
    clearError();
    setSuccess(null);
    setIsCreating(true);

    try {
      const bundleCreateRequest: BundleCreateRequest = {
        track_ids: [bundleId],
      };

      const response = await makeRequestClient({
        url: API_ROUTES.BUNDLES.create,
        method: "POST",
        data: bundleCreateRequest,
      });

      setSuccess(
        `Bundle "${bundleConfig.name}" has been created successfully!`
      );
    } catch (err: unknown) {
      const error = err as AxiosErrorResponse;
      const responseData = error.response?.data as BundleCreateResponse;
      setError(
        responseData?.message ||
          error.response?.data?.message ||
          "Failed to create bundle"
      );
    } finally {
      setIsCreating(false);
    }
  };

  const totalOriginalPrice = selectedProducts.reduce(
    (sum, p) => sum + p.price,
    0
  );
  const totalDiscountedPrice = selectedProducts.reduce((sum, p) => {
    const discountedPrice =
      p.discountType === "percentage"
        ? p.price * (1 - p.discountValue / 100)
        : p.price - p.discountValue;
    return sum + discountedPrice;
  }, 0);
  const totalSavings = totalOriginalPrice - totalDiscountedPrice;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Bundle Summary</h2>
        <Card className="p-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">
                {bundleConfig.name || "Untitled Bundle"}
              </h3>
              {bundleConfig.shortDescription && (
                <p className="text-sm text-muted-foreground mb-3">
                  {bundleConfig.shortDescription}
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span className="text-muted-foreground">
                  {bundleConfig.startDate || "Not set"} -{" "}
                  {bundleConfig.endDate || "Not set"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                <span className="text-muted-foreground">
                  {selectedProducts.length} product
                  {selectedProducts.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t space-y-2">
              {selectedProducts.map((product) => {
                const discountedPrice =
                  product.discountType === "percentage"
                    ? product.price * (1 - product.discountValue / 100)
                    : product.price - product.discountValue;
                return (
                  <div
                    key={product.id}
                    className="flex items-center justify-between text-sm"
                  >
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
                        <span className="text-muted-foreground line-through">
                          ৳{product.price.toLocaleString()}
                        </span>
                      )}
                      <span className="font-medium">
                        ৳
                        {discountedPrice.toLocaleString(undefined, {
                          maximumFractionDigits: 0,
                        })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground">Original Price:</span>
                <span className="line-through text-muted-foreground">
                  ৳
                  {totalOriginalPrice.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}
                </span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground">Bundle Price:</span>
                <span className="text-xl font-bold">
                  ৳
                  {totalDiscountedPrice.toLocaleString(undefined, {
                    maximumFractionDigits: 0,
                  })}
                </span>
              </div>
              {totalSavings > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    You Save:
                  </span>
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    <span className="text-sm font-semibold text-green-600">
                      ৳
                      {totalSavings.toLocaleString(undefined, {
                        maximumFractionDigits: 0,
                      })}{" "}
                      ({((totalSavings / totalOriginalPrice) * 100).toFixed(0)}
                      %)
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
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="border-green-600 bg-green-50 text-green-900 dark:bg-green-950 dark:text-green-100">
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      <div className="flex gap-3">
        <Button
          onClick={handleGeneratePreview}
          disabled={isGenerating || isCreating}
          className="flex-1"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="ml-2">Generating Preview...</span>
            </>
          ) : (
            "Generate Bundle Preview"
          )}
        </Button>
      </div>

      {generatedBundles.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">
            Generated Bundle Preview ({generatedBundles.length} option
            {generatedBundles.length !== 1 ? "s" : ""})
          </h3>
          {generatedBundles.map((bundle, index) => (
            <Card key={bundle.id} className="p-6 bg-accent">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-lg font-semibold mb-1">
                      {bundle.name} - Option {index + 1}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Bundle ID: {bundle.id}
                    </p>
                  </div>
                  <Badge variant="secondary">Preview</Badge>
                </div>

                <div className="space-y-2">
                  {bundle.products.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span>{product.name}</span>
                      <div className="flex items-center gap-2">
                        {product.discountedPrice < product.price && (
                          <span className="text-muted-foreground line-through">
                            ৳{product.price.toLocaleString()}
                          </span>
                        )}
                        <span className="font-medium">
                          ৳
                          {product.discountedPrice.toLocaleString(undefined, {
                            maximumFractionDigits: 0,
                          })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Total Bundle Price
                    </p>
                    <p className="text-2xl font-bold">
                      ৳
                      {bundle.price.toLocaleString(undefined, {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                    {bundle.savings > 0 && (
                      <p className="text-sm text-green-600 font-medium">
                        Save ৳
                        {bundle.savings.toLocaleString(undefined, {
                          maximumFractionDigits: 0,
                        })}
                      </p>
                    )}
                  </div>
                  <Button
                    onClick={() => handleCreateBundle(bundle.id)}
                    disabled={isCreating}
                    size="lg"
                  >
                    {isCreating ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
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
  );
}
