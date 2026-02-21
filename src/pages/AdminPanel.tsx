import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import ProductForm, { type ProductFormData } from "@/components/ProductForm";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Plus, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

interface Product {
  id: string;
  title: string;
  image_url: string;
  affiliate_link: string;
  store_name: string;
  price: string | null;
  created_at: string;
}

const AdminPanel = () => {
  const queryClient = useQueryClient();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data: products, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Product[];
    },
  });

  const addMutation = useMutation({
    mutationFn: async (data: ProductFormData) => {
      const { error } = await supabase.from("products").insert({
        title: data.title,
        image_url: data.image_url,
        affiliate_link: data.affiliate_link,
        store_name: data.store_name,
        price: data.price || null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setShowForm(false);
      toast.success("Produto adicionado!");
    },
    onError: () => toast.error("Erro ao adicionar produto."),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: ProductFormData }) => {
      const { error } = await supabase
        .from("products")
        .update({
          title: data.title,
          image_url: data.image_url,
          affiliate_link: data.affiliate_link,
          store_name: data.store_name,
          price: data.price || null,
        })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setEditingProduct(null);
      toast.success("Produto atualizado!");
    },
    onError: () => toast.error("Erro ao atualizar produto."),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Produto excluído!");
    },
    onError: () => toast.error("Erro ao excluir produto."),
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container flex h-16 items-center gap-3">
          <ShoppingBag className="h-6 w-6 text-primary" />
          <h1 className="font-display text-lg font-bold text-foreground">Painel Admin</h1>
        </div>
      </header>

      <main className="container max-w-3xl py-8">
        {/* Add / Edit Form */}
        {(showForm || editingProduct) && (
          <div className="mb-8 rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 font-display text-lg font-semibold text-card-foreground">
              {editingProduct ? "Editar Produto" : "Novo Produto"}
            </h2>
            <ProductForm
              initialData={
                editingProduct
                  ? {
                      title: editingProduct.title,
                      image_url: editingProduct.image_url,
                      affiliate_link: editingProduct.affiliate_link,
                      store_name: editingProduct.store_name,
                      price: editingProduct.price ?? "",
                    }
                  : undefined
              }
              onSubmit={(data) =>
                editingProduct
                  ? updateMutation.mutate({ id: editingProduct.id, data })
                  : addMutation.mutate(data)
              }
              onCancel={() => {
                setShowForm(false);
                setEditingProduct(null);
              }}
              loading={addMutation.isPending || updateMutation.isPending}
            />
          </div>
        )}

        {!showForm && !editingProduct && (
          <Button onClick={() => setShowForm(true)} className="mb-6 gap-2 bg-primary text-primary-foreground">
            <Plus className="h-4 w-4" />
            Adicionar Produto
          </Button>
        )}

        {/* Product List */}
        {isLoading ? (
          <p className="text-muted-foreground">Carregando...</p>
        ) : !products?.length ? (
          <p className="text-muted-foreground">Nenhum produto cadastrado.</p>
        ) : (
          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4 rounded-lg border border-border bg-card p-4"
              >
                <img
                  src={product.image_url}
                  alt={product.title}
                  className="h-16 w-16 rounded-md object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="truncate font-semibold text-card-foreground">{product.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {product.store_name} {product.price ? `• ${product.price}` : ""}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => {
                      setEditingProduct(product);
                      setShowForm(false);
                    }}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                    onClick={() => {
                      if (confirm("Excluir este produto?")) {
                        deleteMutation.mutate(product.id);
                      }
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPanel;
