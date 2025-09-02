import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { LoginForm } from './components/login-form/login-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,CommonModule,LoginForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('test-form');
}
