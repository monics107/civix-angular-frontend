import { Component, signal } from '@angular/core';
    import { RouterOutlet } from '@angular/router';
    import { MatSidenavModule } from '@angular/material/sidenav';
    import { NavbarComponent } from '../navbar/navbar.component';
    import { SidebarComponent } from '../sidebar/sidebar.component';

    @Component({
    selector: 'app-layout',
    standalone: true,
    imports: [RouterOutlet, MatSidenavModule, NavbarComponent, SidebarComponent],
    templateUrl: './layout.component.html',
    styleUrl: './layout.component.css'
    })
    export class LayoutComponent {
    opened = signal(true);
    toggle() { this.opened.update(v => !v); }
    }
    