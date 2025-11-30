import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Minus, Plus, ShoppingCart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { formatPrice } from "@/lib/utils";

export default function ProductDetail() {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const { data: product, isLoading, error } = useQuery({
    queryKey: ["/api/products", id],
    queryFn: async () => {
      const res = await fetch(`/api/products/${id}`);
      if (!res.ok) throw new Error("Product not found");
      return res.json();
    },
  });

  const handleAddToCart = async () => {
    if (!selectedSize) {
      toast({
        title: "Please select a size",
        description: "You must choose a size before adding to cart",
        variant: "destructive",
      });
      return;
    }

    await addToCart(product, selectedSize, quantity);
    setAddedToCart(true);
    toast({
      title: "Added to cart",
      description: `${product.name} (${selectedSize}) x${quantity} added to your cart`,
    });

    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="aspect-[3/4] rounded-lg" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-foreground mb-4">Product Not Found</h2>
        <p className="text-muted-foreground mb-6">
          The product you're looking for doesn't exist or has been removed.
        </p>
        <Link href="/products">
          <Button data-testid="button-back-to-shop">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Shop
          </Button>
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.stock === 0;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link
        href="/products"
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
        data-testid="link-back-to-products"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to products
      </Link>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            data-testid="img-product-detail"
          />
          {isOutOfStock && (
            <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                Out of Stock
              </Badge>
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="secondary">{product.category}</Badge>
            <Badge variant="outline">{product.type}</Badge>
          </div>

          <h1
            className="text-2xl md:text-3xl font-bold text-foreground mb-2"
            data-testid="text-product-name"
          >
            {product.name}
          </h1>

          <p
            className="text-3xl font-bold text-foreground mb-4"
            data-testid="text-product-price"
          >
            {formatPrice(product.price)}
          </p>

          <p
            className="text-muted-foreground mb-6"
            data-testid="text-product-description"
          >
            {product.description}
          </p>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-foreground">Select Size</span>
              {product.stock > 0 && product.stock <= 5 && (
                <Badge variant="destructive" className="text-xs">
                  Only {product.stock} left!
                </Badge>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes?.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? "default" : "outline"}
                  className="min-w-[60px]"
                  onClick={() => setSelectedSize(size)}
                  disabled={isOutOfStock}
                  data-testid={`button-size-${size.toLowerCase()}`}
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <span className="font-medium text-foreground block mb-3">Quantity</span>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1 || isOutOfStock}
                data-testid="button-decrease-quantity"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span
                className="w-12 text-center font-medium text-lg"
                data-testid="text-quantity"
              >
                {quantity}
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                disabled={quantity >= product.stock || isOutOfStock}
                data-testid="button-increase-quantity"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Button
            size="lg"
            className="w-full mb-4"
            onClick={handleAddToCart}
            disabled={isOutOfStock || !selectedSize}
            data-testid="button-add-to-cart"
          >
            {addedToCart ? (
              <>
                <Check className="mr-2 h-5 w-5" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart
              </>
            )}
          </Button>

          <div className="border-t border-border pt-6 mt-auto">
            <h3 className="font-medium text-foreground mb-3">Product Details</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <span className="font-medium text-foreground">Category:</span>{" "}
                {product.category}
              </li>
              <li>
                <span className="font-medium text-foreground">Type:</span>{" "}
                {product.type}
              </li>
              <li>
                <span className="font-medium text-foreground">Available Sizes:</span>{" "}
                {product.sizes?.join(", ")}
              </li>
              <li>
                <span className="font-medium text-foreground">Stock:</span>{" "}
                {product.stock > 0 ? `${product.stock} available` : "Out of stock"}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
