import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ timestamps: true })
export class Employee {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true, min: 18 })
    age: number;

    @Prop({ type: Types.ObjectId, ref: 'Department' })
    department: Types.ObjectId;
}

export const EmployeeSchema = SchemaFactory.createForClass(Employee);