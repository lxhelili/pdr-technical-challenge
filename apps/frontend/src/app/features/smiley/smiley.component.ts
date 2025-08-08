import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { FaceComponent } from './face/face.component';

@Component({
  selector: 'app-smiley',
  imports: [MatCardModule, MatIconModule, FaceComponent],
  standalone: true,
  templateUrl: './smiley.component.html',
  styleUrls: ['./smiley.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmileyComponent {}
