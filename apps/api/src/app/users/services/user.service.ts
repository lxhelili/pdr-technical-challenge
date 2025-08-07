import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import {
  CreateUserDto,
  PaginatedUsersResponse,
  SearchParams,
  User,
} from '@pdr-cloud-challenge/shared';
import { UserStorageService } from './user-storage.service';

@Injectable()
export class UserService implements OnModuleInit {
  private readonly logger = new Logger(UserService.name);
  private users: User[] = [];
  private isInitialized = false;

  constructor(private readonly userStorage: UserStorageService) {}

  async onModuleInit() {
    await this.initializeUsers();
  }

  async getUsers(params: SearchParams): Promise<PaginatedUsersResponse> {
    await this.ensureInitialized();
    const filteredUsers = this.filterUsers(params.search);
    const paginatedUsers = this.paginateUsers(filteredUsers, params);
    return {
      users: paginatedUsers,
      total: filteredUsers.length,
      page: params.page,
      limit: params.limit,
    };
  }

  async getUserById(id: number): Promise<User> {
    await this.ensureInitialized();
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async createUser(user: CreateUserDto): Promise<User> {
    await this.ensureInitialized();
    const existingUser = this.users.find((u) => u.email === user.email);
    if (existingUser) {
      throw new ConflictException(
        `User with email ${user.email} already exists`
      );
    }
    const newUser = this.createUserRecord(user);
    this.users.push(newUser);
    await this.userStorage.saveUsers(this.users);
    this.logger.log(`User created with ID ${newUser.id}`);
    return newUser;
  }

  private async initializeUsers(): Promise<void> {
    try {
      this.logger.log('Initializing users from storage...');
      this.users = await this.userStorage.loadUsers();
      this.isInitialized = true;
      this.logger.log(
        `User module initialized with ${this.users.length} users.`
      );
    } catch (error) {
      this.logger.error('Failed to initialize user module', error);
      this.users = [];
      this.isInitialized = false;
    }
  }

  private filterUsers(search?: string): User[] {
    if (!search) return [...this.users];
    const searchTerm = search.toLowerCase();
    return this.users.filter((user) => {
      const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
      return (
        fullName.includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm)
      );
    });
  }

  private paginateUsers(users: User[], params: SearchParams): User[] {
    const { page, limit } = params;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    return users.slice(startIndex, endIndex);
  }

  private createUserRecord(user: CreateUserDto): User {
    const newUserId =
      this.users.length > 0
        ? Math.max(...this.users.map((user) => user.id)) + 1
        : 1;
    return {
      id: newUserId,
      ...user,
    };
  }

  private async ensureInitialized(): Promise<void> {
    if (!this.isInitialized) {
      await this.initializeUsers();
    }
  }
}
