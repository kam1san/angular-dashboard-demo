import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Dashboard],
  // templateUrl: './app.html',
  template: '<app-dashboard />',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-dashboard-demo');
}
