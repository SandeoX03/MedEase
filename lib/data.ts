import type { Product } from "./types"

// Mock data for products
const medicines: Product[] = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    description: "Effective pain relief for headaches, toothaches, and fever reduction.",
    price: 5.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "pain-relief",
    inStock: true,
    discount: 0,
    dosage: "500mg",
    manufacturer: "HealthPharm",
    requiresPrescription: false,
  },
  {
    id: "2",
    name: "Ibuprofen 200mg",
    description: "Anti-inflammatory medication for pain and swelling relief.",
    price: 6.99,
    originalPrice: 8.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "pain-relief",
    inStock: true,
    discount: 22,
    dosage: "200mg",
    manufacturer: "MediCorp",
    requiresPrescription: false,
  },
  {
    id: "3",
    name: "Cold & Flu Relief",
    description: "Multi-symptom relief for cold and flu symptoms including congestion and fever.",
    price: 9.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "cold-flu",
    inStock: true,
    discount: 0,
    manufacturer: "WellnessPharma",
    requiresPrescription: false,
  },
  {
    id: "4",
    name: "Vitamin D3 1000IU",
    description: "Daily supplement to support bone health and immune function.",
    price: 12.99,
    originalPrice: 15.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "vitamins-supplements",
    inStock: true,
    discount: 19,
    dosage: "1000IU",
    manufacturer: "VitaHealth",
    requiresPrescription: false,
  },
  {
    id: "5",
    name: "Digestive Enzymes",
    description: "Supports healthy digestion and nutrient absorption.",
    price: 14.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "digestive-health",
    inStock: false,
    discount: 0,
    manufacturer: "NatureCare",
    requiresPrescription: false,
  },
  {
    id: "6",
    name: "Allergy Relief",
    description: "Fast-acting relief from seasonal allergies and hay fever symptoms.",
    price: 8.49,
    image: "/placeholder.svg?height=300&width=300",
    category: "allergy",
    inStock: true,
    discount: 0,
    manufacturer: "AllerClear",
    requiresPrescription: false,
  },
  {
    id: "7",
    name: "Multivitamin Complex",
    description: "Complete daily vitamin and mineral supplement for overall health.",
    price: 19.99,
    originalPrice: 24.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "vitamins-supplements",
    inStock: true,
    discount: 20,
    manufacturer: "VitaHealth",
    requiresPrescription: false,
  },
  {
    id: "8",
    name: "Omega-3 Fish Oil",
    description: "Supports heart health and cognitive function.",
    price: 15.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "vitamins-supplements",
    inStock: true,
    discount: 0,
    manufacturer: "OceanHealth",
    requiresPrescription: false,
  },
  {
    id: "9",
    name: "Probiotic 10 Billion CFU",
    description: "Supports gut health and immune function with 10 probiotic strains.",
    price: 22.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "digestive-health",
    inStock: true,
    discount: 0,
    manufacturer: "GutBalance",
    requiresPrescription: false,
  },
  {
    id: "10",
    name: "Melatonin 5mg",
    description: "Promotes healthy sleep patterns and quality rest.",
    price: 7.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "sleep-aids",
    inStock: true,
    discount: 0,
    dosage: "5mg",
    manufacturer: "SleepWell",
    requiresPrescription: false,
  },
  {
    id: "11",
    name: "Calcium + Vitamin D",
    description: "Supports bone health and density.",
    price: 11.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "vitamins-supplements",
    inStock: true,
    discount: 0,
    manufacturer: "BoneStrength",
    requiresPrescription: false,
  },
  {
    id: "12",
    name: "Zinc Lozenges",
    description: "Supports immune function and may reduce cold duration.",
    price: 8.99,
    originalPrice: 10.99,
    image: "/placeholder.svg?height=300&width=300",
    category: "cold-flu",
    inStock: true,
    discount: 18,
    manufacturer: "ImmuneBoost",
    requiresPrescription: false,
  },
]

// Function to get all medicines
export async function getMedicines(limit?: number): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  if (limit) {
    return medicines.slice(0, limit)
  }

  return medicines
}

// Function to get a medicine by ID
export async function getMedicineById(id: string): Promise<Product | undefined> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  return medicines.find((medicine) => medicine.id === id)
}

// Function to get medicines by category
export async function getMedicinesByCategory(category: string): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  return medicines.filter((medicine) => medicine.category === category)
}

// Function to search medicines
export async function searchMedicines(query: string): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  const lowercaseQuery = query.toLowerCase()

  return medicines.filter(
    (medicine) =>
      medicine.name.toLowerCase().includes(lowercaseQuery) ||
      medicine.description.toLowerCase().includes(lowercaseQuery) ||
      medicine.category.toLowerCase().includes(lowercaseQuery),
  )
}

// Function to get related products
export async function getRelatedProducts(productId: string, limit = 4): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  const product = medicines.find((medicine) => medicine.id === productId)
  if (!product) return []

  return medicines
    .filter((medicine) => medicine.category === product.category && medicine.id !== productId)
    .slice(0, limit)
}

// Function to get featured products
export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300))

  // For demo purposes, we'll just return products with a discount
  const discountedProducts = medicines.filter((medicine) => medicine.discount > 0)

  // If we don't have enough discounted products, add some regular ones
  if (discountedProducts.length < limit) {
    const regularProducts = medicines.filter((medicine) => medicine.discount === 0)
    return [...discountedProducts, ...regularProducts].slice(0, limit)
  }

  return discountedProducts.slice(0, limit)
}

