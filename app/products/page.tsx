import { getMedicines } from "@/lib/data"
import ProductCard from "@/components/product-card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, Filter } from "lucide-react"

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { query?: string; category?: string; sort?: string }
}) {
  const query = searchParams.query || ""
  const category = searchParams.category || ""
  const sort = searchParams.sort || ""

  let products = await getMedicines()

  // Filter by search query
  if (query) {
    products = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()),
    )
  }

  // Filter by category
  if (category && category !== "all") {
    products = products.filter((product) => product.category === category)
  }

  // Sort products
  if (sort) {
    switch (sort) {
      case "price-asc":
        products = products.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        products = products.sort((a, b) => b.price - a.price)
        break
      case "name-asc":
        products = products.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "name-desc":
        products = products.sort((a, b) => b.name.localeCompare(a.name))
        break
      default:
        break
    }
  }

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "pain-relief", label: "Pain Relief" },
    { value: "cold-flu", label: "Cold & Flu" },
    { value: "vitamins-supplements", label: "Vitamins & Supplements" },
    { value: "digestive-health", label: "Digestive Health" },
    { value: "allergy", label: "Allergy" },
    { value: "sleep-aids", label: "Sleep Aids" },
  ]

  const sortOptions = [
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "name-asc", label: "Name: A to Z" },
    { value: "name-desc", label: "Name: Z to A" },
  ]

  return (
    <div className="container-custom py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="heading-2">All Products</h1>
        <p className="text-muted-foreground">Showing {products.length} products</p>
      </div>

      {/* Filters and Search */}
      <div className="bg-muted p-4 rounded-lg mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <form>
              <Input name="query" placeholder="Search products..." defaultValue={query} className="pl-10" />
              <input type="hidden" name="category" value={category} />
              <input type="hidden" name="sort" value={sort} />
              <Button type="submit" className="sr-only">
                Search
              </Button>
            </form>
          </div>

          <form className="flex gap-2">
            <input type="hidden" name="query" value={query} />
            <Select name="category" defaultValue={category}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="submit" variant="secondary">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </form>

          <form className="flex gap-2">
            <input type="hidden" name="query" value={query} />
            <input type="hidden" name="category" value={category} />
            <Select name="sort" defaultValue={sort}>
              <SelectTrigger className="flex-1">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="submit" variant="secondary">
              Sort
            </Button>
          </form>
        </div>
      </div>

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold mb-2">No products found</h2>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}

