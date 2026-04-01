import { Container } from "@/components/ui";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  return (
    <Container className="py-12">
      <h1 className="text-2xl font-bold">Product #{id}</h1>
      <div className="mt-4 text-sm text-gray-400">
        Product details page — coming soon
      </div>
    </Container>
  );
}
