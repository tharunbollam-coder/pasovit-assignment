import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { CheckCircle, Package, Mail, ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatPrice, formatDate } from "@/lib/utils";

export default function OrderSuccess() {
  const { id } = useParams();

  const { data: order, isLoading, error } = useQuery({
    queryKey: ["/api/orders", id],
    queryFn: async () => {
      const res = await fetch(`/api/orders/${id}`, { credentials: "include" });
      if (!res.ok) throw new Error("Order not found");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <Skeleton className="h-16 w-16 rounded-full mx-auto mb-4" />
          <Skeleton className="h-8 w-64 mx-auto mb-2" />
          <Skeleton className="h-4 w-48 mx-auto" />
        </div>
        <Card>
          <CardContent className="p-6">
            <Skeleton className="h-6 w-full mb-4" />
            <Skeleton className="h-4 w-3/4 mb-2" />
            <Skeleton className="h-4 w-1/2" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-foreground mb-4">Order Not Found</h2>
        <p className="text-muted-foreground mb-6">
          We couldn't find the order you're looking for.
        </p>
        <Link href="/products">
          <Button data-testid="button-continue-shopping">
            Continue Shopping
          </Button>
        </Link>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100";
      case "shipped":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100";
      case "delivered":
        return "bg-primary/10 text-primary";
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100";
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900 mb-4">
          <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Order Confirmed!
        </h1>
        <p className="text-muted-foreground">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
      </div>

      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Order Details
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Order ID: <span className="font-mono" data-testid="text-order-id">{order.id || order._id}</span>
            </p>
          </div>
          <Badge className={getStatusColor(order.status)}>
            {order.status?.charAt(0).toUpperCase() + order.status?.slice(1) || "Pending"}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
            <Mail className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm">
              A confirmation email has been sent to{" "}
              <span className="font-medium" data-testid="text-order-email">
                {order.shippingAddress?.email}
              </span>
            </span>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-3">Order Summary</h3>
            <div className="space-y-3">
              {order.items?.map((item, index) => (
                <div
                  key={`${item.productId}-${item.size}-${index}`}
                  className="flex gap-3"
                  data-testid={`order-item-${index}`}
                >
                  <div className="w-16 h-20 flex-shrink-0 overflow-hidden rounded bg-muted">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Size: {item.size} | Qty: {item.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-foreground mb-2">Shipping Address</h3>
              <div className="text-sm text-muted-foreground">
                <p>{order.shippingAddress?.fullName}</p>
                <p>{order.shippingAddress?.address}</p>
                <p>
                  {order.shippingAddress?.city}, {order.shippingAddress?.state}{" "}
                  {order.shippingAddress?.pincode}
                </p>
                <p>Phone: {order.shippingAddress?.phone}</p>
              </div>
            </div>
            <div>
              <h3 className="font-medium text-foreground mb-2">Order Info</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>
                  Order Date:{" "}
                  <span className="text-foreground" data-testid="text-order-date">
                    {formatDate(order.orderDate || order.createdAt)}
                  </span>
                </p>
                <p>
                  Payment: <span className="text-foreground">Paid</span>
                </p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>
                {formatPrice(
                  order.items?.reduce(
                    (sum, item) => sum + item.price * item.quantity,
                    0
                  ) || 0
                )}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>
                {order.totalPrice >= 1000 ? "FREE" : formatPrice(99)}
              </span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span data-testid="text-order-total">
                {formatPrice(order.totalPrice)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/products">
          <Button variant="outline" className="w-full sm:w-auto gap-2" data-testid="button-continue-shopping">
            <ArrowLeft className="h-4 w-4" />
            Continue Shopping
          </Button>
        </Link>
        <Link href="/">
          <Button className="w-full sm:w-auto gap-2" data-testid="button-go-home">
            <Home className="h-4 w-4" />
            Go to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
