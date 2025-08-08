import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-smiley',
  imports: [],
  template: `<p>smiley works!</p>`,
  styleUrls: ['./smiley.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmileyComponent {}
