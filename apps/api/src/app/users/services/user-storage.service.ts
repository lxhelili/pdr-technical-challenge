import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { join } from 'path';
import { User, UserSchema } from '@pdr-cloud-challenge/shared';
import { promises as fs } from 'fs';

interface WriteOperation {
  operation: () => Promise<void>;
  resolve: (value: any) => void;
  reject: (error: any) => void;
}
@Injectable()
export class UserStorageService {
  private readonly logger = new Logger(UserStorageService.name);
  private readonly userFilePath = join(process.cwd(), 'data', 'users.json');
  private writeQueue: WriteOperation[] = [];
  private isProcessingQueue = false;

  async loadUsers(): Promise<User[]> {
    try {
      const data = await fs.readFile(this.userFilePath, 'utf-8');
      const rawUsers = JSON.parse(data);
      return this.validateExistingUser(rawUsers);
    } catch (error) {
      if (this.isFileNotFoundError(error)) {
        this.logger.log(
          `Users file not found. Initializing with an empty array.`
        );
        return [];
      }
      throw new BadRequestException('Failed to load users data');
    }
  }

  async saveUsers(users: User[]): Promise<void> {
    return new Promise((resolve, reject) => {
      const operation = async () => {
        try {
          await this.persistUsers(users);
          resolve(undefined);
        } catch (error) {
          reject(error);
        }
      };

      this.writeQueue.push({ operation, resolve, reject });
      this.processWriteQueue();
    });
  }

  private async persistUsers(users: User[]): Promise<void> {
    try {
      const dataDir = join(process.cwd(), 'data');
      await fs.mkdir(dataDir, { recursive: true });

      const tempFile = `${this.userFilePath}.tmp`;
      await fs.writeFile(tempFile, JSON.stringify(users, null, 2), 'utf-8');
      await fs.rename(tempFile, this.userFilePath);
      this.logger.log(`Persisted ${users.length} users to file.`);
    } catch (error) {
      throw new BadRequestException('Failed to perssist user data');
    }
  }

  private async processWriteQueue(): Promise<void> {
    if (this.isProcessingQueue || this.writeQueue.length === 0) {
      return;
    }

    this.isProcessingQueue = true;
    while (this.writeQueue.length > 0) {
      const { operation } = this.writeQueue.shift()!;
      try {
        await operation();
      } catch (error) {
        this.logger.error(`Failed to process write operation: ${error}`);
      }
    }
    this.isProcessingQueue = false;
  }

  private validateExistingUser(rawUsers: any[]): User[] {
    const validUsers: User[] = [];
    let skippedCount = 0;
    for (const rawUser of rawUsers) {
      try {
        const validUser = UserSchema.parse(rawUser);
        validUsers.push(validUser);
      } catch (error) {
        skippedCount++;
        this.logger.warn(
          `Skipping invalid user: ${JSON.stringify(rawUser)}. Error: ${error}`
        );
      }
    }
    if (skippedCount > 0) {
      this.logger.warn(
        `Loadded ${validUsers.length} valid users from storage, skipped ${skippedCount} invalid users.`
      );
    } else {
      this.logger.log(`Loaded ${validUsers.length} valid users from storage.`);
    }
    return validUsers;
  }

  private isFileNotFoundError(error: unknown): boolean {
    return (
      error !== null &&
      typeof error === 'object' &&
      'code' in error &&
      (error as { code: string }).code === 'ENOENT'
    );
  }
}
