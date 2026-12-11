import ProductCard from "../components/ProductCard";

export default function HomePage() {
  return (
    <>
      <h1>Halo dari home page</h1>
      <p className="mb-8">Dicoba untuk keperluan setup routing</p>

      <div className="grid sm:grid-cols-3 grid-cols-2 gap-4">
        <ProductCard />
        <ProductCard />
        <ProductCard />

        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </>
  );
}
