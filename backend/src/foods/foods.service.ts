import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Food } from './schema/food.schema';
import { Model } from 'mongoose';
import { CreateFoodDto } from './dto/create-food.dto';

@Injectable()
export class FoodsService {
  constructor(
    @InjectModel(Food.name)
    private foodModel: Model<Food>,
  ) {}

  async create(data: CreateFoodDto) {
    const food = await this.foodModel.create(data);
    return food;
  }

  async findAll() {
    return await this.foodModel.find();
  }

  async findOne(id: string) {
    return await this.foodModel.findById(id);
  }
}
