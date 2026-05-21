import api from "@/lib/api";
import { Food } from "@/types/food";
import Link from "next/link";

async function getFood(id: string): Promise<Food> {
  const res = await api.get(`/foods/${id}`);
  return res.data;
}

export default async function FoodDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const food = await getFood(id);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-100 via-white to-red-100 p-6">
      
      <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-2xl">
        
        {/* Back Button */}
        <Link
          href="/foods"
          className="mb-8 inline-block text-sm font-medium text-orange-500 transition hover:text-orange-600"
        >
          ← Back
        </Link>

        {/* Food Name */}
        <h1 className="text-4xl font-bold tracking-tight text-gray-800">
          {food.name}
        </h1>

        {/* Price */}
        <div className="mt-6">
          <span className="rounded-full bg-orange-100 px-6 py-3 text-2xl font-semibold text-orange-600">
            ${food.price}
          </span>
        </div>

      </div>
    </div>
  );
}