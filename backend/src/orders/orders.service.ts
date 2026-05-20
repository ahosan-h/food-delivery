import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Order } from './schema/order.schema';
import { CreateOrderDto } from './dto/create-orders.dto';
import { Model } from 'mongoose';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name)
    private orderModel: Model<Order>,
  ) {}

  async create(data: CreateOrderDto) {
    const order = await this.orderModel.create(data);
    return order;
  }

  findAll() {
    return this.orderModel.find();
  }
}
