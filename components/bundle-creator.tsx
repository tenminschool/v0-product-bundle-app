"use client";

import { useState } from "react";
import { ProductSearch } from "./product-search";
import { BundleConfiguration } from "./bundle-configuration";
import { BundlePreview } from "./bundle-preview";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type Product = {
  id: string;
  name: string;
  productName?: string;
  price: number;
  image?: string;
  description?: string;
  variantId?: string;
};

export type BundleProduct = Product & {
  isBaseProduct: boolean;
  discountType: "percentage" | "fixed";
  discountValue: number;
};

export type BundleConfig = {
  name: string;
  startDate: string;
  endDate: string;
  shortDescription: string;
  longDescription: string;
};

export function BundleCreator() {
  const [selectedProducts, setSelectedProducts] = useState<BundleProduct[]>([]);
  const [bundleConfig, setBundleConfig] = useState<BundleConfig>({
    name: "",
    startDate: "",
    endDate: "",
    shortDescription: "",
    longDescription: "",
  });
  const [activeTab, setActiveTab] = useState("search");

  const handleAddProduct = (product: Product) => {
    const bundleProduct: BundleProduct = {
      ...product,
      isBaseProduct: selectedProducts.length === 0,
      discountType: "percentage",
      discountValue: 0,
    };
    setSelectedProducts([...selectedProducts, bundleProduct]);
  };

  const handleRemoveProduct = (productId: string) => {
    setSelectedProducts(selectedProducts.filter((p) => p.id !== productId));
  };

  const handleUpdateProduct = (
    productId: string,
    updates: Partial<BundleProduct>
  ) => {
    setSelectedProducts(
      selectedProducts.map((p) =>
        p.id === productId ? { ...p, ...updates } : p
      )
    );
  };

  const canProceedToConfig = selectedProducts.length > 0;
  const canProceedToPreview =
    canProceedToConfig &&
    bundleConfig.name &&
    bundleConfig.startDate &&
    bundleConfig.endDate;

  return (
    <div className="max-w-7xl mx-auto">
      <Card className="p-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="search">1. Select Products</TabsTrigger>
            <TabsTrigger value="configure" disabled={!canProceedToConfig}>
              2. Configure Bundle
            </TabsTrigger>
            <TabsTrigger value="preview" disabled={!canProceedToPreview}>
              3. Preview & Create
            </TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="space-y-6">
            <ProductSearch
              onAddProduct={handleAddProduct}
              selectedProducts={selectedProducts}
              onRemoveProduct={handleRemoveProduct}
            />
          </TabsContent>

          <TabsContent value="configure" className="space-y-6">
            <BundleConfiguration
              bundleConfig={bundleConfig}
              onConfigChange={setBundleConfig}
              selectedProducts={selectedProducts}
              onUpdateProduct={handleUpdateProduct}
              onRemoveProduct={handleRemoveProduct}
            />
          </TabsContent>

          <TabsContent value="preview" className="space-y-6">
            <BundlePreview
              bundleConfig={bundleConfig}
              selectedProducts={selectedProducts}
            />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
