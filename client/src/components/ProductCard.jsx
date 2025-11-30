import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/utils";

export default function ProductCard({ product }) {
  const isOutOfStock = product.stock === 0;

  return (
    <Link href={`/product/${product.id || product._id}`}>
      <Card
        className="group overflow-visible cursor-pointer hover-elevate transition-all duration-200"
        data-testid={`card-product-${product.id || product._id}`}
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-md">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            data-testid={`img-product-${product.id || product._id}`}
          />
          {isOutOfStock && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
              <Badge variant="secondary" className="text-sm">
                Out of Stock
              </Badge>
            </div>
          )}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            <Badge variant="secondary" className="text-xs">
              {product.category}
            </Badge>
          </div>
        </div>
        <CardContent className="p-4">
          <h3
            className="font-medium text-foreground line-clamp-2 mb-1"
            data-testid={`text-product-name-${product.id || product._id}`}
          >
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <p
              className="text-lg font-bold text-foreground"
              data-testid={`text-product-price-${product.id || product._id}`}
            >
              {formatPrice(product.price)}
            </p>
            <div className="flex gap-1">
              {product.sizes?.slice(0, 3).map((size) => (
                <span
                  key={size}
                  className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded"
                >
                  {size}
                </span>
              ))}
              {product.sizes?.length > 3 && (
                <span className="text-xs text-muted-foreground">
                  +{product.sizes.length - 3}
                </span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
