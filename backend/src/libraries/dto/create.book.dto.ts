import { IsOptional, IsString, IsNotEmpty, IsInt, Min } from "class-validator";
import { Type } from "class-transformer";

export class CreateBookDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    author: string;

    @Type(() => Number)
    @IsInt()
    @IsOptional()
    year?: number;

    @IsString()
    @IsOptional()
    description?: string;

    @Type(() => Number)
    @IsInt()
    @IsNotEmpty()
    libraryId: number;

    @Type(() => Number)
    @IsInt()
    @Min(1)
    totalCopies: number;
}