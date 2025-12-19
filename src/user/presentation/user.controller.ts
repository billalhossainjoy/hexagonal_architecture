import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateUserUseCase } from '../application/use-cases/create-user.use-case';
import { CreateUserDto } from '../dtos/create-user.dto';
import { GetUserUseCase } from '../application/use-cases/get-user.use-case';
import { ListUsersUseCase } from '../application/use-cases/list-users.use-case';
import { DeleteUserUseCase } from '../application/use-cases/delete-user.use-case';
import { UpdateUserUseCase } from '../application/use-cases/update-user.use-case';
import { UpdateUserDto } from '../dtos/update-user.dto';

@Controller('user')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUserUseCase: GetUserUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
    private readonly listUsersUseCase: ListUsersUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase,
  ) {}

  @Post()
  async createUser(@Body() body: CreateUserDto) {
    const user = await this.createUserUseCase.execute(body);

    return {
      message: 'User created successfully',
      user,
    };
  }

  @Get(':id')
  async getUserById(@Param('id') id: string) {
    return this.getUserUseCase.execute(id);
  }

  @Put(':id')
  async updateUserById(@Param('id') id: string, @Body() dto: UpdateUserDto) {
    console.log(dto);
    return this.updateUserUseCase.execute(id, dto);
  }

  @Get()
  async getAllUsers() {
    return this.listUsersUseCase.execute();
  }

  @Delete(':id')
  async deleteUserById(@Param('id') id: string) {
    await this.deleteUserUseCase.execute(id);
    return { message: 'User deleted successfully' };
  }
}
