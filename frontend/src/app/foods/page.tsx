import api from "@/lib/api";
import { Food } from "@/types/food";
import Link from "next/link";

async function getFood(): Promise<Food[]>{
  const res = await api.get('/foods')

  return res.data;
}


export default async function FoodsPage() {
  const foods = await getFood();
  return(
    <div className="p-5">
      <div className="">
    <h1 className="text-2xl px-4 py-1">Food List</h1>
    <hr className="w-35"/>
   </div>
    <div className="flex gap-4 p-3">
      {foods.map((food) => (
        <Link 
          key={food._id}
          href={`/foods/${food._id}`}
          
        >
        <h2 className="py-1 px-10 border border-gray-600">{food.name}</h2>
        <p className="py-1 px-10 border border-gray-600">${food.price}</p>
        </Link>
      ))}
    </div>
    </div>
  );

}