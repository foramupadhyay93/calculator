import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.scss']
})
export class CalculatorComponent {
  display: string = '0';
  previousValue: number | null = null;
  operation: string | null = null;
  waitingForNewValue: boolean = false;

  /**
   * Handles number button clicks
   */
  inputNumber(num: string): void {
    if (this.waitingForNewValue) {
      this.display = num;
      this.waitingForNewValue = false;
    } else {
      this.display = this.display === '0' ? num : this.display + num;
    }
  }

  /**
   * Handles decimal point input
   */
  inputDecimal(): void {
    if (this.waitingForNewValue) {
      this.display = '0.';
      this.waitingForNewValue = false;
    } else if (this.display.indexOf('.') === -1) {
      this.display += '.';
    }
  }

  /**
   * Handles operator button clicks
   */
  performOperation(op: string): void {
    const inputValue = parseFloat(this.display);

    if (this.previousValue === null) {
      this.previousValue = inputValue;
    } else if (this.operation) {
      const result = this.calculate(this.previousValue, inputValue, this.operation);
      this.display = String(result);
      this.previousValue = result;
    }

    this.waitingForNewValue = true;
    this.operation = op;
  }

  /**
   * Performs the actual calculation
   */
  private calculate(firstValue: number, secondValue: number, operation: string): number {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return secondValue !== 0 ? firstValue / secondValue : 0;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  }

  /**
   * Handles equals button click
   */
  calculateResult(): void {
    if (this.previousValue !== null && this.operation) {
      const inputValue = parseFloat(this.display);
      const result = this.calculate(this.previousValue, inputValue, this.operation);
      this.display = String(result);
      this.previousValue = null;
      this.operation = null;
      this.waitingForNewValue = true;
    }
  }

  /**
   * Clears the calculator
   */
  clear(): void {
    this.display = '0';
    this.previousValue = null;
    this.operation = null;
    this.waitingForNewValue = false;
  }

  /**
   * Clears the last entry
   */
  clearEntry(): void {
    this.display = '0';
    this.waitingForNewValue = false;
  }

  /**
   * Handles backspace
   */
  backspace(): void {
    if (this.display.length > 1) {
      this.display = this.display.slice(0, -1);
    } else {
      this.display = '0';
    }
  }
}


