import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class ClassroomGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('joinSession')
  handleJoinSession(
    @MessageBody() data: { sessionId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(`session:${data.sessionId}`);
    client.to(`session:${data.sessionId}`).emit('userJoined', { clientId: client.id });
    return { event: 'joined', data: `session:${data.sessionId}` };
  }

  @SubscribeMessage('leaveSession')
  handleLeaveSession(
    @MessageBody() data: { sessionId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.leave(`session:${data.sessionId}`);
    return { event: 'left', data: `session:${data.sessionId}` };
  }

  @SubscribeMessage('sendMessage')
  handleMessage(
    @MessageBody() data: { sessionId: string; content: string; userId: string },
  ) {
    this.server.to(`session:${data.sessionId}`).emit('newMessage', data);
    return { event: 'messageSent', data };
  }

  @SubscribeMessage('sendQuestion')
  handleQuestion(
    @MessageBody() data: { sessionId: string; question: any },
  ) {
    this.server.to(`session:${data.sessionId}`).emit('newQuestion', data.question);
    return { event: 'questionSent', data };
  }

  @SubscribeMessage('questionApproved')
  handleQuestionApproved(
    @MessageBody() data: { sessionId: string; question: any },
  ) {
    this.server.to(`session:${data.sessionId}`).emit('questionApproved', data.question);
    return { event: 'approved', data };
  }

  @SubscribeMessage('votePoll')
  handlePollVote(
    @MessageBody() data: { sessionId: string; pollId: string; results: any },
  ) {
    this.server.to(`session:${data.sessionId}`).emit('pollUpdated', {
      pollId: data.pollId,
      results: data.results,
    });
    return { event: 'voteRecorded', data };
  }
}
