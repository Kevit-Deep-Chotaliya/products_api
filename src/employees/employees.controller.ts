import {
    Controller,
    Post,
    Body,
    Put,
    Delete,
    Param,
    UseGuards,
    Get,
} from '@nestjs/common';

import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { AdminGuard } from '../common/guards/admin.guard';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Controller('employees')
export class EmployeesController {
    constructor(private employeesService: EmployeesService) {}

    @Post()
    createEmployee(@Body() dto: CreateEmployeeDto) {
        return this.employeesService.createEmployee(dto);
    }

    @UseGuards(AdminGuard)
    @Put(':id')
    updateEmployee(
        @Param('id') id: string,
        @Body() dto: UpdateEmployeeDto,
    ) {
        return this.employeesService.updateEmployee(id, dto);
    }

    @UseGuards(AdminGuard)
    @Delete(':id')
    deleteEmployee(@Param('id') id: string) {
        return this.employeesService.deleteEmployee(id);
    }

    @UseGuards(AdminGuard)
    @Get('admin')
    getAdminData() {
        return { message: 'Welcome Admin' };
    }
}