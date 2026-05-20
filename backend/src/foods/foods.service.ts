import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Food } from './schema/food.schema';
import { Model } from 'mongoose';

@Injectable()
export class FoodsService {
  constructor(
    @InjectModel(Food.name)
    private foodModel: Model<Food>,
  ) {}

  async create(data: { name: string; price: number }) {
    const food = await this.foodModel.create(data);
    return food;
  }

  async findAll() {
    return await this.foodModel.find();
  }
}
