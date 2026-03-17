import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FirstkeyPipe } from '../../shared/pipes/firstkey-pipe';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,FirstkeyPipe],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class RegistrationComponent {           
  private fb = inject(FormBuilder);            
   isSubmitted: boolean = false;
  passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (!password || !confirmPassword) {
      return null;
    }

    if (password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true }; 
    }

    confirmPassword.setErrors(null);
    return null;
  };

  form = this.fb.group(
    {
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.pattern(/(?=.*[^a-zA-Z0-9 ])/),
        ],
      ],
      confirmPassword: [''],
    },
    {
      validators: this.passwordMatchValidator, 
    }
  );

  onSubmit() {
    this.isSubmitted = true;
    console.log(this.form.value);
  }
   hasDisplayableError(controlName: string): boolean {
    const control = this.form.get(controlName);
    if (!control) return false;
  return control.invalid && (this.isSubmitted || control.touched);
    }
}