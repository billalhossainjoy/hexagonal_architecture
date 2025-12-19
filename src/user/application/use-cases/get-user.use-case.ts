import {
  User_Repository,
  type UserRepositoryPort,
} from '../ports/user.repository.port';
import { Inject } from '@nestjs/common';

export class GetUserUseCase {
  constructor(
    @Inject(User_Repository)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(id: string) {
    return this.userRepository.findById(id);
  }
}
