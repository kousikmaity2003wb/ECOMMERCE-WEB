import ProductCard from "../components/ProductCard";

function Home({ products }) {
    return (
        <div className="mx-auto max-w-7xl p-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products.slice(0,2).map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>
        </div>
    );
}

export default Home;
