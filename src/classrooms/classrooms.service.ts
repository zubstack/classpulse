import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateClassroomDto } from './dto/create-classroom.dto';

@Injectable()
export class ClassroomsService {
  constructor(private prisma: PrismaService) {}

  async create(createClassroomDto: CreateClassroomDto, professorId: string) {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    return this.prisma.classroom.create({
      data: {
        ...createClassroomDto,
        professorId,
        code,
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.classroom.findMany({
      where: {
        OR: [
          { professorId: userId },
          { members: { some: { userId } } },
        ],
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.classroom.findUnique({
      where: { id },
      include: { members: true, professor: true },
    });
  }

  async joinByCode(code: string, userId: string) {
    const classroom = await this.prisma.classroom.findUnique({ where: { code } });
    if (!classroom) {
      throw new Error('Classroom not found');
    }
    return this.prisma.classroomMember.create({
      data: {
        classroomId: classroom.id,
        userId,
      },
    });
  }
}
