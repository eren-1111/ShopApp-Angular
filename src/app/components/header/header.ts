import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart'; 

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <header class="app-header">
      <div class="header-content">
        <a routerLink="/" class="logo">ShopApp</a>
        <nav class="nav-links">
          <a routerLink="/products" routerLinkActive="active">Produits</a>
          <a routerLink="/cart" routerLinkActive="active" class="cart-link">
            Panier
            @if (cartService.itemCount() > 0) {
              <span class="badge">{{ cartService.itemCount() }}</span>
            }
          </a>
          <button (click)="toggleDarkMode()" class="dark-toggle">
            {{ isDark() ? '☀️' : '🌙' }}
          </button>
        </nav>
      </div>
    </header>
  `,
  styleUrl: './header.css'
})
export class HeaderComponent {
  cartService = inject(CartService);
  isDark = signal(false); // Signal bach n-choufou l-mode

  toggleDarkMode() {
  // Hada huwa l-logic: k-i-zid awla k-i-hied l-class "dark-mode" men l-body
  document.body.classList.toggle('dark-mode');
  
  // Ila bghiti t-chouf wach khddama, dir had l-console log:
  console.log("Dark mode active:", document.body.classList.contains('dark-mode'));
}
}