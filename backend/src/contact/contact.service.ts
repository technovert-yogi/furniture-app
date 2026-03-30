import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContactInquiry } from './contact-inquiry.entity';
import { CreateInquiryDto } from './dto/create-inquiry.dto';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactInquiry)
    private readonly inquiryRepository: Repository<ContactInquiry>,
  ) {}

  async createInquiry(userId: string, dto: CreateInquiryDto) {
    const inquiry = this.inquiryRepository.create({
      userId,
      message: dto.message,
      furnitureId: dto.furnitureId || undefined,
    });
    await this.inquiryRepository.save(inquiry);
    return { message: 'Inquiry submitted successfully', id: inquiry.id };
  }
}
