import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
} from '@angular/core';
import { MatTab, MatTabGroup, MatTabsModule } from '@angular/material/tabs';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserFormComponent } from './components/user-form/user-form.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, MatTabsModule, UserListComponent, UserFormComponent],
  template: `<div class="user-management-container">
    <mat-tab-group mat-stretch-tabs="false" class="main-tabs">
      <mat-tab label="User List">
        <ng-template matTabContent>
          <app-user-list></app-user-list>
        </ng-template>
      </mat-tab>

      <mat-tab label="Create User">
        <ng-template matTabContent>
          <app-user-form></app-user-form>
        </ng-template>
      </mat-tab>
    </mat-tab-group>
  </div>`,
  styleUrls: ['./user-management.component.scss'],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserManagementComponent {}
