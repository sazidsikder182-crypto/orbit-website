import React, { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCreateReservation } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar as CalendarIcon, Clock, Users, User, Phone, Mail, MessageSquare, Rocket } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const reservationSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerPhone: z.string().min(10, "Valid phone number required"),
  customerEmail: z.string().email("Valid email required").optional().or(z.literal("")),
  date: z.date({
    required_error: "A date is required.",
  }),
  time: z.string().min(1, "Time is required"),
  guests: z.number().min(1).max(20),
  specialRequests: z.string().optional(),
});

export default function Reserve() {
  const { toast } = useToast();
  const createReservation = useCreateReservation();
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof reservationSchema>>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      guests: 2,
      time: "19:00",
      specialRequests: "",
    },
  });

  const onSubmit = (data: z.infer<typeof reservationSchema>) => {
    createReservation.mutate({
      data: {
        ...data,
        date: format(data.date, "yyyy-MM-dd"),
      }
    }, {
      onSuccess: () => {
        setIsSuccess(true);
        form.reset();
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
      onError: () => {
        toast({
          title: "Reservation Failed",
          description: "Could not secure your coordinates. Please try again.",
          variant: "destructive",
        });
      }
    });
  };

  const timeSlots = [
    "16:00", "16:30", "17:00", "17:30", "18:00", "18:30", 
    "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"
  ];

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-24 pb-32 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover opacity-20 mix-blend-screen pointer-events-none" />
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-card/80 backdrop-blur-xl border border-primary/30 p-12 rounded-3xl text-center max-w-lg mx-4 relative z-10 shadow-[0_0_50px_rgba(0,212,255,0.1)]"
        >
          <div className="w-24 h-24 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_var(--color-primary)]">
            <Rocket className="w-12 h-12 text-primary" />
          </div>
          
          <h2 className="text-3xl font-black uppercase tracking-widest text-white mb-4 neon-text">
            Coordinates Secured
          </h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Your table at Orbit Lounge has been reserved. Prepare for an unforgettable culinary journey across the cosmos.
          </p>
          
          <Button 
            onClick={() => setIsSuccess(false)}
            variant="outline"
            className="border-primary/50 text-white hover:bg-primary/10 tracking-widest uppercase"
          >
            Book Another Table
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/5 to-background z-[-1] pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-[0.2em] text-white neon-text mb-4">
            Reserve Your Orbit
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Secure your coordinates for an extraordinary culinary journey. Walk-ins are subject to galactic availability.
          </p>
        </div>

        <div className="bg-card/40 backdrop-blur-lg border border-white/10 rounded-3xl p-6 md:p-12 relative overflow-hidden shadow-2xl">
          {/* Decorative accents */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent/20 blur-[50px] rounded-full" />
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 relative z-10">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Personal Details */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-white/10 pb-4">
                    <User className="w-5 h-5 text-primary" /> Commander Info
                  </h3>
                  
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Full Name *</FormLabel>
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
                    name="customerPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Comm Link (Phone) *</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input placeholder="+1 (555) 000-0000" className="pl-10 bg-background/50 border-white/10" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="customerEmail"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Email (Optional)</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input placeholder="jane@starfleet.com" className="pl-10 bg-background/50 border-white/10" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Booking Details */}
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-white/10 pb-4">
                    <CalendarIcon className="w-5 h-5 text-accent" /> Mission Logistics
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col mt-2">
                          <FormLabel className="text-white/80">Date *</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "pl-3 text-left font-normal bg-background/50 border-white/10",
                                    !field.value && "text-muted-foreground"
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                  date < new Date(new Date().setHours(0, 0, 0, 0))
                                }
                                initialFocus
                                className="bg-card text-white border-white/10"
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem className="mt-2">
                          <FormLabel className="text-white/80">Time *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-background/50 border-white/10">
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 opacity-50" />
                                  <SelectValue placeholder="Select time" />
                                </div>
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-card border-white/10 text-white">
                              {timeSlots.map((time) => (
                                <SelectItem key={time} value={time}>{time}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="guests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Crew Size *</FormLabel>
                        <Select 
                          onValueChange={(val) => field.onChange(parseInt(val))} 
                          defaultValue={field.value.toString()}
                        >
                          <FormControl>
                            <SelectTrigger className="bg-background/50 border-white/10">
                              <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 opacity-50" />
                                <SelectValue placeholder="Number of guests" />
                              </div>
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="bg-card border-white/10 text-white">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                              <SelectItem key={num} value={num.toString()}>
                                {num} {num === 1 ? 'Guest' : 'Guests'}
                              </SelectItem>
                            ))}
                            <SelectItem value="11">Larger Party (Contact Us)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="specialRequests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Special Requests</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                            <Textarea 
                              placeholder="Window seat by the nebula? Celebrating a birthday?" 
                              className="pl-10 bg-background/50 border-white/10 min-h-[100px] resize-none" 
                              {...field} 
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              
              <div className="pt-8 border-t border-white/10 flex justify-end">
                <Button 
                  type="submit" 
                  disabled={createReservation.isPending}
                  className="w-full md:w-auto px-12 h-14 text-lg bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_var(--color-primary)] uppercase tracking-widest group"
                >
                  {createReservation.isPending ? "Transmitting..." : "Confirm Coordinates"}
                  {!createReservation.isPending && <Rocket className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
