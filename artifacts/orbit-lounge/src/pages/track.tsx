import React, { useEffect, useState } from "react";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { useGetOrder, OrderStatus } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft, Package, ChefHat, Rocket, CheckCircle2, Clock, AlertTriangle } from "lucide-react";

export default function TrackOrder() {
  const params = useParams();
  const orderId = Number(params.id);
  
  // Use polling for live updates every 5 seconds
  const { data: order, isLoading, error } = useGetOrder(orderId, {
    query: { refetchInterval: 5000 }
  });

  const getStatusIndex = (status: OrderStatus) => {
    const statuses = ["pending", "confirmed", "preparing", "out-for-delivery", "delivered"];
    return statuses.indexOf(status);
  };

  const steps = [
    { id: "pending", label: "Order Received", icon: Clock, description: "Awaiting confirmation" },
    { id: "confirmed", label: "Confirmed", icon: CheckCircle2, description: "Mission approved" },
    { id: "preparing", label: "Preparing", icon: ChefHat, description: "Gastronomic assembly" },
    { id: "out-for-delivery", label: "In Transit", icon: Rocket, description: "Navigating to coordinates" },
    { id: "delivered", label: "Delivered", icon: Package, description: "Touchdown successful" },
  ];

  if (isLoading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <h2 className="text-2xl font-bold text-white uppercase tracking-widest">Scanning Frequencies</h2>
        <p className="text-muted-foreground mt-2">Locating your order in the cosmos...</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
          <Package className="w-10 h-10 text-destructive" />
        </div>
        <h2 className="text-3xl font-bold text-white uppercase tracking-widest mb-4">Signal Lost</h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          We couldn't locate order #{orderId}. The transmission might have been interrupted by a solar flare.
        </p>
        <Link href="/order">
          <Button variant="outline" className="border-primary/50 text-white hover:bg-primary/10">
            <ArrowLeft className="w-4 h-4 mr-2" /> Return to Base
          </Button>
        </Link>
      </div>
    );
  }

  const currentIndex = getStatusIndex(order.status);
  const isCancelled = order.status === "cancelled";

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <Link href="/menu">
            <Button variant="link" className="text-muted-foreground hover:text-white pl-0 mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Menu
            </Button>
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-black uppercase tracking-[0.2em] text-white neon-text mb-2">
                Mission Status
              </h1>
              <p className="text-muted-foreground text-lg">
                Tracking Order <span className="text-primary font-mono font-bold">#{order.id}</span>
              </p>
            </div>
            {order.orderType && (
              <Badge variant="outline" className="w-max bg-primary/10 text-primary border-primary/30 uppercase tracking-widest px-4 py-1.5 text-sm">
                {order.orderType.replace("-", " ")}
              </Badge>
            )}
          </div>
        </div>

        <div className="bg-card/50 backdrop-blur border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden mb-8">
          {/* Animated Background for active delivery */}
          {order.status === "out-for-delivery" && (
            <div className="absolute inset-0 z-0 overflow-hidden opacity-20 pointer-events-none">
              <motion.div 
                animate={{ 
                  backgroundPosition: ["0% 0%", "100% 100%"] 
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-100%] bg-[url('/hero-bg.png')] bg-cover opacity-50 mix-blend-screen"
              />
              <div className="absolute inset-0 bg-background/80" />
            </div>
          )}
          
          <div className="relative z-10">
            {isCancelled ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-destructive/20 border border-destructive/50 flex items-center justify-center mx-auto mb-6">
                  <AlertTriangle className="w-10 h-10 text-destructive" />
                </div>
                <h2 className="text-2xl font-bold text-destructive uppercase tracking-widest mb-2">Mission Aborted</h2>
                <p className="text-muted-foreground">This order has been cancelled.</p>
              </div>
            ) : (
              <div className="relative">
                {/* Progress Line */}
                <div className="absolute left-[27px] md:left-auto md:top-[27px] md:w-full h-full md:h-1 w-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full md:h-full w-full md:w-0 bg-primary shadow-[0_0_10px_var(--color-primary)] origin-top md:origin-left"
                    initial={{ scaleY: 0, scaleX: 1 }}
                    animate={{ 
                      scaleY: { md: 1, default: currentIndex / (steps.length - 1) },
                      scaleX: { md: currentIndex / (steps.length - 1), default: 1 }
                    }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    style={{
                      transformOrigin: "top left"
                    }}
                  />
                </div>

                <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-4 relative z-10">
                  {steps.map((step, index) => {
                    const isCompleted = index <= currentIndex;
                    const isActive = index === currentIndex;
                    
                    return (
                      <div key={step.id} className="flex md:flex-col items-center gap-6 md:gap-4 flex-1 md:text-center relative">
                        <motion.div 
                          initial={false}
                          animate={{ 
                            scale: isActive ? 1.2 : 1,
                            backgroundColor: isCompleted ? "hsl(var(--primary) / 0.2)" : "rgba(255,255,255,0.05)",
                            borderColor: isActive ? "hsl(var(--primary))" : isCompleted ? "hsl(var(--primary) / 0.5)" : "rgba(255,255,255,0.1)",
                            color: isCompleted ? "hsl(var(--primary))" : "hsl(var(--muted-foreground))"
                          }}
                          className={`w-14 h-14 rounded-full border-2 flex items-center justify-center shrink-0 z-10 bg-background ${isActive ? 'shadow-[0_0_20px_rgba(0,212,255,0.4)]' : ''}`}
                        >
                          <step.icon className={`w-6 h-6 ${isActive ? 'animate-pulse' : ''}`} />
                        </motion.div>
                        
                        <div className="flex-1 md:flex-none pt-2 md:pt-0">
                          <h3 className={`font-bold uppercase tracking-wider text-sm md:text-base mb-1 ${isCompleted ? 'text-white' : 'text-muted-foreground'}`}>
                            {step.label}
                          </h3>
                          <p className={`text-xs md:text-sm ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                            {step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Order Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card border border-white/5 rounded-2xl p-6 md:p-8">
            <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-primary" /> Manifest Details
            </h3>
            
            <div className="space-y-4 mb-6">
              {order.items.map((item, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                  <div>
                    <p className="text-white font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-primary font-mono font-bold">Rs. {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            
            <div className="space-y-2 pt-4 border-t border-white/10">
              <div className="flex justify-between text-muted-foreground text-sm">
                <span>Total Payload</span>
                <span className="text-white font-mono font-bold text-lg">Rs. {order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-card border border-white/5 rounded-2xl p-6 md:p-8">
            <h3 className="text-xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
              <Rocket className="w-5 h-5 text-accent" /> Coordinates
            </h3>
            
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Commander</p>
                <p className="text-white font-medium">{order.customerName}</p>
                <p className="text-white/60 text-sm mt-1">{order.customerPhone}</p>
              </div>
              
              {order.orderType === "delivery" && order.deliveryAddress && (
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Destination</p>
                  <p className="text-white font-medium">{order.deliveryAddress}</p>
                </div>
              )}
              
              {order.estimatedDeliveryTime && (
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">ETA</p>
                  <p className="text-accent font-bold text-xl">{new Date(order.estimatedDeliveryTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
