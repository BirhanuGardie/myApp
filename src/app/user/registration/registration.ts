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
import { Auth } from '../../shared/services/auth';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,FirstkeyPipe],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class RegistrationComponent {    

  private fb = inject(FormBuilder); 
  private service: Auth = inject(Auth);   
  private toastr:ToastrService = inject(ToastrService);      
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
    if (this.form.valid){
     this.service.createUser(this.form.value)
     .subscribe({
      next:(res:any)=>{
        if(res.succeeded){
          this.form.reset();
          this.isSubmitted = false;
          this.toastr.success('New User Created','Registration Successful');
        }
        else
        console.log('response:', res);
      },
      error:err=>{console.log(err)}
     });
    }
  }
   hasDisplayableError(controlName: string): boolean {
    const control = this.form.get(controlName);
    if (!control) return false;
  return control.invalid && (this.isSubmitted || control.touched);
    }
}