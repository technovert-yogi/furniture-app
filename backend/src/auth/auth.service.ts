import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.userRepository.findOne({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const user = this.userRepository.create({
      fullName: dto.fullName,
      email: dto.email,
      password: hashedPassword,
    });
    await this.userRepository.save(user);

    return { message: 'Registration successful' };
  }

  async login(dto: LoginDto) {
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const payload = { sub: user.id, email: user.email };
    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        avatarUrl: user.avatarUrl,
      },
    };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
    });
    if (!user) {
      // Return success even if user doesn't exist (security best practice)
      return { message: 'If the email exists, a reset code has been sent' };
    }

    // Generate a 6-digit code
    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date();
    expiry.setMinutes(expiry.getMinutes() + 15); // 15 min expiry

    user.resetCode = resetCode;
    user.resetCodeExpiry = expiry;
    await this.userRepository.save(user);

    // In localhost/dev, log the code to console
    console.log(`\n========================================`);
    console.log(`  PASSWORD RESET CODE for ${dto.email}`);
    console.log(`  Code: ${resetCode}`);
    console.log(`  Expires: ${expiry.toISOString()}`);
    console.log(`========================================\n`);

    return { message: 'If the email exists, a reset code has been sent' };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const user = await this.userRepository.findOne({
      where: { email: dto.email },
    });
    if (!user || !user.resetCode) {
      throw new BadRequestException('Invalid reset request');
    }

    if (user.resetCode !== dto.code) {
      throw new BadRequestException('Invalid reset code');
    }

    if (user.resetCodeExpiry && new Date() > user.resetCodeExpiry) {
      throw new BadRequestException('Reset code has expired');
    }

    user.password = await bcrypt.hash(dto.newPassword, 10);
    user.resetCode = null as any;
    user.resetCodeExpiry = null as any;
    await this.userRepository.save(user);

    return { message: 'Password has been reset successfully' };
  }
}
