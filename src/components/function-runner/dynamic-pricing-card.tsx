
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Sparkles, Ticket, DollarSign, Users, CalendarDays } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { runDynamicPricing } from '@/app/actions';

const formSchema = z.object({
  basePrice: z.coerce.number().min(0, "Base price must be a positive number."),
  demand: z.coerce.number().int().min(0, "Demand must be a positive integer."),
  daysUntilEvent: z.coerce.number().int().min(0, "Days must be a positive integer."),
});

type PricingFormValues = z.infer<typeof formSchema>;

export default function DynamicPricingCard() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<PricingFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      basePrice: 100,
      demand: 500,
      daysUntilEvent: 30,
    },
  });

  const onSubmit = async (data: PricingFormValues) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const response = await runDynamicPricing(data);

    if (response.success && response.data) {
      setResult(response.data.finalPrice);
    } else {
      setError(response.error);
    }

    setIsLoading(false);
  };

  return (
    <Card className="w-full shadow-lg">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 bg-primary/10 text-primary p-2 rounded-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">Dynamic Ticket Pricing</CardTitle>
                <CardDescription>Uses GenAI to calculate the optimal price.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="basePrice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><DollarSign size={16}/> Base Price</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 100" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="demand"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><Users size={16}/> Demand</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 500" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="daysUntilEvent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2"><CalendarDays size={16}/> Days Until Event</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 30" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col items-stretch space-y-4">
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Calculating...
                </>
              ) : (
                'Calculate Price'
              )}
            </Button>
            <div className="h-8 flex items-center justify-center text-sm w-full rounded-lg bg-muted/50 p-3 transition-all duration-300">
              {isLoading && <p className="text-muted-foreground animate-pulse">Waiting for AI response...</p>}
              {error && <p className="text-destructive font-medium">{error}</p>}
              {result !== null && (
                 <p className="font-medium text-foreground">
                 Final Price: {' '}
                 <span className="font-mono py-1 px-2 rounded-md bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                   {result.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                 </span>
               </p>
              )}
            </div>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
