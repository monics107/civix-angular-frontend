export interface User {
    id: number;
    fullName: string;
    email: string;
    location: string;
    userType: 'CITIZEN' | 'PUBLIC_OFFICIAL';
    createdAt: string;
    }

    export interface LoginRequest { email: string; password: string; }
    export interface LoginResponse { token: string; user: User; }

    export interface RegisterRequest {
    fullName: string;
    email: string;
    password: string;
    location: string;
    userType: 'CITIZEN' | 'PUBLIC_OFFICIAL';
    }
    export interface RegisterResponse { message: string; user: User; }
    