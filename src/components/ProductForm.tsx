import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface ProductFormData {
  title: string;
  image_url: string;
  affiliate_link: string;
  store_name: string;
  price: string;
}

interface ProductFormProps {
  initialData?: ProductFormData;
  onSubmit: (data: ProductFormData) => void;
  onCancel?: () => void;
  loading?: boolean;
}

const emptyForm: ProductFormData = {
  title: "",
  image_url: "",
  affiliate_link: "",
  store_name: "",
  price: "",
};

const ProductForm = ({ initialData, onSubmit, onCancel, loading }: ProductFormProps) => {
  const [form, setForm] = useState<ProductFormData>(initialData ?? emptyForm);

  useEffect(() => {
    setForm(initialData ?? emptyForm);
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Nome do Produto *</Label>
        <Input
          id="title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          placeholder="Ex: Fone Bluetooth XYZ"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="image_url">URL da Imagem *</Label>
        <Input
          id="image_url"
          value={form.image_url}
          onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          required
          placeholder="https://..."
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="affiliate_link">Link Afiliado *</Label>
        <Input
          id="affiliate_link"
          value={form.affiliate_link}
          onChange={(e) => setForm({ ...form, affiliate_link: e.target.value })}
          required
          placeholder="https://..."
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="store_name">Nome da Loja *</Label>
        <Input
          id="store_name"
          value={form.store_name}
          onChange={(e) => setForm({ ...form, store_name: e.target.value })}
          required
          placeholder="Ex: Mercado Livre, Shopee, Amazon"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="price">Preço (opcional)</Label>
        <Input
          id="price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          placeholder="Ex: R$ 49,90"
        />
      </div>
      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={loading} className="bg-primary text-primary-foreground">
          {loading ? "Salvando..." : initialData ? "Atualizar" : "Adicionar"}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
};

export default ProductForm;
