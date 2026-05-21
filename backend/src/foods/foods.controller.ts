import { CreateFoodDto } from './dto/create-food.dto';
import { FoodsService } from './foods.service';
import { Body, Controller, Get, Param, Post } from '@nestjs/common';

@Controller('foods')
export class FoodsController {
  constructor(private foodsService: FoodsService) {}

  @Post()
  async create(@Body() body: CreateFoodDto) {
    return this.foodsService.create(body);
  }

  @Get()
  async findAll() {
    return this.foodsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.foodsService.findOne(id);
  }
}
