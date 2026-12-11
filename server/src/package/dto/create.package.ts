import{  IsNotEmpty, MaxLength, IsOptional, IsArray, IsString, Min } from "class-validator";

export class CreatePackageDto {
    @IsString({message: 'Name must be a string'})
    @IsNotEmpty({message: 'Please enter valid name'})
    @MaxLength(50)
   
    name: string;   

    @IsString({message: 'Description must be a string'})
    @IsOptional()
    @MaxLength(200)
    description: string;

    @IsString({message: 'Price must be a string'})
    @IsNotEmpty({message: 'Please enter valid price'})
    price: string;
}