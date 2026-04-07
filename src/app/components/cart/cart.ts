import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart'; // Path salla7tu hna
import { ToastService } from '../../services/toast';
import { CurrencyMADPipe } from '../../pipes/currency-mad-pipe';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CurrencyMADPipe],
  templateUrl: './cart.html', // T-akka beli l-ficher smitu cart.html machi cart.component.html
  styleUrl: './cart.css'
})
export class CartComponent {
  cartService = inject(CartService);
  toast = inject(ToastService);

  clearCart() {
    this.cartService.clearCart();
    this.toast.info('Panier vide');
  }
}