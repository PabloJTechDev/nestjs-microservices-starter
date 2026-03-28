import {
  Controller,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  Inject,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(@Inject('USERS_SERVICE') private readonly usersClient: ClientProxy) {}

  @Get()
  async findAll() {
    return firstValueFrom(this.usersClient.send('FIND_ALL_USERS', {}));
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return firstValueFrom(this.usersClient.send('FIND_USER', { id }));
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() data: Record<string, any>) {
    return firstValueFrom(this.usersClient.send('UPDATE_USER', { id, ...data }));
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return firstValueFrom(this.usersClient.send('DELETE_USER', { id }));
  }
}
