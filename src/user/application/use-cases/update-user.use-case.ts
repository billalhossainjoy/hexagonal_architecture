import { Inject, NotFoundException } from '@nestjs/common';
import {
  User_Repository,
  UserRepositoryPort,
} from '../ports/user.repository.port';
import { UpdateUserDto } from '../../dtos/update-user.dto';

export class UpdateUserUseCase {
  constructor(
    @Inject(User_Repository)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(id: string, dto: UpdateUserDto) {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new NotFoundException('user not found');
    }

    if (dto.name) {
      user.updateName(dto.name);
    }
    if (dto.email) {
      user.updateEmail(dto.email);
    }

    return this.userRepository.save(user);
  }
}
