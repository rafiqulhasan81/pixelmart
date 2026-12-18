
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold text-primary">
        Welcome to PixelMart
      </h1>

      <p className="text-lg text-foreground">
        Discover, Create, and Sell Digital Products.
      </p>

      <button className="rounded-lg bg-primary px-6 py-3 text-white hover:bg-accent transition-colors">
        Explore Products
      </button>
    </main>
  );
}
