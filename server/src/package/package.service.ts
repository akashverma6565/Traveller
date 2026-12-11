import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { CreatePackageDto } from './dto/create.package.js';
import { PackageEntity } from '../db/entities/package.entity.js';
import { UpdatePackageDto } from './dto/update.package.js';

@Injectable()
export class PackageService {
  constructor(
    @InjectRepository(PackageEntity)
    private readonly packageRepository: Repository<PackageEntity>,
  ) {}

  findAll() {
    return this.packageRepository.find();
  }
  // CREATE PACKAGE
  async create(createPackageDto: CreatePackageDto) {
    return this.packageRepository.save(createPackageDto);
  }
  // DELETE PACKAGE
  async delete(id: string) {
  return this.packageRepository.delete(id);
}

  //PATCH: partial update of package
  async update(id: string, dto: UpdatePackageDto) {
    const existingPackage = await this.packageRepository.findOne({
      where: { id },
    });

    return this.packageRepository.update(id, dto);
  }
 
  

  // PUT :full update of package
  async updatePackage(id: string, dto: CreatePackageDto) {
    return this.packageRepository.update(id, dto);
  } 
}
