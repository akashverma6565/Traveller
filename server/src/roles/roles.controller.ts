
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
  Query,
} from '@nestjs/common';

import { RolesService } from './roles.service.js';
import { CreateRoleDto } from './dto/create.role.dto.js';
import { UpdateRoleDto } from './dto/update.role.dto.js';

import { IsBoolean } from 'class-validator';

class UpdateRoleStatusDto {
  @IsBoolean()
  is_active: boolean;
}

@Controller('roles')
export class RolesController {
  constructor(
    private readonly rolesService: RolesService,
  ) {}

  @Post(':abc')
  create(@Body() data: CreateRoleDto, @Param('abc') abc: string, @Query() query: any) {
    console.log('data', data);
    console.log('abc', abc);
    console.log('query', query);
    return null;
    return this.rolesService.create(data);
  }

  @Get()
  findAll() {
    return this.rolesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.rolesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateRoleDto,
  ) {
    return this.rolesService.update(id, dto);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateRoleStatusDto,
  ) {
    return this.rolesService.updateStatus(
      id,
      dto.is_active,
    );
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.rolesService.remove(id);
  }
}
