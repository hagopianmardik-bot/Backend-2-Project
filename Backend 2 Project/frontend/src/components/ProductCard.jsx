import { Link } from "react-router-dom";

const ProductCard = ({ id, name, price, imageUrl, category }) => {
  return (
    <Link to={`/product/${id}`} className="product-card group block">
      <div className="overflow-hidden bg-muted">
        <img
          src={imageUrl || "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600"}
          alt={name}
          className="product-image"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
          {category}
        </p>
        <h3 className="text-base font-normal mb-2 group-hover:text-accent transition-colors">
          {name}
        </h3>
        <p className="price-tag">
          ${price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
