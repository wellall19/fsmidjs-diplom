import { Type } from "class-transformer";
import { IsOptional, IsString, IsInt, IsIn } from "class-validator";

export class SearchBookDto {
    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    author?: string;

    @Type(() => Number)
    @IsInt()
    @IsOptional()
    library?: number;

    @IsOptional()
    @IsIn(['true', 'false'])
    availableOnly?: string;
}