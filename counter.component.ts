import { Component } from '@angular/core';
@Component({
  selector: 'app-counter',
  template: `<button (click)="inc()">Count: {{ count }}</button>`
})
export class CounterComponent {
  count = 0;
  inc() { this.count++; }
}
