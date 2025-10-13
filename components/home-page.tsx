"use client";

import { BundleCreator } from "./bundle-creator";
import { Navbar } from "./layout/navbar";
import { ProtectedRoute } from "@/lib/auth/protected-route";

export function HomePage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto py-8 px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Product Bundle Manager
            </h1>
            <p className="text-muted-foreground">
              Create and manage product bundles with custom discounts
            </p>
          </div>
          <BundleCreator />
        </main>
      </div>
    </ProtectedRoute>
  );
}
