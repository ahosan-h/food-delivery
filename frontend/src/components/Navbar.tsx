import Link from 'next/link';

import {
  House,
  Plus,
  ShoppingBag,
  Utensils,
} from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="border-b">
      <div className="w-full mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold"
        >
          Food Delivery
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-70"
          >
            <House size={18} />

            <span>Home</span>
          </Link>

          <Link
            href="/foods"
            className="flex items-center gap-2 hover:opacity-70"
          >
            <Utensils size={18} />

            <span>Foods</span>
          </Link>

          <Link
            href="/add-food"
            className="flex items-center gap-2 hover:opacity-70"
          >
            <Plus size={18} />

            <span>Add Food</span>
          </Link>

          <Link
            href="/orders"
            className="flex items-center gap-2 hover:opacity-70"
          >
            <ShoppingBag size={18} />

            <span>Orders</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}