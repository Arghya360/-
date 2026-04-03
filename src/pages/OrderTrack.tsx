import { useState } from "react";
import { Package, Truck, CheckCircle, Clock, AlertCircle, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { orderService } from "@/services/orderService";
import { useAuth } from "@/hooks/useAuth";
import { Order } from "@/models/Order";
import { toast } from "sonner";
import { format } from "date-fns";

const statusConfig = {
  pending: {
    label: "Pending",
    color: "bg-yellow-100 text-yellow-800",
    icon: Clock,
    step: 0,
  },
  processing: {
    label: "Processing",
    color: "bg-blue-100 text-blue-800",
    icon: Package,
    step: 1,
  },
  shipped: {
    label: "Shipped",
    color: "bg-purple-100 text-purple-800",
    icon: Truck,
    step: 2,
  },
  delivered: {
    label: "Delivered",
    color: "bg-green-100 text-green-800",
    icon: CheckCircle,
    step: 3,
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-red-100 text-red-800",
    icon: AlertCircle,
    step: -1,
  },
};

export default function OrderTrack() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // If user is logged in, fetch their orders
      if (user) {
        const result = await orderService.getMine();
        setOrders(result);
        if (result.length === 0) {
          setError("No orders found");
        }
      } else {
        // For demo: mock search - in real app, you'd have a public endpoint
        setError("Please log in to view your order history");
      }
    } catch (err: any) {
      setError(err.message || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { label: "Pending", completed: true },
    { label: "Processing", completed: selectedOrder?.status !== "pending" },
    { label: "Shipped", completed: ["shipped", "delivered"].includes(selectedOrder?.status || "") },
    { label: "Delivered", completed: selectedOrder?.status === "delivered" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Track Your Order
          </h1>
          <p className="text-lg text-gray-700">
            Stay updated on your honey delivery status
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 flex-1">
        <div className="max-w-4xl mx-auto">
          {!selectedOrder ? (
            <>
              {/* Search Section */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Find Your Order</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSearch} className="space-y-4">
                    <div className="relative">
                      <Input
                        type="text"
                        placeholder={user ? "Your orders will be loaded..." : "Log in to view orders"}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        disabled={!user || loading}
                        className="pr-12"
                      />
                      <Button
                        type="submit"
                        size="sm"
                        disabled={!user || loading}
                        className="absolute right-1 top-1/2 -translate-y-1/2"
                      >
                        <Search size={18} />
                      </Button>
                    </div>

                    {!user && (
                      <p className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
                        ℹ️ Please log in to view your orders
                      </p>
                    )}
                  </form>
                </CardContent>
              </Card>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              {/* Orders List */}
              {orders.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900">Your Orders</h2>
                  {orders.map((order) => (
                    <Card key={order.id} className="hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                              Order #{order.id.slice(0, 8).toUpperCase()}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {format(new Date(order.created_at), "MMM dd, yyyy hh:mm a")}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary">৳{order.total}</p>
                            <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-2 ${statusConfig[order.status]?.color || ""}`}>
                              {statusConfig[order.status]?.label || order.status}
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 mb-4 text-sm">
                          <div>
                            <p className="text-gray-500">Items</p>
                            <p className="font-semibold">{order.items.length}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Payment</p>
                            <p className="font-semibold capitalize">{order.payment_status}</p>
                          </div>
                          {order.tracking_number && (
                            <div>
                              <p className="text-gray-500">Tracking</p>
                              <p className="font-semibold">{order.tracking_number}</p>
                            </div>
                          )}
                          <div className="text-right">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedOrder(order)}
                            >
                              View Details
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Initial State */}
              {orders.length === 0 && !error && (
                <div className="text-center py-12">
                  <Package size={64} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No Orders Yet
                  </h3>
                  <p className="text-gray-500 mb-6">
                    {user
                      ? "You haven't placed any orders yet."
                      : "Log in to view your order history"}
                  </p>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Order Details */}
              <Button
                variant="outline"
                onClick={() => setSelectedOrder(null)}
                className="mb-6"
              >
                ← Back to Orders
              </Button>

              <div className="space-y-6">
                {/* Order Header */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Order #{selectedOrder.id.slice(0, 8).toUpperCase()}</CardTitle>
                        <p className="text-sm text-gray-500 mt-1">
                          Placed on {format(new Date(selectedOrder.created_at), "MMMM dd, yyyy")}
                        </p>
                      </div>
                      <div className={`px-4 py-2 rounded-full font-semibold ${statusConfig[selectedOrder.status]?.color || ""}`}>
                        {statusConfig[selectedOrder.status]?.label}
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                {/* Status Timeline */}
                <Card>
                  <CardHeader>
                    <CardTitle>Order Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {steps.map((step, index) => (
                        <div key={step.label} className="flex items-start gap-4">
                          <div className="flex flex-col items-center">
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                                step.completed
                                  ? "bg-primary text-white"
                                  : "bg-gray-200 text-gray-600"
                              }`}
                            >
                              ✓
                            </div>
                            {index < steps.length - 1 && (
                              <div
                                className={`w-1 h-12 transition-colors ${
                                  step.completed ? "bg-primary" : "bg-gray-200"
                                }`}
                              />
                            )}
                          </div>
                          <div className="pt-2">
                            <p className={`font-semibold ${step.completed ? "text-primary" : "text-gray-500"}`}>
                              {step.label}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                              {step.label === "Delivered"
                                ? "Your order has been delivered"
                                : step.label === "Shipped"
                                ? "Your order is on the way"
                                : step.label === "Processing"
                                ? "We're preparing your order"
                                : "Your order is pending"}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Tracking Information */}
                {selectedOrder.tracking_number && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Tracking Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <p className="text-sm text-gray-500">Tracking Number</p>
                          <p className="font-mono text-lg font-bold text-primary">
                            {selectedOrder.tracking_number}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Order Items */}
                <Card>
                  <CardHeader>
                    <CardTitle>Order Items</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {selectedOrder.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between pb-4 border-b last:border-b-0"
                        >
                          <div>
                            <p className="font-semibold text-gray-900">
                              {item.product_name}
                            </p>
                            <p className="text-sm text-gray-500">
                              Qty: {item.quantity}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900">
                              ৳{item.price * item.quantity}
                            </p>
                            <p className="text-sm text-gray-500">
                              ৳{item.price} each
                            </p>
                          </div>
                        </div>
                      ))}
                      <div className="pt-4 border-t-2 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Subtotal</span>
                          <span className="font-semibold">
                            ৳{selectedOrder.total * 0.9}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Delivery Fee</span>
                          <span className="font-semibold">৳{Math.round(selectedOrder.total * 0.1)}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold pt-2 border-t">
                          <span>Total</span>
                          <span className="text-primary">৳{selectedOrder.total}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Shipping Address */}
                {selectedOrder.shipping_address && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Shipping Address</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-gray-700">
                        <p className="font-semibold">{selectedOrder.shipping_address.name}</p>
                        <p>{selectedOrder.shipping_address.address}</p>
                        <p>
                          {selectedOrder.shipping_address.city}
                          {selectedOrder.shipping_address.postal_code &&
                            `, ${selectedOrder.shipping_address.postal_code}`}
                        </p>
                        <p className="text-sm">
                          Phone: {selectedOrder.shipping_address.phone}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Payment Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment Method</span>
                        <span className="font-semibold capitalize">
                          {selectedOrder.payment_method || "Not specified"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment Status</span>
                        <span className={`font-semibold capitalize ${
                          selectedOrder.payment_status === "completed"
                            ? "text-green-600"
                            : selectedOrder.payment_status === "failed"
                            ? "text-red-600"
                            : "text-yellow-600"
                        }`}>
                          {selectedOrder.payment_status}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
