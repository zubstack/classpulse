import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { PollsService } from './polls.service';
import { CreatePollDto, VotePollDto } from './dto/create-poll.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('polls')
@UseGuards(JwtAuthGuard)
export class PollsController {
  constructor(private readonly pollsService: PollsService) {}

  @Post()
  create(@Body() createPollDto: CreatePollDto) {
    return this.pollsService.create(createPollDto);
  }

  @Get('session/:sessionId')
  findBySession(@Param('sessionId') sessionId: string) {
    return this.pollsService.findBySession(sessionId);
  }

  @Post('vote')
  vote(@Body() votePollDto: VotePollDto, @CurrentUser() user: any) {
    return this.pollsService.vote(votePollDto, user.id);
  }
}
