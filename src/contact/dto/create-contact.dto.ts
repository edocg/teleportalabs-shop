import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateContactDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  company?: string;
  
  @IsEmail()
  @MaxLength(150)
  email!: string;
  
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  service!: string;
  
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  message?: string;
}