import {
    IsString,
    IsNotEmpty,
    IsEmail,
    IsInt,
    Min,
    IsOptional,
} from 'class-validator';

export class UpdateEmployeeDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    name?: string;

    @IsOptional()
    @IsEmail()
    email?: string;

    @IsOptional()
    @IsInt()
    @Min(18)
    age?: number;
}