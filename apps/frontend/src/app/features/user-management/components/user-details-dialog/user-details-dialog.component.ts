import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { User } from '@pdr-cloud-challenge/shared';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-details-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatChipsModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './user-details-dialog.component.html',
  styleUrls: ['./user-details-dialog.component.scss'],
})
export class UserDetailsDialogComponent implements OnInit {
  user: User | null = null;
  loading = false;
  error: string | null = null;

  constructor(
    private userService: UserService,
    private dialogRef: MatDialogRef<UserDetailsDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { userId: number }
  ) {}

  ngOnInit(): void {
    this.loadUserDetails();
  }

  loadUserDetails(): void {
    this.loading = true;
    this.error = null;

    this.userService.getUserById(this.data.userId).subscribe({
      next: (user) => {
        this.user = user;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load user details.';
        this.loading = false;
      },
    });
  }

  getRoleDescription(role: string): string {
    switch (role) {
      case 'admin':
        return 'Administrators have full access to the system and can perform all operations. They must provide both a phone number and birth date for security purposes.';
      case 'editor':
        return 'Editors can manage content and perform most operations. They must provide a phone number for contact purposes.';
      case 'viewer':
        return 'Viewers have read-only access to the system. No additional contact information is required.';
      default:
        return 'Unknown role with undefined permissions.';
    }
  }

  closeDialog(): void {
    this.dialogRef.close();
  }
}
