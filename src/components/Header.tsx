import { ShoppingBag } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-center gap-3">
        <ShoppingBag className="h-7 w-7 text-primary" />
        <h1 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Utilidade ou Futilidade?
        </h1>
      </div>
    </header>
  );
};

export default Header;
