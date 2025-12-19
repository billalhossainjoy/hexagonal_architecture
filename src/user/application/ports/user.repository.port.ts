import { User } from '../../domain/entities/user.entity';

export abstract class UserRepositoryPort {
  abstract save(user: User): Promise<User> | User;
  abstract findById(id: string): Promise<User | null> | User | null;
  abstract findByEmail(email: string): Promise<User | null> | User | null;
  abstract findAll(): Promise<User[]> | User[];
  abstract delete(id: string): Promise<void> | void;
}

export const User_Repository = Symbol('UserRepository');
