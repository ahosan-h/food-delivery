import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true })
  customerName!: string;

  @Prop({ required: true })
  address!: string;

  @Prop({ required: true })
  foodId!: string;

  @Prop({ required: true })
  quantity!: number;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
