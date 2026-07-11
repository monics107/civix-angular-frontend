import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, of, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse, User } from '../models/user.model';

const REGISTERED_KEY = 'civix_registered_users';

function getRegistered(): Array<{ user: User; password: string }> {
  try { return JSON.parse(localStorage.getItem(REGISTERED_KEY) || '[]'); } catch { return []; }
}
function saveRegistered(list: Array<{ user: User; password: string }>) {
  localStorage.setItem(REGISTERED_KEY, JSON.stringify(list));
}

// Built-in demo accounts
const DEMO_ACCOUNTS: Array<{ user: User; password: string }> = [
  {
    password: 'password123',
    user: { id: 1, fullName: 'Demo Citizen', email: 'test@civix.com', location: 'Chennai', userType: 'CITIZEN', createdAt: new Date().toISOString() }
  },
  {
    password: 'official123',
    user: { id: 2, fullName: 'Municipal Officer', email: 'official@civix.com', location: 'Chennai', userType: 'PUBLIC_OFFICIAL', createdAt: new Date().toISOString() }
  }
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly TOKEN_KEY = 'civix_token';
  private readonly USER_KEY = 'civix_user';

  login(credentials: LoginRequest): Observable<LoginResponse> {
    // Check demo accounts + registered users (no backend needed)
    const allAccounts = [...DEMO_ACCOUNTS, ...getRegistered()];
    const found = allAccounts.find(
      a => a.user.email.toLowerCase() === credentials.email.toLowerCase() && a.password === credentials.password
    );
    if (found) {
      const mockResponse: LoginResponse = { token: 'mock-token-' + found.user.id, user: found.user };
      sessionStorage.setItem(this.TOKEN_KEY, mockResponse.token);
      sessionStorage.setItem(this.USER_KEY, JSON.stringify(mockResponse.user));
      return of(mockResponse);
    }

    // Try real backend
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, credentials).pipe(
      tap(response => {
        sessionStorage.setItem(this.TOKEN_KEY, response.token);
        sessionStorage.setItem(this.USER_KEY, JSON.stringify(response.user));
      })
    );
  }

  register(data: RegisterRequest): Observable<RegisterResponse> {
    const existing = [...DEMO_ACCOUNTS, ...getRegistered()];
    if (existing.find(a => a.user.email.toLowerCase() === data.email.toLowerCase())) {
      return throwError(() => ({ error: { message: 'Email already registered. Please login.' } }));
    }
    const newUser: User = {
      id: Date.now(),
      fullName: data.fullName,
      email: data.email,
      location: data.location,
      userType: data.userType,
      createdAt: new Date().toISOString()
    };
    const list = getRegistered();
    list.push({ user: newUser, password: data.password });
    saveRegistered(list);
    const resp: RegisterResponse = { message: 'Account created successfully!', user: newUser };
    return of(resp);
  }

  logout(): void {
    sessionStorage.removeItem(this.TOKEN_KEY);
    sessionStorage.removeItem(this.USER_KEY);
    this.router.navigate(['/auth/login']);
  }

  getToken(): string | null { return sessionStorage.getItem(this.TOKEN_KEY); }

  getUser(): User | null {
    const u = sessionStorage.getItem(this.USER_KEY);
    return u ? JSON.parse(u) as User : null;
  }

  isLoggedIn(): boolean { return !!this.getToken(); }
  isOfficial(): boolean { return this.getUser()?.userType === 'PUBLIC_OFFICIAL'; }
}
