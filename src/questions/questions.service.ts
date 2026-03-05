import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuestionDto } from './dto/create-question.dto';

@Injectable()
export class QuestionsService {
  constructor(private prisma: PrismaService) {}

  async create(createQuestionDto: CreateQuestionDto, userId: string) {
    return this.prisma.question.create({
      data: {
        ...createQuestionDto,
        userId,
      },
    });
  }

  async findBySession(sessionId: string) {
    return this.prisma.question.findMany({
      where: { sessionId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async approve(id: string) {
    return this.prisma.question.update({
      where: { id },
      data: { isApproved: true },
    });
  }

  async reject(id: string) {
    return this.prisma.question.update({
      where: { id },
      data: { isApproved: false },
    });
  }
}
