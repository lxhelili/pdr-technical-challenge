import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { debounceTime, finalize, Subject, takeUntil } from 'rxjs';
import {
  CreateUserDto,
  CreateUserSchema,
  isFieldRequiredForRole,
  UserRole,
} from '@pdr-cloud-challenge/shared';
import { UserService } from '../../services/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserFormComponent implements OnInit, OnDestroy {
  @Output() userCreated = new EventEmitter<void>();
  userForm!: FormGroup;
  submitting = false;
  zodValid = false;
  selectedRole: UserRole | '' = '';

  private readonly destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.validateWithSharedSchema();
    this.setupFormSubscriptions();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onRoleChange(): void {
    this.selectedRole = this.userForm.get('role')?.value ?? '';
    this.validateWithSharedSchema();
  }

  onSubmit(): void {
    if (!this.zodValid) return;
    this.submitForm();
  }

  resetForm(): void {
    this.userForm.reset({
      role: '',
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      birthDate: '',
    });
    this.selectedRole = '';
    this.cdr.markForCheck();
  }

  hasError(fieldName: string): boolean {
    const control = this.userForm.get(fieldName);
    return !!control?.errors?.['zodError'];
  }

  getErrorMessage(fieldName: string): string {
    const control = this.userForm.get(fieldName);
    return control?.errors?.['message'] || '';
  }

  isFieldRequired(fieldName: string): boolean {
    return this.selectedRole
      ? isFieldRequiredForRole(fieldName, this.selectedRole)
      : false;
  }

  getCurrentDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  private initializeForm(): void {
    this.userForm = this.fb.group({
      firstName: [''],
      lastName: [''],
      email: [''],
      role: [''],
      phoneNumber: [''],
      birthDate: [''],
    });
  }

  private setupFormSubscriptions(): void {
    this.userForm.valueChanges
      .pipe(takeUntil(this.destroy$), debounceTime(120))
      .subscribe(() => this.validateWithSharedSchema());
  }

  private clearZodErrorsOnly(): void {
    Object.keys(this.userForm.controls).forEach((key) => {
      const control = this.userForm.get(key);
      if (control?.errors?.['zodError']) {
        this.removeZodError(control);
        control.updateValueAndValidity({ emitEvent: false, onlySelf: true });
      }
    });
  }

  private validateWithSharedSchema(): void {
    const cleaned = this.cleanFormValue(this.userForm.value);
    if (!cleaned.role) {
      this.zodValid = false;
      this.clearZodErrorsOnly();
      return;
    }
    this.clearZodErrorsOnly();

    const result = CreateUserSchema.safeParse(cleaned);

    if (result.success) {
      this.zodValid = true;
      return;
    }

    this.zodValid = false;
    result.error.errors.forEach((err: any) => {
      const field = err.path[0];
      const control = this.userForm.get(field);
      if (control) this.setZodError(control, err.message);
    });
  }

  private cleanFormValue(formValue: any): CreateUserDto {
    const cleaned = { ...formValue };

    if (!cleaned.phoneNumber?.trim()) {
      delete cleaned.phoneNumber;
    }
    if (!cleaned.birthDate?.trim()) {
      delete cleaned.birthDate;
    }

    return cleaned;
  }

  private removeZodError(control: any): void {
    if (!control.errors) return;
    const { zodError, message, ...other } = control.errors;
    control.setErrors(Object.keys(other).length ? other : null);
  }

  private setZodError(control: any, message: string): void {
    control.setErrors({ ...(control.errors || {}), zodError: true, message });
  }

  private submitForm(): void {
    this.submitting = true;
    const userData = this.cleanFormValue(this.userForm.value);

    this.userService
      .createUser(userData)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.submitting = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (user) => {
          this.handleSubmitSuccess(user);
        },
        error: (error) => {
          this.handleSubmitError(error);
        },
      });
  }

  private handleSubmitSuccess(user: any): void {
    this.showSuccessMessage(user);
    this.resetForm();
    this.userCreated.emit();
    this.submitting = false;
  }

  private handleSubmitError(error: any): void {
    const errorMessage =
      error.error?.message || 'Failed to create user. Please try again.';
    this.showErrorMessage(errorMessage);
  }

  private showSuccessMessage(user: any): void {
    this.snackBar.open(
      `User ${user.firstName} ${user.lastName} created successfully!`,
      'Close',
      {
        duration: 5000,
        panelClass: ['success-snackbar'],
      }
    );
  }

  private showErrorMessage(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      panelClass: ['error-snackbar'],
    });
  }
}
