import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetReviews, useCreateReview, useGetMenuItems } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star, MessageSquare, User, Send, Utensils } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQueryClient } from "@tanstack/react-query";
import { getGetReviewsQueryKey } from "@workspace/api-client-react";

const reviewSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10, "Please share a bit more about your experience"),
  menuItemId: z.number().optional(),
});

export default function Reviews() {
  const { data: reviews, isLoading } = useGetReviews();
  const { data: menuItems } = useGetMenuItems();
  const createReview = useCreateReview();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  const form = useForm<z.infer<typeof reviewSchema>>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      customerName: "",
      rating: 5,
      comment: "",
    },
  });

  const onSubmit = (data: z.infer<typeof reviewSchema>) => {
    createReview.mutate({
      data: data
    }, {
      onSuccess: () => {
        form.reset({ customerName: "", rating: 5, comment: "" });
        toast({
          title: "Transmission Received",
          description: "Thank you for sharing your experience across the galaxy.",
        });
        queryClient.invalidateQueries({ queryKey: getGetReviewsQueryKey() });
      },
      onError: () => {
        toast({
          title: "Transmission Failed",
          description: "Could not send your review. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  const rating = form.watch("rating");

  return (
    <div className="min-h-screen pt-24 pb-32 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-[0.2em] text-white neon-text mb-4">
            Cosmic Logs
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Read transmissions from fellow travelers and share your own experience at Orbit Lounge.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Submit Review Form */}
          <div className="lg:col-span-5">
            <div className="bg-card/40 backdrop-blur-lg border border-white/10 rounded-3xl p-6 md:p-8 sticky top-24 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full" />
              
              <h2 className="text-2xl font-bold text-white uppercase tracking-wider mb-6 flex items-center gap-2 relative z-10">
                <MessageSquare className="w-5 h-5 text-primary" /> Transmit Log
              </h2>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Commander Name *</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input placeholder="Jane Doe" className="pl-10 bg-background/50 border-white/10" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="rating"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Star Rating *</FormLabel>
                        <FormControl>
                          <div className="flex gap-2 p-2 bg-background/50 rounded-xl border border-white/10 justify-center">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => field.onChange(star)}
                                onMouseEnter={() => setHoveredStar(star)}
                                onMouseLeave={() => setHoveredStar(null)}
                                className="p-1 transition-transform hover:scale-110 focus:outline-none"
                              >
                                <Star 
                                  className={`w-8 h-8 transition-colors ${
                                    (hoveredStar !== null ? star <= hoveredStar : star <= field.value)
                                      ? "text-accent fill-accent shadow-[0_0_10px_var(--color-accent)] rounded-full" 
                                      : "text-muted-foreground"
                                  }`} 
                                />
                              </button>
                            ))}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="menuItemId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Dish (Optional)</FormLabel>
                        <Select 
                          onValueChange={(val) => field.onChange(parseInt(val))} 
                          value={field.value?.toString() || ""}
                        >
                          <FormControl>
                            <SelectTrigger className="bg-background/50 border-white/10">
                              <div className="flex items-center gap-2">
                                <Utensils className="w-4 h-4 opacity-50" />
                                <SelectValue placeholder="What did you order?" />
                              </div>
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-card border-white/10 text-white max-h-[300px]">
                            {menuItems?.map((item) => (
                              <SelectItem key={item.id} value={item.id.toString()}>
                                {item.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="comment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Transmission Log *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your cosmic journey..." 
                            className="bg-background/50 border-white/10 min-h-[120px] resize-none" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    disabled={createReview.isPending}
                    className="w-full h-12 text-md bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] uppercase tracking-widest group"
                  >
                    {createReview.isPending ? "Transmitting..." : "Send Transmission"}
                    {!createReview.isPending && <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                  </Button>
                </form>
              </Form>
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-7">
            {isLoading ? (
              <div className="space-y-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-card rounded-2xl h-48 animate-pulse border border-white/5" />
                ))}
              </div>
            ) : reviews?.length === 0 ? (
              <div className="text-center py-20 border border-white/10 rounded-2xl bg-card/50 h-full flex flex-col items-center justify-center">
                <Star className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-2xl font-bold text-white mb-2 tracking-wider">No Transmissions Yet</h3>
                <p className="text-muted-foreground">Be the first to leave a log in our database.</p>
              </div>
            ) : (
              <div className="space-y-6">
                <AnimatePresence>
                  {reviews?.map((review, i) => (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={review.id}
                      className="bg-card/50 backdrop-blur border border-white/5 p-6 md:p-8 rounded-2xl relative group hover:border-primary/30 transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-lg uppercase border border-primary/30 shadow-[0_0_10px_rgba(0,212,255,0.1)]">
                            {review.customerName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-white text-lg">{review.customerName}</p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(review.createdAt).toLocaleDateString(undefined, { 
                                year: 'numeric', month: 'long', day: 'numeric' 
                              })}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex gap-1 bg-background/50 rounded-full px-3 py-1.5 h-max border border-white/10 items-center">
                          {[...Array(5)].map((_, idx) => (
                            <Star 
                              key={idx} 
                              className={`w-3.5 h-3.5 ${idx < review.rating ? 'text-accent fill-accent' : 'text-muted-foreground'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      
                      <p className="text-white/80 leading-relaxed text-lg mb-4">"{review.comment}"</p>
                      
                      {review.menuItemName && (
                        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-3 py-1">
                          <Utensils className="w-3 h-3 text-primary" />
                          <span className="text-xs text-primary font-mono">{review.menuItemName}</span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
