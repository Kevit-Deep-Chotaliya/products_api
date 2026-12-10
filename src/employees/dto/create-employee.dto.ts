import {
    IsString,
    IsNotEmpty,
    IsEmail,
    IsInt,
    Min,
    IsOptional,
} from 'class-validator';

export class CreateEmployeeDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsInt()
    @Min(18)
    age: number;

    @IsOptional()
    @IsString()
    departmentId?: string;
}