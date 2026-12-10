import {
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Department } from './schemas/department.schema';

@Injectable()
export class DepartmentsService {
    constructor(
        @InjectModel(Department.name)
        private departmentModel: Model<Department>,
    ) {}

    async createDepartment(name: string) {
        return this.departmentModel.create({ name });
    }

    async getDepartment(id: string) {
        const department = await this.departmentModel
            .findById(id)
            .populate('employees', 'name email age');

        if (!department) {
            throw new NotFoundException('Department not found');
        }

        return department;
    }
}