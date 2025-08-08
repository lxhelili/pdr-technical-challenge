import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-user-management',
  imports: [],
  template: `<p>user-management works!</p>`,
  styleUrls: ['./user-management.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserManagementComponent {}
