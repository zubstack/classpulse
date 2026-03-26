import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ClassroomsService } from './classrooms.service';
import { CreateClassroomDto } from './dto/create-classroom.dto';
import { JoinByCodeDto } from './dto/join-by-code.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { Role } from 'src/auth/dto/user-role.enum';

@Controller('classrooms')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ClassroomsController {
  constructor(private readonly classroomsService: ClassroomsService) { }

  @Post()
  @Roles(Role.PROFESSOR)
  create(@Body() createClassroomDto: CreateClassroomDto, @CurrentUser() user: any) {
    return this.classroomsService.create(createClassroomDto, user.id);
  }

  @Get()
  findAll(@CurrentUser() user: any) {
    return this.classroomsService.findAll(user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.classroomsService.findOne(id);
  }

  @Post('join')
  join(@Body() joinByCodeDto: JoinByCodeDto, @CurrentUser() user: any) {
    return this.classroomsService.joinByCode(joinByCodeDto.code, user.id);
  }
}
