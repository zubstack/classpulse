export class CreatePollDto {
  question: string;
  options: string[];
  sessionId: string;
}

export class VotePollDto {
  pollId: string;
  choice: string;
}
