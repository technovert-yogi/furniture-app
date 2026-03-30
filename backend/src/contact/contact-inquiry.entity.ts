import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Furniture } from '../furniture/furniture.entity';

@Entity('contact_inquiries')
export class ContactInquiry {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @ManyToOne(() => User, (user) => user.inquiries)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ nullable: true })
  furnitureId: string;

  @ManyToOne(() => Furniture, { nullable: true })
  @JoinColumn({ name: 'furnitureId' })
  furniture: Furniture;

  @Column({ type: 'text' })
  message: string;

  @CreateDateColumn()
  createdAt: Date;
}
