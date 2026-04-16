import { useState } from "react";
import Layout from "@/components/Layout";
import { useProducts, useCreateProduct, useDeleteProduct } from "@/hooks/useProducts";
import { useCategories, useCreateCategory, useDeleteCategory } from "@/hooks/useCategories";
import { Loader2, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";

const emptyForm = {
  name: "",
  description: "",
  price: 0,
  categoryId: "",
  imageUrl: "",
};

const generateSlug = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const Admin = () => {
  const { data: products, isLoading } = useProducts();
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const createProduct = useCreateProduct();
  const deleteProduct = useDeleteProduct();
  const createCategory = useCreateCategory();
  const deleteCategory = useDeleteCategory();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false);
  const [categoryForm, setCategoryForm] = useState({ name: "" });

  const openNewForm = () => {
    setFormData({
      ...emptyForm,
      categoryId: categories?.[0]?.id || "",
    });
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setFormData(emptyForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Please enter a product name");
      return;
    }

    if (formData.price <= 0) {
      toast.error("Please enter a valid price");
      return;
    }

    if (!formData.categoryId) {
      toast.error("Please select a category");
      return;
    }

    try {
      await createProduct.mutateAsync({
        name: formData.name,
        slug: generateSlug(formData.name),
        description: formData.description,
        price: formData.price,
        imageUrl: formData.imageUrl,
        categoryId: Number(formData.categoryId),
      });
      closeForm();
    } catch {
      // Error handled in mutation
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      await deleteProduct.mutateAsync(id);
    }
  };

  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    if (!categoryForm.name.trim()) {
      toast.error("Please enter a category name");
      return;
    }
    try {
      await createCategory.mutateAsync({
        name: categoryForm.name,
        slug: generateSlug(categoryForm.name),
      });
      setCategoryForm({ name: "" });
      setIsCategoryFormOpen(false);
    } catch {
      // Error handled in mutation
    }
  };

  const handleDeleteCategory = async (id) => {
    if (confirm("This will also delete all products in this category. Continue?")) {
      await deleteCategory.mutateAsync(id);
    }
  };

  return (
    <Layout>
      <div className="container py-8 md:py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="section-title">Product Management</h1>
          <button onClick={openNewForm} className="btn-primary flex items-center gap-2">
            <Plus size={18} />
            <span className="hidden sm:inline">Add Product</span>
          </button>
        </div>

        {/* Products Table */}
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        ) : products && products.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-2 text-xs uppercase tracking-widest text-muted-foreground font-normal">
                    Product
                  </th>
                  <th className="text-left py-4 px-2 text-xs uppercase tracking-widest text-muted-foreground font-normal hidden md:table-cell">
                    Category
                  </th>
                  <th className="text-left py-4 px-2 text-xs uppercase tracking-widest text-muted-foreground font-normal">
                    Price
                  </th>
                  <th className="text-right py-4 px-2 text-xs uppercase tracking-widest text-muted-foreground font-normal">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-border">
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.imageUrl || "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=100"}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded hidden sm:block"
                        />
                        <span className="font-normal">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-2 text-muted-foreground capitalize hidden md:table-cell">
                      {product.categoryName}
                    </td>
                    <td className="py-4 px-2">${product.price.toFixed(2)}</td>
                    <td className="py-4 px-2">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 hover:bg-destructive/10 text-destructive rounded transition-colors"
                          aria-label="Delete product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/50 rounded">
            <p className="text-muted-foreground mb-4">No products yet</p>
            <button onClick={openNewForm} className="btn-outline">
              Add Your First Product
            </button>
          </div>
        )}

        {/* Form Modal */}
        {isFormOpen && (
          <div className="fixed inset-0 bg-foreground/50 z-50 flex items-center justify-center p-4">
            <div className="bg-background rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center p-6 border-b border-border">
                <h2 className="text-xl font-light">
                  New Product
                </h2>
                <button onClick={closeForm} className="p-2 hover:bg-muted rounded transition-colors">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm uppercase tracking-widest mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="admin-input"
                    placeholder="Product name"
                  />
                </div>

                <div>
                  <label className="block text-sm uppercase tracking-widest mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="admin-input min-h-[100px] resize-none"
                    placeholder="Product description"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm uppercase tracking-widest mb-2">Price</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                      className="admin-input"
                      placeholder="0.00"
                    />
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-widest mb-2">Category</label>
                    <select
                      value={formData.categoryId}
                      onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                      className="admin-input"
                    >
                      <option value="" disabled>Select a category</option>
                      {categories?.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm uppercase tracking-widest mb-2">Image URL</label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="admin-input"
                    placeholder="https://..."
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={closeForm} className="btn-outline flex-1">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={createProduct.isPending}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    {createProduct.isPending && (
                      <Loader2 size={16} className="animate-spin" />
                    )}
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Category Management */}
        <div className="mt-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="section-title">Category Management</h2>
            <button
              onClick={() => setIsCategoryFormOpen(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">Add Category</span>
            </button>
          </div>

          {categoriesLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : categories && categories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {categories.map((cat) => {
                const count = products?.filter((p) => p.categoryId === cat.id).length || 0;
                return (
                  <div
                    key={cat.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div>
                      <p className="font-normal">{cat.name}</p>
                      <p className="text-xs text-muted-foreground">
                        /{cat.slug} &middot; {count} product{count !== 1 ? "s" : ""}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteCategory(cat.id)}
                      className="p-2 hover:bg-destructive/10 text-destructive rounded transition-colors"
                      aria-label="Delete category"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 bg-muted/50 rounded">
              <p className="text-muted-foreground">No categories yet</p>
            </div>
          )}
        </div>

        {/* Category Form Modal */}
        {isCategoryFormOpen && (
          <div className="fixed inset-0 bg-foreground/50 z-50 flex items-center justify-center p-4">
            <div className="bg-background rounded-lg w-full max-w-sm">
              <div className="flex justify-between items-center p-6 border-b border-border">
                <h2 className="text-xl font-light">New Category</h2>
                <button
                  onClick={() => setIsCategoryFormOpen(false)}
                  className="p-2 hover:bg-muted rounded transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleCategorySubmit} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm uppercase tracking-widest mb-2">Name</label>
                  <input
                    type="text"
                    value={categoryForm.name}
                    onChange={(e) => setCategoryForm({ name: e.target.value })}
                    className="admin-input"
                    placeholder="Category name"
                  />
                  {categoryForm.name && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Slug: {generateSlug(categoryForm.name)}
                    </p>
                  )}
                </div>
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsCategoryFormOpen(false)}
                    className="btn-outline flex-1"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={createCategory.isPending}
                    className="btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    {createCategory.isPending && (
                      <Loader2 size={16} className="animate-spin" />
                    )}
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Admin;
