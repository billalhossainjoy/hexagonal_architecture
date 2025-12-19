import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'Billal',
  })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'Billal@gmail.com',
  })
  @IsEmail()
  email: string;
}