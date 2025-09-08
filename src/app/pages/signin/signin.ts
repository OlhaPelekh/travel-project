import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signin',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    CommonModule
  ],
  templateUrl: './signin.html',
  styleUrl: './signin.css'
})
export class SignIn {
  signinForm: FormGroup;
  errorMessage = '';
  hidePassword = true;

  constructor(private router: Router, private fb: FormBuilder, private authService: AuthService) {
    this.signinForm = this.fb.group({
      email: ['', Validators.required, Validators.email],
      password: ['', Validators.required]
    });
  }

  public navigateToSignUp(): void {
    this.router.navigate(['signup']);
  }

  public onSubmit(): void {
    if (this.signinForm.invalid) return;
    const { email, password } = this.signinForm.getRawValue();
    this.authService.login(email, password).subscribe({
      next: (response) => {
        if (response.success && response.data && response.token) {
          localStorage.setItem('token', response.token);
          this.signinForm.reset();
          this.router.navigate(['/']);
        } else {
          this.errorMessage = 'Login failed. Please try again.';
        }
      },
      error: (err) => {
        console.error('Login error:', err);
        this.errorMessage = err.error?.message || 'An error occurred during login.';
      }
    });
  }
}
