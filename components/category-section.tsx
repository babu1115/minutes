import { Card } from "@/components/ui/card"

interface CategorySectionProps {
  title: string
  products: any[]
}

export default function CategorySection({ title, products }: CategorySectionProps) {
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <Card key={product.id} className="rounded-lg overflow-hidden">
            <div className="aspect-square bg-card" />
          </Card>
        ))}
      </div>
    </section>
  )
}
