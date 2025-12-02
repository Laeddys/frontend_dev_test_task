import ProductList from "../components/ProductList";

// fetch products from API at build time
async function getProducts() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
      next: { revalidate: 3600 }, // revalidate every hour
    });
    if (!res.ok) throw new Error("Failed to fetch products");
    return await res.json();

    return [];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default async function Home() {
  const initialProducts = await getProducts();

  return <ProductList initialProducts={initialProducts} />;
}
