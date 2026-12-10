import {
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { Employee } from './schemas/employee.schema';
import { Department } from '../departments/schemas/department.schema';
import { CreateEmployeeDto } from './dto/create-employee.dto';

@Injectable()
export class EmployeesService {
    constructor(
        @InjectModel(Employee.name)
        private employeeModel: Model<Employee>,

        @InjectModel(Department.name)
        private departmentModel: Model<Department>,
    ) { }

    async createEmployee(dto: CreateEmployeeDto) {
        const { departmentId, ...employeeData } = dto;

        const employee = await this.employeeModel.create({
            ...employeeData,
            ...(departmentId
                ? { department: new Types.ObjectId(departmentId) }
                : {}),
        });

        if (departmentId) {
            const department = await this.departmentModel.findByIdAndUpdate(
                departmentId,
                { $addToSet: { employees: employee._id } },
            );

            if (!department) {
                await this.employeeModel.findByIdAndDelete(employee._id);
                throw new NotFoundException('Department not found');
            }
        }

        return employee;
    }

    async updateEmployee(id: string, data: Partial<CreateEmployeeDto>) {
        const employee = await this.employeeModel.findByIdAndUpdate(
            id,
            data,
            {
                new: true,
                runValidators: true,
            },
        );

        if (!employee) {
            throw new NotFoundException('Employee not found');
        }

        return employee;
    }

    async deleteEmployee(id: string) {
        const employee = await this.employeeModel.findByIdAndDelete(id);

        if (!employee) {
            throw new NotFoundException('Employee not found');
        }

        if (employee.department) {
            await this.departmentModel.findByIdAndUpdate(
                employee.department,
                { $pull: { employees: employee._id } },
            );
        }

        return {
            message: 'Employee deleted successfully',
        };
    }

}

