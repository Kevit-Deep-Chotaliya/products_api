import {
    Controller,
    Get,
    Post,
    Body,
    Param,
} from '@nestjs/common';

import { DepartmentsService } from './departments.service';

@Controller('departments')
export class DepartmentsController {
    constructor(private departmentsService: DepartmentsService) {}

    @Post()
    createDepartment(@Body('name') name: string) {
        return this.departmentsService.createDepartment(name);
    }

    @Get(':id')
    getDepartment(@Param('id') id: string) {
        return this.departmentsService.getDepartment(id);
    }
}