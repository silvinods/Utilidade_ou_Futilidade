import { ExternalLink } from "lucide-react";

interface ProductCardProps {
  title: string;
  image_url: string;
  affiliate_link: string;
  store_name: string;
  price?: string | null;
  index: number;
}

const ProductCard = ({ title, image_url, affiliate_link, store_name, price, index }: ProductCardProps) => {
  return (
    <div
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={image_url}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-md bg-store-badge px-2.5 py-1 text-xs font-semibold text-store-badge-foreground shadow-sm">
          {store_name}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="font-display text-sm font-semibold leading-snug text-card-foreground line-clamp-2 sm:text-base">
          {title}
        </h3>

        {price && (
          <span className="text-lg font-bold text-primary">
            {price}
          </span>
        )}

        <div className="mt-auto pt-2">
          <a
            href={affiliate_link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-cta px-4 py-2.5 text-sm font-semibold text-cta-foreground transition-colors hover:opacity-90"
          >
            Ver na Loja
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
