import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema()
export class Department {
    @Prop({ required: true })
    name: string;

    @Prop({
        type: [{ type: Types.ObjectId, ref: 'Employee' }],
        default: [],
    })
    employees: Types.ObjectId[];
}

export const DepartmentSchema = SchemaFactory.createForClass(Department);