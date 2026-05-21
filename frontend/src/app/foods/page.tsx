import api from "@/lib/api";
import { Food } from "@/types/food";
import Link from "next/link";

async function getFood(): Promise<Food[]> {
  const res = await api.get("/foods");
  return res.data;
}

export default async function FoodsPage() {
  const foods = await getFood();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 p-6">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-800">
         Food Menu
        </h1>
        <p className="mt-2 text-gray-500">
          Discover delicious foods & their prices
        </p>

        <div className="mx-auto mt-4 h-1 w-28 rounded-full bg-orange-500"></div>
      </div>

      {/* Food Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {foods.map((food) => (
          <Link
            key={food._id}
            href={`/foods/${food._id}`}
            className="group"
          >
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
              
              {/* Image Placeholder */}
              <div className="flex h-44 items-center justify-center bg-gradient-to-r from-orange-400 to-red-400 text-6xl">
                🍕
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-800 group-hover:text-orange-500 transition">
                    {food.name}
                  </h2>

                  <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-600">
                    ${food.price}
                  </span>
                </div>

                <p className="mt-3 text-sm text-gray-500">
                  Fresh and delicious food made with quality ingredients.
                </p>

                <button className="mt-5 w-full rounded-xl bg-orange-500 py-2 text-white font-medium transition hover:bg-orange-600">
                  View Details
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {foods.length === 0 && (
        <div className="mt-20 text-center">
          <h2 className="text-2xl font-semibold text-gray-700">
            No Foods Available 🍽️
          </h2>
          <p className="mt-2 text-gray-500">
            Please add some foods to display here.
          </p>
        </div>
      )}
    </div>
  );
}