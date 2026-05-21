'use client';

import { useState } from 'react';

import api from '@/lib/api';

export default function AddFoodPage() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    try {
      await api.post('/foods', {
        name,
        price: Number(price),
      });

      alert('Food added');

      setName('');
      setPrice('');
    } catch (error) {
      console.log(error);

      alert('Failed to add food');
    }
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Add Food
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          type="text"
          placeholder="Food name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="w-full border p-3 rounded"
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="w-full border p-3 rounded"
        >
          Add Food
        </button>
      </form>
    </div>
  );
}