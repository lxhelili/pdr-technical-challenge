import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {
  MatPaginator,
  MatPaginatorModule,
  PageEvent,
} from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import {
  PaginatedUsersResponse,
  SearchParams,
  User,
} from '@pdr-cloud-challenge/shared';
import { debounceTime, distinctUntilChanged, Subject, takeUntil } from 'rxjs';
import { UserService } from '../../services/user.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserDetailsDialogComponent } from '../user-details-dialog/user-details-dialog.component';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatCardModule,
    MatChipsModule,
    MatTooltipModule,
  ],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent implements OnInit, OnDestroy {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns: string[] = ['id', 'name', 'email', 'role', 'actions'];
  dataSource = new MatTableDataSource<User>([]);

  searchTerm = '';
  loading = false;
  userResponse: PaginatedUsersResponse | null = null;
  currentPage = 1;
  pageSize = 25;

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  constructor(
    private userService: UserService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {
    this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((searchTerm) => {
        this.performSearch();
      });
  }

  ngOnInit() {
    this.loadUsers();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  loadUsers() {
    this.loading = true;
    const params: SearchParams = {
      page: this.currentPage,
      limit: this.pageSize,
      search: this.searchTerm,
    };
    this.userService.getUsers(params).subscribe({
      next: (response) => {
        this.userResponse = response;
        this.dataSource.data = response.users;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.showError(error.message || 'Failed to load users');
        this.loading = false;
        this.cdr.markForCheck();
      },
    });
  }
  onSearchInput(): void {
    this.searchSubject.next(this.searchTerm);
  }

  performSearch(): void {
    this.currentPage = 1;
    this.loadUsers();
  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.loadUsers();
  }
  clearSearch(): void {
    this.searchTerm = '';
    this.currentPage = 1;
    this.loadUsers();
  }

  viewUserDetails(user: User): void {
    const dialogRef = this.dialog.open(UserDetailsDialogComponent, {
      width: '620px',
      data: { userId: user.id },
      panelClass: 'user-dialog',
    });
  }

  getRoleClass(role: string): string {
    return `${role}-role`;
  }

  getDisplayRange(): string {
    if (!this.userResponse || this.userResponse.users.length === 0) {
      return '0';
    }

    const start = (this.currentPage - 1) * this.pageSize + 1;
    const end = Math.min(
      start + this.userResponse.users.length - 1,
      this.userResponse.total
    );

    return `${start} – ${end}`;
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      panelClass: ['error-snackbar'],
    });
  }
}
