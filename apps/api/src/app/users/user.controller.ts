import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Logger,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UsePipes,
} from '@nestjs/common';
import { UserService } from './services/user.service';
import {
  CreateUserDto,
  CreateUserSchema,
  PaginatedUsersResponse,
  SearchParams,
  SearchParamsSchema,
  User,
} from '@pdr-cloud-challenge/shared';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';

@Controller('users')
export class UserController {
  private readonly logger = new Logger(UserController.name);
  constructor(private readonly userService: UserService) {}

  @Get()
  @UsePipes(new ZodValidationPipe(SearchParamsSchema))
  async getUsers(
    @Query() queryParams: SearchParams
  ): Promise<PaginatedUsersResponse> {
    this.logger.log(
      `Fetching users with params: ${JSON.stringify(queryParams)}`
    );
    return this.userService.getUsers(queryParams);
  }

  @Get(':id')
  async getUserById(@Param('id', ParseIntPipe) id: number): Promise<User> {
    this.logger.log(`Fetching user with ID: ${id}`);
    return this.userService.getUserById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UsePipes(new ZodValidationPipe(CreateUserSchema))
  async createUser(@Body() user: CreateUserDto): Promise<User> {
    this.logger.log(`Creating user with data: ${JSON.stringify(user)}`);
    return this.userService.createUser(user);
  }
}
