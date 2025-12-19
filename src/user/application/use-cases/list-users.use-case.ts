import { Inject } from '@nestjs/common';
import {
  User_Repository,
  UserRepositoryPort,
} from '../ports/user.repository.port';

export class ListUsersUseCase {
  constructor(
    @Inject(User_Repository)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute() {
    return this.userRepository.findAll();
  }
}
