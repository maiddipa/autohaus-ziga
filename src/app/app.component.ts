import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, errorText } from './api';
import { config } from './config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent {
  private api = inject(ApiService);
  company = config.companyName;
  year = new Date().getFullYear();
  activeView: 'site' | 'admin' = 'site';
  loggedIn = this.api.isLoggedIn();
  email = '';
  password = '';
  busy = false;
  error = '';
  notice = '';

  openAdmin(): void {
    this.error = '';
    this.notice = '';
    this.activeView = 'admin';
  }

  openSite(): void {
    this.error = '';
    this.notice = '';
    this.activeView = 'site';
  }

  login(): void {
    this.error = '';
    this.notice = '';
    this.busy = true;
    this.api.login(this.email, this.password).subscribe({
      next: result => {
        this.busy = false;
        if (result.role !== 'CompanyAdmin') {
          this.error = 'Ovaj korisnički račun nema administratorsku ulogu firme.';
          return;
        }
        this.api.setToken(result.token);
        this.loggedIn = true;
        this.password = '';
        this.notice = 'Prijava je uspješna. Autohaus moduli će biti dostupni nakon povezivanja Autohaus API-ja.';
      },
      error: err => {
        this.busy = false;
        this.error = errorText(err);
      }
    });
  }

  logout(): void {
    this.api.clearToken();
    this.loggedIn = false;
    this.notice = 'Odjavljeni ste.';
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}