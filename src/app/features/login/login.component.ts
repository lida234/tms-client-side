import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'Tms-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
})
export class Login {
  private authService = inject(AuthService);

  username = '';
  password = '';
  error = '';

  async login() {
    try {
      this.error = '';

      await this.authService.login({
        username: this.username,
        password: this.password,
      });

      console.log('Login successful');
    } catch (error) {
      console.error(error);
      this.error = 'Invalid username or password.';
    }
  }
}