import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength, MaxLength, Matches } from 'class-validator';
import { VALIDATION } from '@buzzly/shared';

export class RegisterDto {
  @ApiProperty({
    description: 'User email address',
    example: 'user@example.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Username (3-30 characters, alphanumeric and underscore only)',
    example: 'john_doe',
  })
  @IsString()
  @MinLength(VALIDATION.USERNAME.minLength)
  @MaxLength(VALIDATION.USERNAME.maxLength)
  @Matches(VALIDATION.USERNAME.pattern, {
    message: 'Username can only contain letters, numbers, and underscores',
  })
  username: string;

  @ApiProperty({
    description: 'User password (min 8 characters)',
    example: 'SecurePassword123!',
  })
  @IsString()
  @MinLength(VALIDATION.PASSWORD.minLength)
  @MaxLength(VALIDATION.PASSWORD.maxLength)
  password: string;

  @ApiProperty({
    description: 'Display name for the user',
    example: 'John Doe',
  })
  @IsString()
  @MinLength(VALIDATION.DISPLAY_NAME.minLength)
  @MaxLength(VALIDATION.DISPLAY_NAME.maxLength)
  displayName: string;
}
