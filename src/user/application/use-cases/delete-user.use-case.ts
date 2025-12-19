import { Inject, NotFoundException } from '@nestjs/common';
import {
  User_Repository,
  UserRepositoryPort,
} from '../ports/user.repository.port';

export class DeleteUserUseCase {
  constructor(
    @Inject(User_Repository)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(id: string) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('user not found');
    }
    return this.userRepository.delete(id);
  }
}
