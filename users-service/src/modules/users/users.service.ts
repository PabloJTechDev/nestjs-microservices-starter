import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { v4 as uuidv4 } from 'uuid';
import { User } from './interfaces/user.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private readonly users = new Map<string, User>();

  create(data: CreateUserDto): Omit<User, 'password'> {
    const existingUser = this.findByEmailInternal(data.email);
    if (existingUser) {
      throw new RpcException('User with this email already exists');
    }

    const user: User = {
      id: uuidv4(),
      email: data.email,
      name: data.name,
      password: data.password,
      createdAt: new Date(),
    };

    this.users.set(user.id, user);
    const { password, ...result } = user;
    return result;
  }

  findAll(): Omit<User, 'password'>[] {
    return Array.from(this.users.values()).map(({ password, ...user }) => user);
  }

  findById(id: string): Omit<User, 'password'> {
    const user = this.users.get(id);
    if (!user) {
      throw new RpcException('User not found');
    }
    const { password, ...result } = user;
    return result;
  }

  findByEmail(email: string): User | null {
    return this.findByEmailInternal(email);
  }

  update(id: string, data: UpdateUserDto): Omit<User, 'password'> {
    const user = this.users.get(id);
    if (!user) {
      throw new RpcException('User not found');
    }

    const updated: User = { ...user, ...data };
    this.users.set(id, updated);
    const { password, ...result } = updated;
    return result;
  }

  delete(id: string): { deleted: boolean } {
    const exists = this.users.has(id);
    if (!exists) {
      throw new RpcException('User not found');
    }
    this.users.delete(id);
    return { deleted: true };
  }

  private findByEmailInternal(email: string): User | null {
    for (const user of this.users.values()) {
      if (user.email === email) {
        return user;
      }
    }
    return null;
  }
}
