import Link from 'next/link';

import {
  ArrowRight,
  ShoppingBag,
  Utensils,
} from 'lucide-react';

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="py-24 text-center">
        <h1 className="text-6xl font-bold">
          Food Delivery App
        </h1>

        <p className="text-zinc-400 mt-6 text-lg max-w-2xl mx-auto">
          Order delicious foods quickly and easily
          with our modern food delivery platform.
        </p>

        <div className="flex justify-center gap-4 mt-10">
          <Link
            href="/foods"
            className="px-6 py-3 rounded-lg bg-white text-black font-medium flex items-center gap-2"
          >
            Browse Foods

            <ArrowRight size={18} />
          </Link>

          <Link
            href="/create-order"
            className="px-6 py-3 rounded-lg border border-zinc-700"
          >
            Create Order
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 px-6 pb-20">
        <div className="border border-zinc-800 rounded-2xl p-6">
          <Utensils
            className="mb-4"
            size={32}
          />

          <h2 className="text-xl font-semibold mb-2">
            Delicious Foods
          </h2>

          <p className="text-zinc-400">
            Explore different foods from our menu.
          </p>
        </div>

        <div className="border border-zinc-800 rounded-2xl p-6">
          <ShoppingBag
            className="mb-4"
            size={32}
          />

          <h2 className="text-xl font-semibold mb-2">
            Easy Ordering
          </h2>

          <p className="text-zinc-400">
            Create food orders in a few clicks.
          </p>
        </div>

        <div className="border border-zinc-800 rounded-2xl p-6">
          <ArrowRight
            className="mb-4"
            size={32}
          />

          <h2 className="text-xl font-semibold mb-2">
            Fast Experience
          </h2>

          <p className="text-zinc-400">
            Smooth frontend and backend integration.
          </p>
        </div>
      </section>
    </main>
  );
}