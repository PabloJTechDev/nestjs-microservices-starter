import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @MessagePattern('REGISTER')
  register(@Payload() data: RegisterDto) {
    return this.authService.register(data);
  }

  @MessagePattern('LOGIN')
  login(@Payload() data: LoginDto) {
    return this.authService.login(data);
  }

  @MessagePattern('VALIDATE_TOKEN')
  validateToken(@Payload() data: { token: string }) {
    return this.authService.validateToken(data.token);
  }

  @MessagePattern('GET_PROFILE')
  getProfile(@Payload() data: { userId: string }) {
    return this.authService.getProfile(data.userId);
  }
}
