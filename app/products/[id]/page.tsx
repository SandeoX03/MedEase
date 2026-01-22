import { getMedicineById, getRelatedProducts } from "@/lib/data"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import ProductCard from "@/components/product-card"
import AddToCartButton from "@/components/add-to-cart-button"
import { formatPrice, getDiscountedPrice } from "@/lib/utils"

export default async function ProductPage({
  params,
}: {
  params: { id: string }
}) {
  const product = await getMedicineById(params.id)

  if (!product) {
    notFound()
  }

  // Get related products from the same category
  const relatedProducts = await getRelatedProducts(product.id, 4)

  const actualPrice = product.discount > 0 ? getDiscountedPrice(product.price, product.discount) : product.price

  return (
    <div className="container-custom py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="bg-muted rounded-lg overflow-hidden">
          <img
            src={product.image || "/placeholder.svg?height=500&width=500"}
            alt={product.name}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-sm font-normal">
                {product.category
                  .split("-")
                  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(" ")}
              </Badge>
              {product.inStock ? (
                <Badge variant="outline" className="badge-stock">
                  In Stock
                </Badge>
              ) : (
                <Badge variant="outline" className="badge-out-of-stock">
                  Out of Stock
                </Badge>
              )}
            </div>
            <h1 className="heading-2">{product.name}</h1>
            <p className="text-muted-foreground mt-2">{product.description}</p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold">{formatPrice(actualPrice)}</span>
            {product.discount > 0 && (
              <>
                <span className="text-lg text-muted-foreground line-through">{formatPrice(product.price)}</span>
                <Badge className="badge-sale">{product.discount}% OFF</Badge>
              </>
            )}
          </div>

          <div className="space-y-2 bg-muted p-4 rounded-lg">
            {product.dosage && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Dosage:</span>
                <span className="font-medium">{product.dosage}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Manufacturer:</span>
              <span className="font-medium">{product.manufacturer}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Prescription Required:</span>
              <span className="font-medium">{product.requiresPrescription ? "Yes" : "No"}</span>
            </div>
          </div>

          <AddToCartButton product={product} />
        </div>
      </div>

      {/* Product Information Tabs */}
      <Tabs defaultValue="details" className="mb-12">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="usage">Usage & Dosage</TabsTrigger>
          <TabsTrigger value="warnings">Warnings</TabsTrigger>
        </TabsList>
        <TabsContent value="details" className="p-6 bg-muted rounded-lg mt-2">
          <h3 className="text-lg font-semibold mb-2">Product Details</h3>
          <p>
            {product.name} is manufactured by {product.manufacturer} and is used for treating various conditions. This
            medication is{" "}
            {product.requiresPrescription ? "available only with a prescription" : "available over the counter"}.
          </p>
          <p className="mt-2">
            Each unit contains {product.dosage} of active ingredient. Store in a cool, dry place away from direct
            sunlight.
          </p>
        </TabsContent>
        <TabsContent value="usage" className="p-6 bg-muted rounded-lg mt-2">
          <h3 className="text-lg font-semibold mb-2">Usage & Dosage</h3>
          <p>
            Take as directed by your healthcare provider. The typical dosage is one unit every 4-6 hours as needed, not
            exceeding the maximum daily dose.
          </p>
          <p className="mt-2">For best results, take with a full glass of water. May be taken with or without food.</p>
        </TabsContent>
        <TabsContent value="warnings" className="p-6 bg-muted rounded-lg mt-2">
          <h3 className="text-lg font-semibold mb-2">Warnings & Precautions</h3>
          <p>
            Keep out of reach of children. Do not use if you are allergic to any of the ingredients. Consult your doctor
            before use if you have any medical conditions or are taking other medications.
          </p>
          <p className="mt-2">Discontinue use and seek medical attention if you experience any adverse reactions.</p>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="heading-3 mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

