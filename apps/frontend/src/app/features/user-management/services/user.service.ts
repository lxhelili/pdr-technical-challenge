import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  CreateUserDto,
  CreateUserSchema,
  PaginatedUsersResponse,
  SearchParams,
  SearchParamsSchema,
  User,
} from '@pdr-cloud-challenge/shared';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getUsers(params: SearchParams): Observable<PaginatedUsersResponse> {
    const validatedParams = SearchParamsSchema.parse(params);

    return this.http.get<PaginatedUsersResponse>(`${this.apiUrl}/users`, {
      params: validatedParams,
    });
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users/${id}`);
  }

  createUser(user: CreateUserDto): Observable<User> {
    const validatedUser = CreateUserSchema.parse(user);
    return this.http.post<User>(`${this.apiUrl}/users`, validatedUser);
  }
}
