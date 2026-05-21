'use client';

import { useEffect, useState } from 'react';

import api from '@/lib/api';

import { Food } from '@/types/food';

export default function CreateOrderPage() {
  const [foods, setFoods] = useState<Food[]>(
    [],
  );

  const [customerName, setCustomerName] =
    useState('');

  const [address, setAddress] =
    useState('');

  const [foodId, setFoodId] =
    useState('');

  const [quantity, setQuantity] =
    useState(1);

  useEffect(() => {
    async function fetchFoods() {
      try {
        const res = await api.get('/foods');

        setFoods(res.data);

        if (res.data.length > 0) {
          setFoodId(res.data[0]._id);
        }
      } catch (error) {
        console.log(error);
      }
    }

    fetchFoods();
  }, []);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    try {
      await api.post('/orders', {
        customerName,
        address,
        foodId,
        quantity,
      });

      alert('Order created');

      setCustomerName('');
      setAddress('');
      setQuantity(1);
    } catch (error) {
      console.log(error);

      alert('Failed to create order');
    }
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Create Order
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          type="text"
          placeholder="Customer name"
          value={customerName}
          onChange={(e) =>
            setCustomerName(e.target.value)
          }
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) =>
            setAddress(e.target.value)
          }
          className="w-full border p-3 rounded"
        />

        <select
          value={foodId}
          onChange={(e) =>
            setFoodId(e.target.value)
          }
          className="w-full border p-3 rounded"
        >
          {foods.map((food) => (
            <option
              key={food._id}
              value={food._id}
            >
              {food.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) =>
            setQuantity(Number(e.target.value))
          }
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="w-full border p-3 rounded"
        >
          Create Order
        </button>
      </form>
    </div>
  );
}