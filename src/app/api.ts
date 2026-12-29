import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpInterceptorFn } from '@angular/common/http';
import { Observable } from 'rxjs';
import { config } from './config';

const TOKEN_KEY = 'autohaus-ziga-session';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = localStorage.getItem(TOKEN_KEY);
  const url = request.url.startsWith('http') ? request.url : config.apiUrl + request.url;
  const outgoing = request.clone({
    url,
    setHeaders: token ? { Authorization: `Bearer ${token}` } : {}
  });
  return next(outgoing);
};

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  get<T>(path: string): Observable<T> { return this.http.get<T>(path); }
  post<T>(path: string, body: unknown): Observable<T> { return this.http.post<T>(path, body); }
  patch<T>(path: string, body: unknown): Observable<T> { return this.http.patch<T>(path, body); }
  put<T>(path: string, body: unknown): Observable<T> { return this.http.put<T>(path, body); }
  delete<T>(path: string): Observable<T> { return this.http.delete<T>(path); }
  login(email: string, password: string): Observable<{token:string;email:string;role:string;companyId:string|null}> {
    return this.http.post<{token:string;email:string;role:string;companyId:string|null}>('/api/auth/login', {email,password});
  }
  setToken(token: string): void { localStorage.setItem(TOKEN_KEY, token); }
  clearToken(): void { localStorage.removeItem(TOKEN_KEY); }
  isLoggedIn(): boolean { return !!localStorage.getItem(TOKEN_KEY); }
}

export function errorText(error: unknown): string {
  const value = error as { error?: { detail?: string; error?: string; title?: string }; message?: string };
  return value?.error?.detail || value?.error?.error || value?.error?.title || value?.message || 'Došlo je do greške. Pokušajte ponovo.';
}