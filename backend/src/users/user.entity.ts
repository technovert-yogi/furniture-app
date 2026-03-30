import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ContactInquiry } from '../contact/contact-inquiry.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  fullName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true, length: 500 })
  avatarUrl: string;

  @Column({ nullable: true })
  resetCode: string;

  @Column({ nullable: true, type: 'timestamp' })
  resetCodeExpiry: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => ContactInquiry, (inquiry) => inquiry.user)
  inquiries: ContactInquiry[];
}
