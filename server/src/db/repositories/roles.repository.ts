
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Not } from 'typeorm';

import { Role } from '../entities/role.entity.js';
import { CreateRoleDto } from '../../roles/dto/create.role.dto.js';
import { UpdateRoleDto } from '../../roles/dto/update.role.dto.js';

@Injectable()
export class RoleRepository {
  constructor(
    @InjectRepository(Role)
    private readonly repository: Repository<Role>,
  ) {}

  // CREATE
  async create(dto: CreateRoleDto) {
    const existingRole = await this.repository.findOneBy({
      name: dto.name,
    });

    return existingRole;
  }
  async save(dto: CreateRoleDto) {
    const role = this.repository.create(dto);
    return this.repository.save(role);
  }

  // FIND ALL
  async findAll() {
    return this.repository.find({
      order: { id: 'ASC' },
    });
  }

  // FIND ONE
  async findOne(id: number) {
    const role = await this.repository.findOneBy({ id });

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    return role;
  }

  // FIND BY NAME EXCEPT CURRENT ID
  async findByNameExceptId(name: string, id: number) {
    return this.repository.findOneBy({
      name,
      id: Not(id),
    });
  }

  // UPDATE
  async update(role: Role) {
    return this.repository.save(role);
  }

  // DELETE
  async remove(role: Role) {
    return this.repository.remove(role);
  }
}
