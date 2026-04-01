import { Container, SectionTitle } from "@/components/ui";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  return (
    <Container className="py-12">
      <SectionTitle
        title={`Category: ${slug}`}
        subtitle="Browse products in this category"
      />
      <div className="text-sm text-gray-400">
        Category page — coming soon
      </div>
    </Container>
  );
}
