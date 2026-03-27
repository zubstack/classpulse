import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ClassroomsModule } from './classrooms/classrooms.module';
import { SessionsModule } from './sessions/sessions.module';
import { QuestionsModule } from './questions/questions.module';
import { PollsModule } from './polls/polls.module';
import { ClassroomGateway } from './gateways/classroom.gateway';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: `.env.${process.env.NODE_ENV || 'development'}`,
    }),
    PrismaModule,
    AuthModule,
    ClassroomsModule,
    SessionsModule,
    QuestionsModule,
    PollsModule,
  ],
  providers: [ClassroomGateway],
})
export class AppModule { }
