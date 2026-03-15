import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from 'src/app/material.module';
import { Role } from 'src/app/shared/Enum/role';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-side-login',
  standalone: true,
  imports: [RouterModule, MaterialModule, FormsModule, ReactiveFormsModule, CommonModule],
  styleUrl: './side-login.component.scss',
  templateUrl: './side-login.component.html',
})
export class AppSideLoginComponent {
  Role = Role; 
  selectedRole: Role = Role.Traveler;
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  selectRole(role: Role) {
    this.selectedRole = role;
    this.loginForm.reset();
  }

  login() {
    if (this.loginForm.invalid) return;

    switch (this.selectedRole) {
      case Role.Traveler:
        this.router.navigate(['/guest/dashboard']);
        break;
      case Role.Agency:
        this.router.navigate(['/agency/review']);
        break;
      case Role.Admin:
        this.router.navigate(['/admin/dashboard']);
        break;
    }
  }

  get emailPlaceholder(): string {
    switch (this.selectedRole) {
      case Role.Traveler:
        return 'Traveler@example.com';
      case Role.Agency:
        return 'expert@agency.com';
      case Role.Admin:
        return 'admin@travella.com';
      default:
        return '';
    }
  }

  get roleIcon(): string {
    switch (this.selectedRole) {
      case Role.Traveler:
        return 'flight';
      case Role.Agency:
        return 'business_center';
      case Role.Admin:
        return 'admin_panel_settings';
      default:
        return 'flight';
    }
  }

  get roleLabel(): string {
    return Role[this.selectedRole];
  }
}
