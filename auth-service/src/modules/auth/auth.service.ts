import { Injectable, Inject, UnauthorizedException } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { firstValueFrom } from 'rxjs';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @Inject('USERS_SERVICE') private readonly usersClient: ClientProxy,
    private readonly jwtService: JwtService,
  ) {}

  async register(data: RegisterDto) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    try {
      const user = await firstValueFrom(
        this.usersClient.send('CREATE_USER', {
          ...data,
          password: hashedPassword,
        }),
      );

      const token = this.jwtService.sign({
        sub: user.id,
        email: user.email,
      });

      return { user, token };
    } catch (error: any) {
      throw new RpcException(error.message || 'Registration failed');
    }
  }

  async login(data: LoginDto) {
    try {
      const user = await firstValueFrom(
        this.usersClient.send('FIND_USER_BY_EMAIL', { email: data.email }),
      );

      if (!user) {
        throw new RpcException('Invalid credentials');
      }

      const isPasswordValid = await bcrypt.compare(data.password, user.password);

      if (!isPasswordValid) {
        throw new RpcException('Invalid credentials');
      }

      const token = this.jwtService.sign({
        sub: user.id,
        email: user.email,
      });

      const { password, ...userWithoutPassword } = user;
      return { user: userWithoutPassword, token };
    } catch (error: any) {
      if (error instanceof RpcException) throw error;
      throw new RpcException(error.message || 'Login failed');
    }
  }

  async validateToken(token: string) {
    try {
      const payload = this.jwtService.verify(token);
      return payload;
    } catch {
      throw new RpcException('Invalid token');
    }
  }

  async getProfile(userId: string) {
    try {
      const user = await firstValueFrom(
        this.usersClient.send('FIND_USER', { id: userId }),
      );
      return user;
    } catch (error: any) {
      throw new RpcException(error.message || 'User not found');
    }
  }
}
