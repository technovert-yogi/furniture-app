import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import { Furniture } from '../furniture/furniture.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ length: 500 })
  imageUrl: string;

  @OneToMany(() => Furniture, (furniture) => furniture.category)
  furniture: Furniture[];
}
