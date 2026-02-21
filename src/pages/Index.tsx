import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { Loader2 } from "lucide-react";

const Index = () => {
  const { data: products, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8 sm:py-12">
        <div className="mb-8 text-center">
          <p className="text-muted-foreground">
            Produtos selecionados com os melhores preços da internet 🔥
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : !products?.length ? (
          <div className="py-20 text-center text-muted-foreground">
            Nenhum produto disponível no momento.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                title={product.title}
                image_url={product.image_url}
                affiliate_link={product.affiliate_link}
                store_name={product.store_name}
                price={product.price}
                index={index}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Utilidade ou Futilidade? — Todos os direitos reservados.
      </footer>
    </div>
  );
};

export default Index;
