import { Component, inject, Input, Output, EventEmitter } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { RouterModule } from '@angular/router';
    import { MatToolbarModule } from '@angular/material/toolbar';
    import { MatButtonModule } from '@angular/material/button';
    import { MatIconModule } from '@angular/material/icon';
    import { MatMenuModule } from '@angular/material/menu';
    import { MatDividerModule } from '@angular/material/divider';
    import { AuthService } from '../../services/auth.service';

    @Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule, RouterModule, MatToolbarModule, MatButtonModule, MatIconModule, MatMenuModule, MatDividerModule],
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.css'
    })
    export class NavbarComponent {
    @Input() sidenavOpened = true;
    @Output() toggleSidenav = new EventEmitter<void>();
    auth = inject(AuthService);
    get user() { return this.auth.getUser(); }
    }
    