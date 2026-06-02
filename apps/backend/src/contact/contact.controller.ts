import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { ContactService } from './contact.service';
import { CreateContactDto } from './contact.dto';
import { ContactResponseDto } from '@portfolio/shared';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async submit(@Body() dto: CreateContactDto): Promise<ContactResponseDto> {
    await this.contactService.handleContact(dto);
    return {
      success: true,
      message: 'Сообщение отправлено. Скоро свяжусь с вами!',
    };
  }
}
