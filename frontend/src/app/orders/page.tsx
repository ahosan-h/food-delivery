import api from '@/lib/api';

import { Order } from '@/types/order';

async function getOrders(): Promise<Order[]> {
  const res = await api.get('/orders');

  return res.data;
}

export default async function OrdersPage() {
  const orders = await getOrders();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Orders
      </h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order._id}
            className="border p-4 rounded"
          >
            <h2 className="text-xl font-semibold">
              {order.customerName}
            </h2>

            <p>Address: {order.address}</p>

            <p>Food ID: {order.foodId}</p>

            <p>
              Quantity: {order.quantity}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}