import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Furniture } from './furniture.entity';

@Injectable()
export class FurnitureService {
  constructor(
    @InjectRepository(Furniture)
    private readonly furnitureRepository: Repository<Furniture>,
  ) {}

  async findAll(query: {
    categoryId?: string;
    search?: string;
    featured?: string;
  }) {
    const qb = this.furnitureRepository
      .createQueryBuilder('furniture')
      .leftJoinAndSelect('furniture.category', 'category');

    if (query.categoryId) {
      qb.andWhere('furniture.categoryId = :categoryId', {
        categoryId: query.categoryId,
      });
    }

    if (query.search) {
      qb.andWhere(
        '(LOWER(furniture.name) LIKE :search OR LOWER(furniture.description) LIKE :search)',
        { search: `%${query.search.toLowerCase()}%` },
      );
    }

    if (query.featured === 'true') {
      qb.andWhere('furniture.isFeatured = :isFeatured', { isFeatured: true });
    }

    qb.orderBy('furniture.createdAt', 'DESC');

    return qb.getMany();
  }

  async findOne(id: string) {
    const furniture = await this.furnitureRepository.findOne({
      where: { id },
      relations: ['category'],
    });
    if (!furniture) {
      throw new NotFoundException('Furniture not found');
    }
    return furniture;
  }
}
