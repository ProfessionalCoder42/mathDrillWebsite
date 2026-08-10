import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

type Category = '' | 'add-subtract' | 'multiply-divide' | 'fractions' | 'algebra';

interface Problem {
  question: string;
  answer: number;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'mathDrillWebsite';

  selectedCategory: Category = '';
  currentProblem: Problem | null = null;

  userAnswer: string | number | null = null;
  feedback: 'correct' | 'incorrect' | null = null;
  score = 0;
  streak = 0;

  // ---- Category entry points ----

  startAdditionSubtraction() {
    this.selectedCategory = 'add-subtract';
    this.resetStats();
    this.generateProblem();
  }

  startMultiplicationDivision() {
    this.selectedCategory = 'multiply-divide';
    this.resetStats();
    this.generateProblem();
  }

  startFractions() {
    this.selectedCategory = 'fractions';
    this.resetStats();
    this.generateProblem();
  }

  startAlgebra() {
    this.selectedCategory = 'algebra';
    this.resetStats();
    this.generateProblem();
  }

  goBack() {
    this.selectedCategory = '';
    this.currentProblem = null;
  }

  private resetStats() {
    this.score = 0;
    this.streak = 0;
  }

  // ---- Problem generation ----

  generateProblem(): void {
    this.feedback = null;
    this.userAnswer = null;

    switch (this.selectedCategory) {
      case 'add-subtract':
        this.currentProblem = this.buildAddSubtract();
        break;
      case 'multiply-divide':
        this.currentProblem = this.buildMultiplyDivide();
        break;
      case 'fractions':
        this.currentProblem = this.buildFraction();
        break;
      case 'algebra':
        this.currentProblem = this.buildAlgebra();
        break;
    }
  }

  private randInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // Randomly picks + or - each time a new problem is generated
  private buildAddSubtract(): Problem {
    const useAddition = Math.random() < 0.5;
    const num1 = this.randInt(1, 100);
    const num2 = this.randInt(1, 100);

    if (useAddition) {
      return { question: `${num1} + ${num2} = ?`, answer: num1 + num2 };
    } else {
      const high = Math.max(num1, num2);
      const low = Math.min(num1, num2);
      return { question: `${high} - ${low} = ?`, answer: high - low };
    }
  }

  // Randomly picks × or ÷ each time a new problem is generated
  private buildMultiplyDivide(): Problem {
    const useMultiplication = Math.random() < 0.5;
    const a = this.randInt(2, 12);
    const b = this.randInt(2, 12);

    if (useMultiplication) {
      return { question: `${a} × ${b} = ?`, answer: a * b };
    } else {
      const product = a * b;
      return { question: `${product} ÷ ${a} = ?`, answer: b };
    }
  }

  // Randomly picks +, -, or × on fractions
  private buildFraction(): Problem {
    const ops = ['+', '-', '×'] as const;
    const op = ops[this.randInt(0, ops.length - 1)];

    const d1 = this.randInt(2, 10);
    const d2 = this.randInt(2, 10);
    const n1 = this.randInt(1, d1 - 1);
    const n2 = this.randInt(1, d2 - 1);

    let result: number;
    if (op === '×') {
      result = (n1 * n2) / (d1 * d2);
    } else {
      const dec1 = n1 / d1;
      const dec2 = n2 / d2;
      result = op === '+' ? dec1 + dec2 : dec1 - dec2;
    }

    return {
      question: `${n1}/${d1} ${op} ${n2}/${d2} = ? (as a decimal, rounded to 2 places)`,
      answer: Math.round(result * 100) / 100
    };
  }

  // Randomly picks a one-step or two-step linear equation
  private buildAlgebra(): Problem {
    const useTwoStep = Math.random() < 0.5;

    if (!useTwoStep) {
      const a = this.randInt(1, 20);
      const x = this.randInt(1, 20);
      const b = x + a;
      return { question: `x + ${a} = ${b}. Solve for x.`, answer: x };
    } else {
      const a = this.randInt(2, 9);
      const x = this.randInt(1, 15);
      const b = this.randInt(1, 20);
      const c = a * x + b;
      return { question: `${a}x + ${b} = ${c}. Solve for x.`, answer: x };
    }
  }

  // ---- Answer checking ----

  checkAnswer(): void {
    if (this.userAnswer === null || this.userAnswer === '' || !this.currentProblem) return;

    const numericAnswer = Number(this.userAnswer);
    const isCorrect = Math.abs(numericAnswer - this.currentProblem.answer) < 0.001;

    this.feedback = isCorrect ? 'correct' : 'incorrect';
    if (isCorrect) {
      this.score++;
      this.streak++;
    } else {
      this.streak = 0;
    }

    setTimeout(() => this.generateProblem(), isCorrect ? 700 : 1400);
  }
}