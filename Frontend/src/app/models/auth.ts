export interface RegisterRequest {
    fullName: string;
    email: string;
    password: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    userId: number;
    fullName: string;
    email: string;
    role: string;
    token: string;
    expiresAt: string;
}

export interface UserProfile {
    userId: string;
    name: string;
    email: string;
    role: string;
}