import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { useProduct, useProducts } from "@/hooks/useProducts";
import { useCategory } from "@/hooks/useCategories";
import { ArrowLeft, Loader2 } from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const { data: product, isLoading, error } = useProduct(id || "");
  const { data: allProducts } = useProducts();
  const { data: category } = useCategory(product?.categoryId);

  const similarProducts = allProducts
    ?.filter(p => p.categoryName === product?.categoryName && p.id !== product?.id)
    .slice(0, 4) || [];

  if (isLoading) {
    return (
      <Layout>
        <div className="container py-20 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
        </div>
      </Layout>
    );
  }

  if (error || !product) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <p className="text-muted-foreground mb-4">Product not found</p>
          <Link to="/" className="btn-outline inline-block">
            Back to Shop
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-8 md:py-12">
        {/* Back Link */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          <span className="text-sm uppercase tracking-widest">Back to Shop</span>
        </Link>

        <div className="grid md:grid-cols-5 gap-8 md:gap-12">
          {/* Product Image */}
          <div className="md:col-span-2 bg-muted rounded overflow-hidden max-w-md mx-auto md:mx-0 w-full">
            <img
              src={product.imageUrl || "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800"}
              alt={product.name}
              className="w-full aspect-[3/4] object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="md:col-span-3 flex flex-col">
            <Link
              to={category ? `/?category=${category.slug}` : "/"}
              className="text-xs uppercase tracking-widest text-muted-foreground mb-2 hover:text-foreground transition-colors"
            >
              {product.categoryName}
            </Link>
            <h1 className="text-2xl md:text-3xl font-light mb-4">
              {product.name}
            </h1>
            <p className="text-xl mb-6">
              ${product.price.toFixed(2)}
            </p>

            {product.description && (
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {product.description}
              </p>
            )}
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="mt-16 md:mt-24">
            <h2 className="text-2xl md:text-3xl font-light mb-8 text-center">
              Similar Products
            </h2>
            <div className="grid grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
              {similarProducts.map((similarProduct) => (
                <ProductCard
                  key={similarProduct.id}
                  id={similarProduct.id}
                  name={similarProduct.name}
                  price={similarProduct.price}
                  imageUrl={similarProduct.imageUrl}
                  category={similarProduct.categoryName}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ProductDetail;
