import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { CreateContactDto } from '../contact/contact.dto';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter;

  constructor(private readonly config: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.config.getOrThrow<string>('SMTP_HOST'),
      port: this.config.getOrThrow<number>('SMTP_PORT'),
      secure: Number(this.config.get('SMTP_PORT')) === 465,
      auth: {
        user: this.config.getOrThrow<string>('SMTP_USER'),
        pass: this.config.getOrThrow<string>('SMTP_PASS'),
      },
    });
  }

  async sendContactNotification(dto: CreateContactDto): Promise<void> {
    const ownerEmail = this.config.getOrThrow<string>('OWNER_EMAIL');
    const fromAddress = this.config.getOrThrow<string>('SMTP_FROM');

    // Письмо владельцу
    await this.sendMail({
      from: `"Portfolio Contact Form" <${fromAddress}>`,
      to: ownerEmail,
      subject: `Новое сообщение от ${dto.name}`,
      html: this.buildOwnerEmailHtml(dto),
    });

    // Копия пользователю
    await this.sendMail({
      from: `"Виталий Алексеевич" <${fromAddress}>`,
      to: dto.email,
      subject: 'Ваше сообщение получено — скоро свяжусь с вами',
      html: this.buildUserEmailHtml(dto),
    });

    this.logger.log(`Contact emails sent for ${dto.email}`);
  }

  private async sendMail(options: nodemailer.SendMailOptions): Promise<void> {
    try {
      await this.transporter.sendMail(options);
    } catch (err) {
      this.logger.error('Failed to send email', err);
      throw new InternalServerErrorException(
        'Не удалось отправить письмо. Попробуйте позже.',
      );
    }
  }

  private buildOwnerEmailHtml(dto: CreateContactDto): string {
    return `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f9f9f9;">
        <h2 style="margin: 0 0 24px; font-size: 20px; color: #111;">Новое сообщение с лендинга</h2>
        <table style="width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden;">
          <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; color: #666; width: 120px;">Имя</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee; color: #111;">${dto.name}</td></tr>
          <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; color: #666;">Телефон</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee; color: #111;">${dto.phone}</td></tr>
          <tr><td style="padding: 12px 16px; border-bottom: 1px solid #eee; color: #666;">Email</td><td style="padding: 12px 16px; border-bottom: 1px solid #eee; color: #111;">${dto.email}</td></tr>
          <tr><td style="padding: 12px 16px; color: #666; vertical-align: top;">Сообщение</td><td style="padding: 12px 16px; color: #111;">${dto.comment.replace(/\n/g, '<br>')}</td></tr>
        </table>
      </div>
    `;
  }

  private buildUserEmailHtml(dto: CreateContactDto): string {
    return `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f9f9f9;">
        <h2 style="margin: 0 0 16px; font-size: 20px; color: #111;">Привет, ${dto.name}!</h2>
        <p style="color: #444; line-height: 1.6; margin: 0 0 16px;">Ваше сообщение получено. Я отвечу в течение 24 часов.</p>
        <div style="background: #fff; border-radius: 8px; padding: 16px; border-left: 3px solid #111; color: #555; font-style: italic;">
          ${dto.comment.replace(/\n/g, '<br>')}
        </div>
        <p style="color: #999; font-size: 13px; margin-top: 32px;">С уважением, Виталий Алексеевич — Fullstack Developer</p>
      </div>
    `;
  }
}
