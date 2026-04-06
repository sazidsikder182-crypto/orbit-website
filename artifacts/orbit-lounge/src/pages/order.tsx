import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { useCart } from "@/lib/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useCreateOrder, useProcessPayment, Order } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Rocket, CreditCard, ChevronRight, MapPin, Phone, User, ShoppingBag, Minus, Plus, Trash2, ArrowLeft, CheckCircle2, QrCode } from "lucide-react";

const detailsSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerPhone: z.string().min(10, "Valid phone number required"),
  customerEmail: z.string().email("Valid email required").optional().or(z.literal("")),
  deliveryAddress: z.string().optional(),
  specialInstructions: z.string().optional(),
});

type PaymentMethod = "card" | "bkash" | "nagad" | "rocket" | "bank-transfer" | "cash-on-delivery";

export default function OrderPage() {
  const [, setLocation] = useLocation();
  const { items, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const { toast } = useToast();
  
  const [step, setStep] = useState(1);
  const [orderType, setOrderType] = useState<"delivery" | "pickup" | "dine-in">("delivery");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  
  const createOrder = useCreateOrder();
  const processPayment = useProcessPayment();
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  // Card state
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);

  // UPI state
  const [upiId, setUpiId] = useState("");

  // Promo code state
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; label: string; discount: number; isFreeDelivery: boolean } | null>(null);
  const [promoError, setPromoError] = useState("");

  const PROMO_CODES: Record<string, { label: string; discount: number; isFreeDelivery: boolean; minOrder?: number }> = {
    ORBIT20: { label: "20% Off", discount: 0.20, isFreeDelivery: false },
    FIRST50: { label: "৳50 Off", discount: 50, isFreeDelivery: false, minOrder: 399 },
    SPACE: { label: "Free Delivery", discount: 0, isFreeDelivery: true },
  };

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const promo = PROMO_CODES[code];
    setPromoError("");
    if (!promo) { setPromoError("Invalid promo code. Try ORBIT20, FIRST50, or SPACE."); return; }
    if (promo.minOrder && total < promo.minOrder) { setPromoError(`Minimum order of ৳${promo.minOrder} required.`); return; }
    const discountAmt = promo.discount < 1 ? total * promo.discount : promo.discount;
    setAppliedPromo({ code, label: promo.label, discount: discountAmt, isFreeDelivery: promo.isFreeDelivery });
    toast({ title: "Promo Applied! 🎉", description: `${promo.label} applied to your order.` });
  };

  const removePromo = () => { setAppliedPromo(null); setPromoInput(""); setPromoError(""); };

  const form = useForm<z.infer<typeof detailsSchema>>({
    resolver: zodResolver(detailsSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      deliveryAddress: "",
      specialInstructions: "",
    },
  });

  const deliveryFee = (orderType === "delivery" && !appliedPromo?.isFreeDelivery) ? 50 : 0;
  const promoDiscount = appliedPromo?.discount ?? 0;
  const tax = (total - promoDiscount) * 0.08;
  const finalTotal = Math.max(0, total - promoDiscount) + deliveryFee + tax;

  const handleStep1Next = () => {
    if (items.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items to your cart before ordering.",
        variant: "destructive",
      });
      return;
    }
    setStep(2);
  };

  const handleStep2Next = async (data: z.infer<typeof detailsSchema>) => {
    if (orderType === "delivery" && !data.deliveryAddress) {
      form.setError("deliveryAddress", { message: "Delivery address is required" });
      return;
    }
    
    // Create order first
    try {
      const order = await createOrder.mutateAsync({
        data: {
          ...data,
          orderType,
          items: items.map(i => ({ menuItemId: i.id, quantity: i.quantity }))
        }
      });
      setCreatedOrder(order);
      setStep(3);
    } catch (e) {
      toast({
        title: "Order Failed",
        description: "There was a problem placing your order. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handlePayment = async () => {
    if (!createdOrder) return;
    
    try {
      await processPayment.mutateAsync({
        data: {
          orderId: createdOrder.id,
          paymentMethod,
          amount: finalTotal,
          ...(paymentMethod === "card" ? { cardNumber, cardName, cardExpiry, cardCvv } : {}),
          ...(paymentMethod === "upi" ? { upiId } : {})
        }
      });
      
      clearCart();
      setStep(4); // Success step
    } catch (e) {
      toast({
        title: "Payment Failed",
        description: "There was a problem processing your payment.",
        variant: "destructive",
      });
    }
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i=0, len=match.length; i<len; i+=4) {
      parts.push(match.substring(i, i+4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  if (items.length === 0 && step === 1) {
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

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-12">
      {[1, 2, 3].map((s, i) => (
        <React.Fragment key={s}>
          <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${step >= s ? 'border-primary bg-primary/20 text-primary shadow-[0_0_15px_rgba(0,212,255,0.3)]' : 'border-white/20 text-muted-foreground'} font-bold transition-all duration-300`}>
            {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
          </div>
          {i < 2 && (
            <div className={`w-16 md:w-32 h-1 mx-2 rounded-full transition-all duration-300 ${step > s ? 'bg-primary shadow-[0_0_10px_rgba(0,212,255,0.3)]' : 'bg-white/10'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen pt-24 pb-32 overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl">
        {step < 4 && renderStepIndicator()}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="text-center mb-8">
                <h1 className="text-3xl md:text-5xl font-black uppercase tracking-[0.2em] text-white neon-text mb-4">
                  Mission Overview
                </h1>
                <p className="text-muted-foreground text-lg">Review your selected provisions.</p>
              </div>

              <div className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-primary" /> Mission Type
                </h2>
                <RadioGroup
                  value={orderType}
                  onValueChange={(val: any) => setOrderType(val)}
                  className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                  {["delivery", "pickup", "dine-in"].map((type) => (
                    <Label
                      key={type}
                      className={`flex flex-col items-center justify-between rounded-xl border-2 p-4 cursor-pointer transition-all hover:bg-white/5 ${
                        orderType === type 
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
              </div>

              <div className="bg-card border border-primary/20 rounded-2xl p-6 md:p-8 shadow-[0_0_30px_rgba(0,212,255,0.05)] relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-20 h-20 bg-primary/20 blur-xl rounded-full" />
                <h2 className="text-2xl font-bold text-white uppercase tracking-wider mb-6">Order Manifest</h2>
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <motion.div layout key={item.id} className="flex items-start gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                        <img src={item.imageUrl || "/menu-burger.png"} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="text-white font-medium text-sm leading-tight pr-2">{item.name}</h4>
                          <span className="text-primary font-mono text-sm shrink-0">৳{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2 bg-background rounded-full border border-white/10 px-2 py-1">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-muted-foreground hover:text-white">
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-white text-xs font-mono w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-muted-foreground hover:text-white">
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="text-destructive hover:text-red-400">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <Separator className="bg-white/10 mb-6" />

                {/* Promo Code */}
                <div className="mb-6">
                  {appliedPromo ? (
                    <div className="flex items-center justify-between bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="text-green-400 text-lg">🎉</span>
                        <div>
                          <p className="text-green-400 font-bold text-sm font-mono">{appliedPromo.code}</p>
                          <p className="text-xs text-muted-foreground">{appliedPromo.label} applied</p>
                        </div>
                      </div>
                      <button onClick={removePromo} className="text-muted-foreground hover:text-red-400 text-xs">
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter promo code (e.g. ORBIT20)"
                          value={promoInput}
                          onChange={(e) => { setPromoInput(e.target.value.toUpperCase()); setPromoError(""); }}
                          onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                          className="h-11 bg-background border-white/10 text-white placeholder:text-muted-foreground font-mono uppercase"
                        />
                        <Button
                          onClick={applyPromo}
                          variant="outline"
                          className="h-11 border-primary/40 text-primary hover:bg-primary/10 shrink-0 px-5"
                        >
                          Apply
                        </Button>
                      </div>
                      {promoError && <p className="text-red-400 text-xs pl-1">{promoError}</p>}
                      <p className="text-xs text-muted-foreground pl-1">Try: ORBIT20 · FIRST50 · SPACE</p>
                    </div>
                  )}
                </div>

                <div className="space-y-3 mb-8">
                  <div className="flex justify-between text-muted-foreground text-sm">
                    <span>Subtotal</span>
                    <span className="text-white font-mono">৳{total.toFixed(2)}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-green-400">Promo Discount ({appliedPromo?.code})</span>
                      <span className="text-green-400 font-mono">-৳{promoDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted-foreground text-sm">
                    <span>Tax (8%)</span>
                    <span className="text-white font-mono">৳{tax.toFixed(2)}</span>
                  </div>
                  {orderType === "delivery" && (
                    <div className="flex justify-between text-muted-foreground text-sm">
                      <span>Interstellar Delivery</span>
                      {appliedPromo?.isFreeDelivery ? (
                        <span className="text-green-400 font-mono font-bold">FREE</span>
                      ) : (
                        <span className="text-white font-mono">৳{deliveryFee.toFixed(2)}</span>
                      )}
                    </div>
                  )}
                  <div className="flex justify-between text-white font-bold text-xl pt-4 border-t border-white/10 mt-4">
                    <span>Total</span>
                    <span className="text-primary font-mono drop-shadow-[0_0_5px_rgba(0,212,255,0.5)]">
                      ৳{finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <Button onClick={handleStep1Next} className="w-full h-14 text-lg bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] uppercase tracking-widest group">
                  Continue to Details <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <Button variant="ghost" onClick={() => setStep(1)} className="text-muted-foreground hover:text-white px-2">
                  <ArrowLeft className="w-5 h-5 mr-2" /> Back
                </Button>
                <div>
                  <h1 className="text-3xl md:text-4xl font-black uppercase tracking-[0.2em] text-white neon-text mb-2">
                    Commander Details
                  </h1>
                  <p className="text-muted-foreground text-lg">Who is receiving this payload?</p>
                </div>
              </div>

              <Form {...form}>
                <form id="details-form" onSubmit={form.handleSubmit(handleStep2Next)} className="space-y-8">
                  <div className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-accent" />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="customerName" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Jane Doe" className="bg-background/50 border-white/10 focus-visible:ring-accent" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="customerPhone" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white/80">Comm Link (Phone) *</FormLabel>
                          <FormControl>
                            <Input placeholder="9876543210" className="bg-background/50 border-white/10 focus-visible:ring-accent" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="customerEmail" render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel className="text-white/80">Email (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="jane@starfleet.com" className="bg-background/50 border-white/10 focus-visible:ring-accent" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </div>

                  <AnimatePresence>
                    {orderType === "delivery" && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                        <div className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
                          <div className="absolute top-0 left-0 w-1 h-full bg-secondary" />
                          <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-secondary" /> Delivery Coordinates
                          </h2>
                          <FormField control={form.control} name="deliveryAddress" render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-white/80">Full Address *</FormLabel>
                              <FormControl>
                                <Textarea placeholder="123 Milky Way Blvd, Apt 4B..." className="bg-background/50 border-white/10 focus-visible:ring-secondary min-h-[100px]" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-muted-foreground" />
                    <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-6">Special Instructions</h2>
                    <FormField control={form.control} name="specialInstructions" render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea placeholder="Any allergies or special requests? No zero-gravity sauce please..." className="bg-background/50 border-white/10 min-h-[100px]" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  <Button type="submit" disabled={createOrder.isPending} className="w-full h-14 text-lg bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] uppercase tracking-widest group">
                    {createOrder.isPending ? "Processing..." : "Proceed to Payment"} <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </Form>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-8"
            >
               <div className="flex items-center gap-4 mb-8">
                <Button variant="ghost" disabled={processPayment.isPending} onClick={() => setStep(2)} className="text-muted-foreground hover:text-white px-2">
                  <ArrowLeft className="w-5 h-5 mr-2" /> Back
                </Button>
                <div>
                  <h1 className="text-3xl md:text-4xl font-black uppercase tracking-[0.2em] text-white neon-text mb-2">
                    Secure Payment
                  </h1>
                  <p className="text-muted-foreground text-lg">Finalize the transaction.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/10 overflow-x-auto scrollbar-hide">
                    {["card", "upi", "cash-on-delivery"].map((method) => (
                      <Button
                        key={method}
                        variant={paymentMethod === method ? "default" : "ghost"}
                        className={`flex-1 min-w-[120px] rounded-lg tracking-widest uppercase text-xs md:text-sm ${paymentMethod === method ? 'bg-primary text-primary-foreground shadow-[0_0_15px_rgba(0,212,255,0.2)]' : 'text-muted-foreground hover:text-white'}`}
                        onClick={() => setPaymentMethod(method as PaymentMethod)}
                      >
                        {method === "card" && <CreditCard className="w-4 h-4 mr-2" />}
                        {method === "upi" && <QrCode className="w-4 h-4 mr-2" />}
                        {method === "cash-on-delivery" && <span className="font-bold mr-2">৳</span>}
                        {method.replace(/-/g, " ")}
                      </Button>
                    ))}
                  </div>

                  <div className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-6 md:p-8 min-h-[400px]">
                    <AnimatePresence mode="wait">
                      {paymentMethod === "card" && (
                        <motion.div key="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
                          {/* Custom 3D Card */}
                          <div className="perspective-1000 mx-auto w-full max-w-sm h-52 relative">
                            <div className={`w-full h-full transition-transform duration-700 transform-style-3d relative ${isFlipped ? 'rotate-y-180' : ''}`}>
                              {/* Front */}
                              <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-primary/80 via-secondary to-background border border-white/20 p-6 shadow-2xl flex flex-col justify-between overflow-hidden">
                                <div className="absolute inset-0 bg-[url('/hero-bg.png')] opacity-30 mix-blend-overlay bg-cover" />
                                <div className="flex justify-between items-start relative z-10">
                                  <div className="w-12 h-8 rounded bg-white/20 backdrop-blur" />
                                  <CreditCard className="w-8 h-8 text-white/80" />
                                </div>
                                <div className="relative z-10 text-white font-mono tracking-[0.2em] text-xl mt-4">
                                  {cardNumber || "•••• •••• •••• ••••"}
                                </div>
                                <div className="relative z-10 flex justify-between items-end text-white">
                                  <div>
                                    <div className="text-[10px] uppercase opacity-70 mb-1">Cardholder</div>
                                    <div className="font-medium tracking-widest text-sm uppercase">{cardName || "YOUR NAME"}</div>
                                  </div>
                                  <div>
                                    <div className="text-[10px] uppercase opacity-70 mb-1">Expires</div>
                                    <div className="font-mono tracking-widest text-sm">{cardExpiry || "MM/YY"}</div>
                                  </div>
                                </div>
                              </div>
                              {/* Back */}
                              <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-bl from-secondary via-background to-primary/50 border border-white/20 shadow-2xl rotate-y-180 overflow-hidden">
                                <div className="w-full h-12 bg-black/50 mt-6" />
                                <div className="p-6">
                                  <div className="w-full h-10 bg-white/80 rounded flex items-center justify-end px-4">
                                    <span className="text-black font-mono font-bold tracking-widest">{cardCvv || "•••"}</span>
                                  </div>
                                  <p className="text-white/40 text-[10px] uppercase text-center mt-4 tracking-widest">Authorized Signature Not Required in Space</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                              <Label className="text-white/80">Card Number</Label>
                              <Input 
                                placeholder="0000 0000 0000 0000" 
                                value={cardNumber}
                                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                                onFocus={() => setIsFlipped(false)}
                                maxLength={19}
                                className="bg-background/50 border-white/10 font-mono tracking-widest mt-1" 
                              />
                            </div>
                            <div className="col-span-2">
                              <Label className="text-white/80">Cardholder Name</Label>
                              <Input 
                                placeholder="JANE DOE" 
                                value={cardName}
                                onChange={(e) => setCardName(e.target.value.toUpperCase())}
                                onFocus={() => setIsFlipped(false)}
                                className="bg-background/50 border-white/10 tracking-widest uppercase mt-1" 
                              />
                            </div>
                            <div>
                              <Label className="text-white/80">Expiry</Label>
                              <Input 
                                placeholder="MM/YY" 
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                                onFocus={() => setIsFlipped(false)}
                                maxLength={5}
                                className="bg-background/50 border-white/10 font-mono tracking-widest mt-1" 
                              />
                            </div>
                            <div>
                              <Label className="text-white/80">CVV</Label>
                              <Input 
                                placeholder="123" 
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                                onFocus={() => setIsFlipped(true)}
                                onBlur={() => setIsFlipped(false)}
                                maxLength={4}
                                type="password"
                                className="bg-background/50 border-white/10 font-mono tracking-widest mt-1" 
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === "upi" && (
                        <motion.div key="upi" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center space-y-8 h-full">
                          <div className="w-48 h-48 bg-white p-2 rounded-xl relative overflow-hidden group">
                            <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=orbit@ybl&pn=OrbitLounge&am=${finalTotal}`} alt="UPI QR" className="w-full h-full opacity-90 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 bg-primary/10 animate-pulse pointer-events-none" />
                          </div>
                          
                          <div className="w-full max-w-sm space-y-4">
                            <div>
                              <Label className="text-white/80 text-center block mb-2">Or enter your UPI ID</Label>
                              <Input 
                                placeholder="username@upi" 
                                value={upiId}
                                onChange={(e) => setUpiId(e.target.value)}
                                className="bg-background/50 border-white/10 text-center" 
                              />
                            </div>
                            <div className="flex gap-2 justify-center">
                              <Button variant="outline" className="flex-1 bg-white/5 border-white/10 hover:bg-[#1A73E8]/20 hover:text-[#1A73E8] hover:border-[#1A73E8]">GPay</Button>
                              <Button variant="outline" className="flex-1 bg-white/5 border-white/10 hover:bg-[#5E239D]/20 hover:text-[#5E239D] hover:border-[#5E239D]">PhonePe</Button>
                              <Button variant="outline" className="flex-1 bg-white/5 border-white/10 hover:bg-[#002970]/20 hover:text-[#002970] hover:border-[#002970]">Paytm</Button>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === "cash-on-delivery" && (
                        <motion.div key="cod" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center h-full text-center space-y-6">
                          <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center text-accent mb-4 border border-accent/50">
                            <span className="text-4xl font-bold">৳</span>
                          </div>
                          <h3 className="text-2xl font-bold text-white uppercase tracking-widest">Pay on Arrival</h3>
                          <p className="text-muted-foreground max-w-sm">
                            Keep your credits ready. Our delivery personnel will collect the amount upon successful touchdown.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <div className="bg-card border border-primary/20 rounded-2xl p-6 shadow-[0_0_30px_rgba(0,212,255,0.05)] sticky top-24">
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-4 border-b border-white/10 pb-4">Amount to Pay</h3>
                    <div className="text-4xl font-mono font-bold text-primary mb-6 drop-shadow-[0_0_10px_rgba(0,212,255,0.5)]">
                      ৳{finalTotal.toFixed(2)}
                    </div>
                    <Button 
                      onClick={handlePayment} 
                      disabled={processPayment.isPending || (paymentMethod === "card" && (!cardNumber || !cardExpiry || !cardCvv))}
                      className="w-full h-14 text-lg bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] uppercase tracking-widest"
                    >
                      {processPayment.isPending ? "Processing..." : "Complete Payment"}
                    </Button>
                    <p className="text-xs text-center text-muted-foreground mt-4">
                      Encrypted connection established. Safe transit guaranteed.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-6 relative"
            >
              <div className="absolute inset-0 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
              <motion.div 
                initial={{ scale: 0 }} 
                animate={{ scale: 1 }} 
                transition={{ type: "spring", bounce: 0.5 }}
                className="w-32 h-32 rounded-full bg-primary/20 border-4 border-primary flex items-center justify-center text-primary shadow-[0_0_50px_rgba(0,212,255,0.5)] mb-4"
              >
                <CheckCircle2 className="w-16 h-16" />
              </motion.div>
              <h1 className="text-4xl md:text-6xl font-black uppercase tracking-[0.2em] text-white neon-text">
                Payment Successful
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Your order #{createdOrder?.id} has been transmitted to our kitchen.
              </p>
              <div className="bg-white/5 border border-white/10 rounded-xl p-6 flex flex-col gap-2 w-full max-w-sm">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Amount Paid</span>
                  <span className="text-white font-mono font-bold">৳{finalTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Transaction ID</span>
                  <span className="text-white font-mono">{processPayment.data?.transactionId || "TXN_" + Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                </div>
              </div>
              <Button onClick={() => setLocation(`/track/${createdOrder?.id}`)} className="mt-8 h-14 px-8 text-lg bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] uppercase tracking-widest">
                Track Mission <Rocket className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}} />
    </div>
  );
}
