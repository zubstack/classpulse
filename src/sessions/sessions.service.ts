import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSessionDto } from './dto/create-session.dto';

@Injectable()
export class SessionsService {
  constructor(private prisma: PrismaService) {}

  async create(createSessionDto: CreateSessionDto) {
    return this.prisma.session.create({
      data: createSessionDto,
    });
  }

  async findAll() {
    return this.prisma.session.findMany({
      where: { isActive: true },
    });
  }

  async findOne(id: string) {
    return this.prisma.session.findUnique({
      where: { id },
      include: {
        messages: { orderBy: { createdAt: 'desc' }, take: 50 },
        questions: true,
        polls: true,
      },
    });
  }

  async end(id: string) {
    return this.prisma.session.update({
      where: { id },
      data: { isActive: false, endedAt: new Date() },
    });
  }
}
