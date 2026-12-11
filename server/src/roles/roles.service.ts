
import {
  Injectable,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';

import { RoleRepository } from '../db/repositories/roles.repository.js';

import { CreateRoleDto } from './dto/create.role.dto.js';
import { UpdateRoleDto } from './dto/update.role.dto.js';

@Injectable()
export class RolesService {
  constructor(
    private readonly roleRepository: RoleRepository,
  ) {}

  // CREATE ROLE
  async create(dto: CreateRoleDto) {
    const existingRole = await this.roleRepository.create(dto);

    if (existingRole) {
      throw new ConflictException('Role already exists');
    }

    return this.roleRepository.save(dto);
  }

  // GET ALL ROLES
  async findAll() {
    return this.roleRepository.findAll();
  }

  // GET ROLE BY ID
  async findOne(id: any) {
    return this.roleRepository.findOne(id);
  }

  // UPDATE ROLE
  async update(id: number, dto: UpdateRoleDto) {
    const role = await this.roleRepository.findOne(id);

    if (dto.name) {
      const existing = await this.roleRepository.findByNameExceptId(
        dto.name,
        id,
      );

      if (existing) {
        throw new ConflictException('Role name already exists');
      }
    }

    Object.assign(role, dto);

    return this.roleRepository.update(role);
  }

  // DELETE ROLE
  async remove(id: number) {
    const role = await this.roleRepository.findOne(id);

    if (role.is_system_role) {
      throw new ForbiddenException(
        'System roles cannot be deleted',
      );
    }

    await this.roleRepository.remove(role);

    return { message: 'Role deleted successfully' };
  }

  // ACTIVATE / DEACTIVATE
  async updateStatus(id: number, is_active: boolean) {
    const role = await this.roleRepository.findOne(id);

    role.is_active = is_active;

    return this.roleRepository.update(role);
  }
}
