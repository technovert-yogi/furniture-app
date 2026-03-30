import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { ContactService } from './contact.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateInquiryDto } from './dto/create-inquiry.dto';

@Controller('contact')
@UseGuards(JwtAuthGuard)
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  createInquiry(@Request() req: any, @Body() dto: CreateInquiryDto) {
    return this.contactService.createInquiry(req.user.id, dto);
  }
}
