import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern('CREATE_USER')
  create(@Payload() data: CreateUserDto) {
    return this.usersService.create(data);
  }

  @MessagePattern('FIND_ALL_USERS')
  findAll() {
    return this.usersService.findAll();
  }

  @MessagePattern('FIND_USER')
  findById(@Payload() data: { id: string }) {
    return this.usersService.findById(data.id);
  }

  @MessagePattern('FIND_USER_BY_EMAIL')
  findByEmail(@Payload() data: { email: string }) {
    return this.usersService.findByEmail(data.email);
  }

  @MessagePattern('UPDATE_USER')
  update(@Payload() data: { id: string } & UpdateUserDto) {
    const { id, ...updateData } = data;
    return this.usersService.update(id, updateData);
  }

  @MessagePattern('DELETE_USER')
  delete(@Payload() data: { id: string }) {
    return this.usersService.delete(data.id);
  }
}
