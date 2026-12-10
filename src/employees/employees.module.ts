import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';

import {
    Employee,
    EmployeeSchema,
} from './schemas/employee.schema';

import {
    Department,
    DepartmentSchema,
} from '../departments/schemas/department.schema';

@Module({
    imports: [
        MongooseModule.forFeature([
            {
                name: Employee.name,
                schema: EmployeeSchema,
            },
            {
                name: Department.name,
                schema: DepartmentSchema,
            },
        ]),
    ],

    controllers: [EmployeesController],
    providers: [EmployeesService],
})
export class EmployeesModule {}