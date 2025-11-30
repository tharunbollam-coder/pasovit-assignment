import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight, Truck, Shield, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "@/components/ProductCard";

const HERO_IMAGE = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80";

const CATEGORY_IMAGES = {
  Men: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=600&q=80",
  Women: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
  Kids: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80",
};

const FEATURES = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over Rs.1000",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description: "100% secure checkout",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "30 day return policy",
  },
];

export default function Home() {
  const { data: products, isLoading } = useQuery({
    queryKey: ["/api/products?limit=8"],
  });

  return (
    <div className="min-h-screen">
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              New Season
              <br />
              <span className="text-primary-foreground/90">New Style</span>
            </h1>
            <p className="text-lg text-white/80 mb-8">
              Discover our latest collection of premium clothing. Elevate your
              wardrobe with timeless pieces designed for comfort and style.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products">
                <Button size="lg" className="gap-2" data-testid="button-shop-now">
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/products?category=Men">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
                  data-testid="button-shop-men"
                >
                  Shop Men
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="flex items-center gap-4 p-4"
                data-testid={`feature-${feature.title.toLowerCase().replace(" ", "-")}`}
              >
                <div className="p-3 rounded-full bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                Shop by Category
              </h2>
              <p className="text-muted-foreground mt-1">
                Find the perfect style for everyone
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(CATEGORY_IMAGES).map(([category, image]) => (
              <Link
                key={category}
                href={`/products?category=${category}`}
                data-testid={`link-category-${category.toLowerCase()}`}
              >
                <Card className="group overflow-hidden hover-elevate cursor-pointer">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={image}
                      alt={category}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-2xl font-bold text-white">{category}</h3>
                      <p className="text-white/80 text-sm mt-1 flex items-center gap-1">
                        Shop now <ArrowRight className="h-4 w-4" />
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                New Arrivals
              </h2>
              <p className="text-muted-foreground mt-1">
                Check out our latest products
              </p>
            </div>
            <Link href="/products">
              <Button variant="ghost" className="gap-1" data-testid="button-view-all">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="aspect-[3/4]" />
                  <CardContent className="p-4">
                    <Skeleton className="h-4 w-3/4 mb-2" />
                    <Skeleton className="h-6 w-1/2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products?.products?.slice(0, 8).map((product) => (
                <ProductCard key={product.id || product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Join Our Newsletter
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
            Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md bg-white/10 backdrop-blur-sm border border-white/20 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-white/50"
              data-testid="input-newsletter-email"
            />
            <Button
              type="submit"
              variant="secondary"
              className="px-8"
              data-testid="button-newsletter-subscribe"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </section>

      <footer className="py-12 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">StyleVault</h3>
              <p className="text-sm text-muted-foreground">
                Premium clothing for the modern individual. Quality meets style.
              </p>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/products?category=Men" className="hover:text-foreground transition-colors">Men</Link></li>
                <li><Link href="/products?category=Women" className="hover:text-foreground transition-colors">Women</Link></li>
                <li><Link href="/products?category=Kids" className="hover:text-foreground transition-colors">Kids</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><span className="hover:text-foreground transition-colors cursor-pointer">Contact Us</span></li>
                <li><span className="hover:text-foreground transition-colors cursor-pointer">FAQs</span></li>
                <li><span className="hover:text-foreground transition-colors cursor-pointer">Shipping</span></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><span className="hover:text-foreground transition-colors cursor-pointer">Privacy Policy</span></li>
                <li><span className="hover:text-foreground transition-colors cursor-pointer">Terms of Service</span></li>
                <li><span className="hover:text-foreground transition-colors cursor-pointer">Returns</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2024 StyleVault. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
