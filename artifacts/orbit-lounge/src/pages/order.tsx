import React, { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateOrder } from "@workspace/api-client-react";
import { useCart } from "@/lib/CartContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Rocket, CreditCard, ChevronRight, MapPin, Phone, User, ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const orderSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerPhone: z.string().min(10, "Valid phone number required"),
  customerEmail: z.string().email("Valid email required").optional().or(z.literal("")),
  orderType: z.enum(["delivery", "pickup", "dine-in"]),
  deliveryAddress: z.string().optional(),
  specialInstructions: z.string().optional(),
});

export default function Order() {
  const [, setLocation] = useLocation();
  const { items, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const { toast } = useToast();
  const createOrder = useCreateOrder();

  const form = useForm<z.infer<typeof orderSchema>>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      orderType: "delivery",
      deliveryAddress: "",
      specialInstructions: "",
    },
  });

  const orderType = form.watch("orderType");

  const onSubmit = (data: z.infer<typeof orderSchema>) => {
    if (items.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items to your cart before ordering.",
        variant: "destructive",
      });
      return;
    }

    if (data.orderType === "delivery" && !data.deliveryAddress) {
      form.setError("deliveryAddress", { message: "Delivery address is required" });
      return;
    }

    createOrder.mutate({
      data: {
        ...data,
        items: items.map(i => ({ menuItemId: i.id, quantity: i.quantity }))
      }
    }, {
      onSuccess: (order) => {
        clearCart();
        toast({
          title: "Order Placed Successfully!",
          description: `Your order #${order.id} is being processed.`,
        });
        setLocation(`/track/${order.id}`);
      },
      onError: () => {
        toast({
          title: "Order Failed",
          description: "There was a problem placing your order. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  const deliveryFee = orderType === "delivery" ? 5.00 : 0;
  const finalTotal = total + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center pt-24 pb-32">
        <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center mb-8 text-primary shadow-[0_0_30px_rgba(0,212,255,0.2)]">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <h1 className="text-3xl font-bold text-white uppercase tracking-widest mb-4">Your Orbit is Empty</h1>
        <p className="text-muted-foreground mb-8 text-center max-w-md">
          Looks like you haven't added any cosmic delights to your order yet. Let's fix that!
        </p>
        <Button onClick={() => setLocation("/menu")} className="bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] px-8 h-12 tracking-widest uppercase">
          Explore Menu
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-12">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-[0.2em] text-white neon-text mb-4">
            Secure Checkout
          </h1>
          <p className="text-muted-foreground text-lg">
            Finalize your coordinates for transmission.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Order Form */}
          <div className="lg:col-span-7 space-y-8">
            <Form {...form}>
              <form id="order-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                  <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                    <Rocket className="w-5 h-5 text-primary" /> Mission Type
                  </h2>
                  
                  <FormField
                    control={form.control}
                    name="orderType"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-1 md:grid-cols-3 gap-4"
                          >
                            {["delivery", "pickup", "dine-in"].map((type) => (
                              <Label
                                key={type}
                                className={`flex flex-col items-center justify-between rounded-xl border-2 p-4 cursor-pointer transition-all hover:bg-white/5 ${
                                  field.value === type 
                                    ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(0,212,255,0.2)]" 
                                    : "border-white/10"
                                }`}
                              >
                                <RadioGroupItem value={type} className="sr-only" />
                                <span className="font-bold uppercase tracking-wider text-white mb-1">
                                  {type.replace("-", " ")}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {type === "delivery" ? "~45 mins" : type === "pickup" ? "~20 mins" : "Book a table"}
                                </span>
                              </Label>
                            ))}
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
                  <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                    <User className="w-5 h-5 text-accent" /> Commander Details
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="customerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Jane Doe" className="bg-background/50 border-white/10 focus-visible:ring-accent" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="customerPhone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Comm Link (Phone) *</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 (555) 000-0000" className="bg-background/50 border-white/10 focus-visible:ring-accent" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="customerEmail"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel className="text-white/80">Email (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="jane@starfleet.com" className="bg-background/50 border-white/10 focus-visible:ring-accent" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <AnimatePresence>
                  {orderType === "delivery" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-secondary" />
                        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-secondary" /> Delivery Coordinates
                        </h2>
                        
                        <FormField
                          control={form.control}
                          name="deliveryAddress"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/80">Full Address *</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="123 Milky Way Blvd, Apt 4B..." 
                                  className="bg-background/50 border-white/10 focus-visible:ring-secondary min-h-[100px]" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-muted-foreground" />
                  <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-6">
                    Special Instructions
                  </h2>
                  <FormField
                    control={form.control}
                    name="specialInstructions"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea 
                            placeholder="Any allergies or special requests? No zero-gravity sauce please..." 
                            className="bg-background/50 border-white/10 min-h-[100px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </form>
            </Form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-card border border-primary/20 rounded-2xl p-6 md:p-8 sticky top-24 shadow-[0_0_30px_rgba(0,212,255,0.05)] relative overflow-hidden">
              {/* Decorative corner */}
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-primary/20 blur-xl rounded-full" />
              
              <h2 className="text-2xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                Order Manifest
              </h2>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence>
                  {items.map((item) => (
                    <motion.div 
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex items-start gap-4 p-3 rounded-xl bg-white/5 border border-white/5"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                        <img src={item.imageUrl || "/menu-burger.png"} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="text-white font-medium text-sm leading-tight pr-2">{item.name}</h4>
                          <span className="text-primary font-mono text-sm shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 bg-background rounded-full border border-white/10 px-2 py-1">
                            <button 
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="text-muted-foreground hover:text-white transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-white text-xs font-mono w-4 text-center">{item.quantity}</span>
                            <button 
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="text-muted-foreground hover:text-white transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button 
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="text-destructive hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              
              <Separator className="bg-white/10 mb-6" />
              
              <div className="space-y-3 mb-8">
                <div className="flex justify-between text-muted-foreground text-sm">
                  <span>Subtotal</span>
                  <span className="text-white font-mono">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground text-sm">
                  <span>Tax (Estimated)</span>
                  <span className="text-white font-mono">${(total * 0.08).toFixed(2)}</span>
                </div>
                {orderType === "delivery" && (
                  <div className="flex justify-between text-muted-foreground text-sm">
                    <span>Interstellar Delivery</span>
                    <span className="text-white font-mono">${deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-white font-bold text-xl pt-4 border-t border-white/10 mt-4">
                  <span>Total</span>
                  <span className="text-primary font-mono drop-shadow-[0_0_5px_rgba(0,212,255,0.5)]">
                    ${(finalTotal + total * 0.08).toFixed(2)}
                  </span>
                </div>
              </div>
              
              <Button 
                type="submit" 
                form="order-form"
                disabled={createOrder.isPending}
                className="w-full h-14 text-lg bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] uppercase tracking-widest group"
              >
                {createOrder.isPending ? "Transmitting..." : "Initiate Launch"} 
                {!createOrder.isPending && <Rocket className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-4 flex items-center justify-center gap-1">
                <CreditCard className="w-3 h-3" /> Secure Payment handled on delivery
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
