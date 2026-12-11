import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { CreatePackageDto } from './create.package.js';
import { PartialType } from '@nestjs/mapped-types';

export class UpdatePackageDto extends PartialType(CreatePackageDto) {}
