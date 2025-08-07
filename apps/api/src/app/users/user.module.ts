import { Module } from '@nestjs/common';
import { UserService } from './services/user.service';
import { UserStorageService } from './services/user-storage.service';
import { UserController } from './user.controller';

@Module({
  imports: [],
  controllers: [UserController],
  providers: [UserService, UserStorageService],
})
export class UserModule {}
