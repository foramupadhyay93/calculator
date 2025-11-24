import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalculatorComponent } from './calculator/calculator.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CalculatorComponent],
  template: `
    <div class="app-container">
      <h1 class="app-title">Calculator</h1>
      <app-calculator></app-calculator>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px;
    }

    .app-title {
      color: #ffffff;
      font-size: 2.5rem;
      font-weight: 300;
      margin-bottom: 30px;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    @media (max-width: 480px) {
      .app-title {
        font-size: 2rem;
        margin-bottom: 20px;
      }
    }
  `]
})
export class AppComponent {
  title = 'Calculator';
}

