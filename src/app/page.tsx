import DynamicPricingCard from '@/components/function-runner/dynamic-pricing-card';
import SumCard from '@/components/function-runner/sum-card';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 lg:p-24 bg-background">
      <div className="w-full max-w-md space-y-8">
        <header className="text-center">
          <h1 className="text-4xl font-bold font-headline text-foreground">Function Runner</h1>
          <p className="mt-2 text-muted-foreground">
            Execute serverless functions with a simple UI.
          </p>
        </header>
        <DynamicPricingCard />
        <SumCard />
      </div>
    </main>
  );
}
