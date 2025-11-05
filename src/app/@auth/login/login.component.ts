import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../@core/services/auth.service';
import { InputComponent } from "../../@shared/form-fields/input/input.component";
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, InputComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  })

  onLogin(): void {
    if (this.form.valid) {
      this.authService.login(this.form.getRawValue());
    } else {
      this.form.markAllAsTouched();
    }
  }
}
