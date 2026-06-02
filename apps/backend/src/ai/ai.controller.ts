import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { IsArray, IsEnum, IsNotEmpty, IsString, ValidateNested, ArrayMaxSize } from 'class-validator';
import { Type } from 'class-transformer';
import { AiService } from './ai.service';
import { ChatResponseDto } from '@portfolio/shared';

class MessageDto {
  @IsEnum(['user', 'assistant'])
  role: 'user' | 'assistant';

  @IsString()
  @IsNotEmpty()
  content: string;
}

class ChatRequestDto {
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMaxSize(20)
  @Type(() => MessageDto)
  messages: MessageDto[];
}

@Controller('chat')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async chat(@Body() dto: ChatRequestDto): Promise<ChatResponseDto> {
    const message = await this.aiService.chat(dto.messages);
    return { message };
  }
}
