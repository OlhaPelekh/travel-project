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
  selector: 'app-signup',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    CommonModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class SignUp {
  signUpForm: FormGroup;
  hidePassword = true;
  errorMessage = '';
  successMessage = '';

  constructor(private router: Router, private fb: FormBuilder, private authService: AuthService) {
    this.signUpForm = this.fb.group({
      lastName: ['', Validators.required],
      firstName: ['', Validators.required],
      middleName: ['', Validators.required],
      address: ['', Validators.required],  
      phone: ['', [Validators.required, Validators.pattern('^\\+[1-9]\\d{11}$')]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  public navigateToSignIn(): void {
    this.router.navigate(['signin']);
  }

  onSubmit() {
    if (this.signUpForm.invalid) return;

    const formData = { ...this.signUpForm.value, role: 'user' };

    this.authService.register(formData).subscribe({
      next: (response) => {
        if (response.success) {
          this.successMessage = 'Registration successful! Please sign in.';
          this.errorMessage = '';
          this.signUpForm.reset();
          setTimeout(() => {
            this.router.navigate(['/signin']);
          }, 2000);
        }
      },
      error: (err) => {
        console.error('Registration error:', err);
        this.errorMessage = err.error?.message || 'Registration failed. Please try again.';
        this.successMessage = '';
      }
    });
  }
}
