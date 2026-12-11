import { Module } from '@nestjs/common';
import { PackageController } from './package.controller.js';
import { PackageService } from './package.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import {PackageEntity} from '../db/entities/package.entity.js';


@Module({
  imports: [TypeOrmModule.forFeature([PackageEntity],)],
  controllers: [PackageController],
  providers: [PackageService],
})
export class PackageModule {

}
