import { Component, inject } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
    import { MatCardModule } from '@angular/material/card';
    import { MatFormFieldModule } from '@angular/material/form-field';
    import { MatInputModule } from '@angular/material/input';
    import { MatButtonModule } from '@angular/material/button';
    import { MatIconModule } from '@angular/material/icon';
    import { MatDividerModule } from '@angular/material/divider';
    import { MatTabsModule } from '@angular/material/tabs';
    import { AuthService } from '../../services/auth.service';
    import { ToastService } from '../../services/toast.service';

    @Component({
    selector: 'app-settings',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatDividerModule, MatTabsModule],
    templateUrl: './settings.component.html',
    styleUrl: './settings.component.css'
    })
    export class SettingsComponent {
    auth = inject(AuthService);
    private toast = inject(ToastService);
    private fb = inject(FormBuilder);

    get user() { return this.auth.getUser(); }

    profileForm = this.fb.group({
      fullName: [this.user?.fullName || '', [Validators.required]],
      email: [this.user?.email || '', [Validators.required, Validators.email]],
      location: [this.user?.location || '', Validators.required]
    });

    passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    });

    saveProfile(): void { this.toast.info('Profile update requires backend integration.'); }
    changePassword(): void { this.toast.info('Password change requires backend integration.'); }
    }
    