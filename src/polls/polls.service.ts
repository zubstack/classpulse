import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePollDto, VotePollDto } from './dto/create-poll.dto';

@Injectable()
export class PollsService {
  constructor(private prisma: PrismaService) {}

  async create(createPollDto: CreatePollDto) {
    return this.prisma.poll.create({
      data: createPollDto,
    });
  }

  async findBySession(sessionId: string) {
    return this.prisma.poll.findMany({
      where: { sessionId },
      include: { votes: true },
    });
  }

  async vote(votePollDto: VotePollDto, userId: string) {
    return this.prisma.vote.create({
      data: {
        pollId: votePollDto.pollId,
        userId,
        choice: votePollDto.choice,
      },
    });
  }
}
