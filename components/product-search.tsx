"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { makeRequestClient } from "@/lib/services/api-client";
import { API_ROUTES } from "@/lib/constants/api-routes";
import useSWR from "swr";
import { Search, Plus, X, Loader2 } from "lucide-react";
import type { Product, BundleProduct } from "./bundle-creator";
import type { AdminSku, SkuSearchApiResponse } from "@/models/sku";

type ProductSearchProps = {
  onAddProduct: (product: Product) => void;
  selectedProducts: BundleProduct[];
  onRemoveProduct: (productId: string) => void;
};

export function ProductSearch({
  onAddProduct,
  selectedProducts,
  onRemoveProduct,
}: ProductSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const {
    data: searchResults,
    isLoading: isSearching,
    error,
  } = useSWR(
    debouncedQuery ? `search-${debouncedQuery}` : null,
    async () => {
      const response = await makeRequestClient({
        url: API_ROUTES.PRODUCTS.search,
        method: "GET",
        params: {
          with_product_info: true,
          search: debouncedQuery,
          page: 1,
          limit: 10,
        },
      })
        .then((response) => {
          return response;
        })
        .catch((err) => {
          return err;
        });

      const responseData = response.data as SkuSearchApiResponse;
      const skuItems = responseData.data?.sku || [];

      return skuItems.map((sku: AdminSku) => ({
        id: String(sku.id),
        name: sku.name.en || sku.name.bn || "Untitled SKU",
        productName:
          sku.product?.title?.en ||
          sku.product?.title?.bn ||
          "Untitled Product",
        price: sku.final_price || sku.price || 0,
        description: sku.description || "",
        image: sku.media?.[0]?.resource_value || undefined,
        variantId: String(sku.id), // SKU ID is the variant ID
      }));
    },
    { revalidateOnFocus: false }
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const isProductSelected = (productId: string) => {
    return selectedProducts.some((p) => p.id === productId);
  };

  return (
    <div className="space-y-6 min-h-[40vh]">
      <div>
        <h2 className="text-xl font-semibold mb-4">Search Products</h2>
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            <Search className="h-4 w-4" />
          </div>
          <Input
            placeholder="Search for products to add to bundle..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`pl-10 transition-all duration-200 ${
              isSearching ? "ring-2 ring-blue-500/20" : ""
            }`}
          />
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      )}

      {isSearching && (
        <div className="text-center py-12">
          <div className="max-w-md mx-auto space-y-4">
            <div className="flex justify-center">
              <Loader2 className="h-8 w-8 text-muted-foreground animate-spin" />
            </div>
            <h3 className="text-lg font-medium text-muted-foreground">
              Searching...
            </h3>
          </div>
        </div>
      )}

      {!isSearching && !error && searchResults && searchResults.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground">
            Search Results
          </h3>
          {searchResults.map((product: Product) => (
            <Card key={product.id} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3 flex-1">
                  {product.image && (
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <h4 className="font-medium mb-1">{product.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      Product: {product.productName}
                    </p>
                    <p className="text-sm font-semibold">
                      ৳{product.price.toLocaleString()}
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  onClick={() => onAddProduct(product)}
                  disabled={isProductSelected(product.id)}
                  className="flex-shrink-0"
                >
                  <span>{isProductSelected(product.id) ? "Added" : "Add"}</span>
                  <Plus className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {!isSearching &&
        !error &&
        debouncedQuery &&
        searchResults &&
        searchResults.length === 0 && (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto space-y-4">
              <div className="text-6xl text-muted-foreground/30">📦</div>
              <h3 className="text-lg font-medium text-muted-foreground">
                No Products Found
              </h3>
              <p className="text-sm text-muted-foreground">
                No products found for "{debouncedQuery}". Try different keywords
                or check your spelling.
              </p>
            </div>
          </div>
        )}

      {selectedProducts.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-muted-foreground">
              Selected Products ({selectedProducts.length})
            </h3>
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
                    <p className="text-sm text-muted-foreground">
                      Product: {product.productName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      ৳{product.price.toLocaleString()}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onRemoveProduct(product.id)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
