import { IsString, IsNotEmpty, MinLength } from "class-validator";

export class CreateClassroomDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  description?: string;
}
