function ProductCard({ product }) {
  const { title, price, thumbnail, rating } = product;

  return (
    <div className="rounded-xl bg-white p-4 shadow-md hover:shadow-xl">
      <img
        src={thumbnail}
        alt={title}
        className="h-48 w-full object-contain"
      />

      <h2 className="mt-3 text-lg font-bold">
        {title}
      </h2>

      <p className="mt-2 text-xl font-semibold text-blue-600">
        ${price}
      </p>

      <p className="mt-2 text-yellow-600">
        ★ {rating}
      </p>

      <button className="mt-4 w-full rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700">
        Add to cart
      </button>
    </div>
  );
}

export default ProductCard;
