import {Injectable} from '@nestjs/common';
import { CreatePackageDto } from '../../package/dto/create.package.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PackageEntity } from '../entities/package.entity.js';
import { UpdatePackageDto } from '../../package/dto/update.package.js';


@Injectable()
export class PackageRepository {
  constructor(
    @InjectRepository(PackageEntity)
    private readonly packageRepository: Repository<PackageEntity>,
  ) {}
// CREATE PACKAGE
  async save(createPackageDto: CreatePackageDto) {
    const newPackage = this.packageRepository.create(createPackageDto);
    return this.packageRepository.save(newPackage);
  }
  // DELETE PACKAGE
  async delete(id: string) {
    return this.packageRepository.delete(id);
  }
  // UPDATE PACKAGE for full update
  async update(id: string, dto: CreatePackageDto) {
      return this.packageRepository.update(id, dto);
    }
    
    // PATCH: Partial update
    async updatePartial(id: string, dto: UpdatePackageDto) {
    
      return this.packageRepository.update(id, dto);
    }
  }
  
  