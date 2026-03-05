import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ClassroomsModule } from './classrooms/classrooms.module';
import { SessionsModule } from './sessions/sessions.module';
import { QuestionsModule } from './questions/questions.module';
import { PollsModule } from './polls/polls.module';
import { ClassroomGateway } from './gateways/classroom.gateway';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    ClassroomsModule,
    SessionsModule,
    QuestionsModule,
    PollsModule,
  ],
  providers: [ClassroomGateway],
})
export class AppModule {}
