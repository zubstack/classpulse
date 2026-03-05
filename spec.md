**Project name**: ClassPulse (Live University Classroom & Q&A Platform)  
**GitHub repo suggestion**: `classpulse-api`

Real-time live classrooms that actual university students & professors can use. Professors create permanent classrooms and start live sessions. Students join, chat in real-time, ask questions (professor moderates), vote in live polls (results update instantly), and download shared files. Full JWT + role guards, Prisma + PostgreSQL, WebSocket Gateway, Docker-ready, deployed live on Railway with public Swagger docs.

### 1. Exact GitHub Repo Structure

Create the repo, then run:

```bash
npx nest new classpulse-api --package-manager npm
cd classpulse-api
```

Folder Structure:

```
classpulse-api/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── auth/
│   │   ├── dto/
│   │   │   ├── login.dto.ts
│   │   │   ├── register.dto.ts
│   │   │   └── refresh.dto.ts
│   │   ├── guards/
│   │   │   └── jwt-auth.guard.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   ├── common/
│   │   ├── decorators/
│   │   │   ├── current-user.decorator.ts
│   │   │   └── roles.decorator.ts
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts
│   │   └── guards/
│   │       └── roles.guard.ts
│   ├── config/
│   │   └── configuration.ts
│   ├── classrooms/
│   │   ├── dto/
│   │   ├── classrooms.controller.ts
│   │   ├── classrooms.service.ts
│   │   └── classrooms.module.ts
│   ├── sessions/
│   │   ├── dto/
│   │   ├── sessions.controller.ts
│   │   ├── sessions.service.ts
│   │   └── sessions.module.ts
│   ├── questions/
│   │   ├── dto/
│   │   ├── questions.controller.ts
│   │   ├── questions.service.ts
│   │   └── questions.module.ts
│   ├── polls/
│   │   ├── dto/
│   │   ├── polls.controller.ts
│   │   ├── polls.service.ts
│   │   └── polls.module.ts
│   ├── gateways/
│   │   └── classroom.gateway.ts
│   ├── prisma/
│   │   └── prisma.service.ts
│   ├── app.module.ts
│   └── main.ts
├── .env.example
├── .env (gitignored)
├── Dockerfile
├── docker-compose.yml
├── nest-cli.json
├── package.json
├── README.md
└── tsconfig.json
```

### 2. Prisma Schema

Replace `prisma/schema.prisma` with this exact content (production-ready, clean relations, PostgreSQL):

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String
  password      String
  role          Role      @default(STUDENT)
  avatarUrl     String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  classroomsOwned Classroom[]
  memberships     ClassroomMember[]
  messages        Message[]
  questions       Question[]
  votes           Vote[]
}

enum Role {
  STUDENT
  TA
  PROFESSOR
  ADMIN
}

model Classroom {
  id          String   @id @default(cuid())
  title       String
  description String?
  code        String   @unique
  professorId String
  isActive    Boolean  @default(true)

  professor   User               @relation(fields: [professorId], references: [id])
  members     ClassroomMember[]
  sessions    Session[]
  resources   Resource[]

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model ClassroomMember {
  id           String      @id @default(cuid())
  classroomId  String
  userId       String
  roleInClass  MemberRole  @default(STUDENT)

  classroom    Classroom   @relation(fields: [classroomId], references: [id], onDelete: Cascade)
  user         User        @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([classroomId, userId])
}

enum MemberRole {
  STUDENT
  TA
}

model Session {
  id          String     @id @default(cuid())
  title       String
  classroomId String
  startedAt   DateTime   @default(now())
  endedAt     DateTime?
  isActive    Boolean    @default(true)

  classroom   Classroom  @relation(fields: [classroomId], references: [id])
  messages    Message[]
  questions   Question[]
  polls       Poll[]

  createdAt   DateTime   @default(now())
}

model Message {
  id        String      @id @default(cuid())
  content   String
  userId    String
  sessionId String
  type      MessageType @default(CHAT)

  user      User        @relation(fields: [userId], references: [id])
  session   Session     @relation(fields: [sessionId], references: [id])

  createdAt DateTime    @default(now())
}

enum MessageType {
  CHAT
  SYSTEM
  ANNOUNCEMENT
}

model Question {
  id          String   @id @default(cuid())
  content     String
  userId      String
  sessionId   String
  isApproved  Boolean  @default(false)
  createdAt   DateTime @default(now())

  user        User     @relation(fields: [userId], references: [id])
  session     Session  @relation(fields: [sessionId], references: [id])
}

model Poll {
  id        String   @id @default(cuid())
  question  String
  options   String[] // e.g. ["Yes", "No", "Maybe"]
  sessionId String
  isActive  Boolean  @default(true)

  session   Session  @relation(fields: [sessionId], references: [id])
  votes     Vote[]

  createdAt DateTime @default(now())
}

model Vote {
  id     String @id @default(cuid())
  userId String
  pollId String
  choice String  // the selected option text

  user   User   @relation(fields: [userId], references: [id])
  poll   Poll   @relation(fields: [pollId], references: [id])

  @@unique([pollId, userId])
}

model Resource {
  id          String   @id @default(cuid())
  filename    String
  fileUrl     String
  classroomId String
  uploadedBy  String

  classroom   Classroom @relation(fields: [classroomId], references: [id])
  uploader    User      @relation("ResourceUploader", fields: [uploadedBy], references: [id])

  createdAt   DateTime @default(now())
}
```

Run after pasting:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 3. Week-by-Week Plan

**Week 1: Project Setup + Authentication & Authorization** (foundation)  

- Install dependencies: `@prisma/client prisma @nestjs/websockets @nestjs/platform-socket.io @nestjs/swagger class-validator class-transformer passport passport-jwt @nestjs/passport bcryptjs`  
- Setup Prisma service + ConfigModule (for JWT secret)  
- Create full Auth module: Register, Login, Refresh token, Get profile (use bcrypt + JWT)  
- Implement `@Roles()` decorator + RolesGuard + `@CurrentUser()` decorator + JwtAuthGuard  
- Global ValidationPipe + Swagger setup in main.ts  
- Test: Register/login in Swagger, protected routes work.  

**Week 2: Classrooms & Membership** (core data layer)  

- Create Classrooms module + DTOs (CreateClassroomDto, JoinByCodeDto)  
- CRUD for classrooms (only PROFESSOR can create) + auto-generate unique invite code  
- ClassroomMember logic: Join by code, list members, change TA role (professor only)  
- Add authorization guards for professor-only actions  
- Use Prisma relations heavily  

**Week 3: Live Sessions + WebSocket Foundation** (real-time start)  

- Create Sessions module + DTOs  
- CRUD for sessions (start/end live session inside a classroom)  
- Create ClassroomGateway (WebSocket)  
- Implement JWT authentication on socket connection + join/leave session room  
- Basic broadcast events (e.g. “user joined”)  

**Week 4: Real-time Chat + Q&A Moderation**  

- Implement Message sending/receiving in gateway (broadcast to session room)  
- Typing indicators + online users list (in-memory or simple DB)  
- Questions module: Submit question, professor approve/reject, real-time broadcast when approved  
- Load message/question history via REST (pagination)  
- Use WebSocket rooms like `session:${sessionId}`  

**Week 5: Live Polls + Resources**  

- Polls module: Create poll (professor only), vote (broadcast live results instantly via WebSocket)  
- Prevent double-voting with Prisma unique constraint  
- Resources module: File upload (Multer) + store URLs (local for now, later Cloudinary/S3)  
- Full real-time sync for polls and Q&A approvals  

**Week 6: Polish, Docker, Deployment & Showcase**  

- Add rate limiting, custom exception filter, input validation everywhere  
- Complete Swagger docs (tags, descriptions, examples, auth)  
- Create Dockerfile + docker-compose.yml (Postgres + app)  
- Deploy to Railway: Connect Postgres + Web Service (WebSockets work perfectly on Railway free tier)  
- Professional README.md (add architecture diagram using draw.io, live Swagger link, “How to run locally”, “API usage for students”, screenshots of Swagger)  
- Seed script + final testing with 2–3 browser tabs  
- Push to GitHub + share live URL with your university group  
