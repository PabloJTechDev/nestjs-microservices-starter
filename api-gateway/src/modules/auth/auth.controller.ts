import {
  Controller,
  Post,
  Get,
  Body,
  Inject,
  UseGuards,
  Req,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(@Inject('AUTH_SERVICE') private readonly authClient: ClientProxy) {}

  @Post('register')
  async register(@Body() data: { email: string; password: string; name: string }) {
    return firstValueFrom(this.authClient.send('REGISTER', data));
  }

  @Post('login')
  async login(@Body() data: { email: string; password: string }) {
    return firstValueFrom(this.authClient.send('LOGIN', data));
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getProfile(@Req() req: any) {
    return firstValueFrom(
      this.authClient.send('GET_PROFILE', { userId: req.user.sub }),
    );
  }
}
