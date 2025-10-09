import { BundleCreator } from "@/components/bundle-creator"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Product Bundle Manager</h1>
          <p className="text-muted-foreground">Create and manage product bundles with custom discounts</p>
        </div>
        <BundleCreator />
      </div>
    </main>
  )
}
