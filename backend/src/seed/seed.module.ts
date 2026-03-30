import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedService } from './seed.service';
import { User } from '../users/user.entity';
import { Category } from '../categories/category.entity';
import { Furniture } from '../furniture/furniture.entity';
import { Service } from '../services/service.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Category, Furniture, Service])],
  providers: [SeedService],
})
export class SeedModule {}
