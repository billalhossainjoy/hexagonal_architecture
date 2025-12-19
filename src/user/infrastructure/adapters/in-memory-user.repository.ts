import { Injectable } from '@nestjs/common';
import { User } from '../../domain/entities/user.entity';
import { UserRepositoryPort } from '../../application/ports/user.repository.port';

@Injectable()
export class InMemoryUserRepository implements UserRepositoryPort {
  private readonly users: Map<string, User> = new Map();

  save(user: User) {
    this.users.set(user.getId().getValue(), user);
    return user;
  }

  findById(id: string) {
    return this.users.get(id) ?? null;
  }

  findByEmail(email: string): Promise<User | null> | User | null {
    const users = Array.from(this.users.values());

    return users.find((user) => user.getEmail().getValue() === email) ?? null;
  }

  findAll(): Promise<User[]> | User[] {
    return Array.from(this.users.values());
  }

  delete(id: string) {
    this.users.delete(id);
  }
}
