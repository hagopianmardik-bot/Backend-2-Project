import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { useCategories, useCategoryBySlug } from "@/hooks/useCategories";
import { Loader2, Search, X } from "lucide-react";
import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const categorySlug = searchParams.get("category");

  const { data: allProducts, isLoading, error } = useProducts();
  const { data: categories } = useCategories();
  const { data: activeCategory } = useCategoryBySlug(categorySlug);

  const products = useMemo(() => {
    let filtered = allProducts;

    if (activeCategory && filtered) {
      filtered = filtered.filter((p) => p.categoryId === activeCategory.id);
    }

    if (isSearching && filtered) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.categoryName.toLowerCase().includes(query) ||
          (p.description && p.description.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [allProducts, searchQuery, isSearching, activeCategory]);

  const handleCategoryFilter = (slug) => {
    if (slug) {
      setSearchParams({ category: slug });
    } else {
      setSearchParams({});
    }
  };

  const handleSearch = (value) => {
    setSearchQuery(value);
    setIsSearching(value.trim().length > 0);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setIsSearching(false);
  };

  return (
    <Layout>
      <div className="container py-8 md:py-12">
        {/* Hero Section */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl font-light tracking-wide mb-4">
            New Collection
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Timeless pieces crafted with care. Designed for the modern wardrobe.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-12 pr-12 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X size={20} />
              </button>
            )}
          </div>
          {isSearching && searchQuery && (
            <p className="text-sm text-muted-foreground mt-2 text-center">
              {products?.length || 0} result{products?.length !== 1 ? 's' : ''} for "{searchQuery}"
            </p>
          )}
        </div>

        {/* Category Filters */}
        {categories && categories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <button
              onClick={() => handleCategoryFilter(null)}
              className={`px-4 py-2 text-xs uppercase tracking-widest rounded-full border transition-colors ${
                !categorySlug
                  ? "bg-foreground text-background border-foreground"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryFilter(cat.slug)}
                className={`px-4 py-2 text-xs uppercase tracking-widest rounded-full border transition-colors ${
                  categorySlug === cat.slug
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {/* Products Grid */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground">Failed to load products. Please try again.</p>
          </div>
        ) : products && products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, index) => (
              <div 
                key={product.id} 
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  imageUrl={product.imageUrl}
                  category={product.categoryName}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground">
              {isSearching
                ? `No products found for "${searchQuery}"`
                : categorySlug
                  ? `No products in this category yet.`
                  : 'No products available yet.'}
            </p>
            {(isSearching || categorySlug) && (
              <button
                onClick={() => { clearSearch(); handleCategoryFilter(null); }}
                className="mt-4 btn-outline"
              >
                View All Products
              </button>
            )}
          </div>
        )}
      </div>

      {/* Decorative Images Section */}
      <div className="border-t border-border mt-16 md:mt-24">
        <div className="container py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="overflow-hidden rounded-lg bg-muted">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=400&fit=crop"
                alt="Fashion styling"
                className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-lg bg-muted">
              <img
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=400&fit=crop"
                alt="Minimalist design"
                className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-lg bg-muted">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=400&fit=crop"
                alt="Premium quality"
                className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Index;
