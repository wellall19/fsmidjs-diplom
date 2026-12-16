import { IsOptional, IsString, IsNotEmpty } from "class-validator";

export class CreateLibraryDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    address: string;

    @IsString()
    @IsOptional()
    description?: string;
}