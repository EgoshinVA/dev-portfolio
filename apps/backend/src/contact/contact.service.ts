import { Injectable } from '@nestjs/common';
import { MailService } from '../mail/mail.service';
import { CreateContactDto } from './contact.dto';

@Injectable()
export class ContactService {
  constructor(private readonly mailService: MailService) {}

  async handleContact(dto: CreateContactDto): Promise<void> {
    await this.mailService.sendContactNotification(dto);
  }
}
