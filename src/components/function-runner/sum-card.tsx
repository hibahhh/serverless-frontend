
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, Calculator } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { runSum } from '@/app/actions';

const formSchema = z.object({
  num1: z.coerce.number(),
  num2: z.coerce.number(),
});

type SumFormValues = z.infer<typeof formSchema>;

export default function SumCard() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<SumFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      num1: 2,
      num2: 2,
    },
  });

  const onSubmit = async (data: SumFormValues) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    const response = await runSum(data);

    if (response.success && response.data) {
      setResult(response.data.sum);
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
              <div className="flex-shrink-0 bg-accent/10 text-accent-foreground p-2 rounded-lg">
                <Calculator className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">Sum Function</CardTitle>
                <CardDescription>A basic function to add two numbers.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="num1"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number 1</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Enter first number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="num2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number 2</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Enter second number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col items-stretch space-y-4">
            <Button variant="secondary" type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Calculating...
                </>
              ) : (
                'Calculate Sum'
              )}
            </Button>
            <div className="h-8 flex items-center justify-center text-sm w-full rounded-lg bg-muted/50 p-3 transition-all duration-300">
              {isLoading && <p className="text-muted-foreground animate-pulse">Calculating...</p>}
              {error && <p className="text-destructive font-medium">{error}</p>}
              {result !== null && (
                <p className="font-medium text-foreground">
                  Sum: {' '}
                  <span className="font-mono py-1 px-2 rounded-md bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {result}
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
