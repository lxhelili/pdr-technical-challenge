import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-face',
  standalone: true,
  imports: [],
  templateUrl: './face.component.html',
  styleUrls: ['./face.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaceComponent {}
