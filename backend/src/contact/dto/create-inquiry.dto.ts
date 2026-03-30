import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateInquiryDto {
  @IsString()
  @IsNotEmpty()
  message: string;

  @IsUUID()
  @IsOptional()
  furnitureId?: string;
}
