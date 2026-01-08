import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styles: [`
    /* --- GLOBAL LAYOUT FIX --- */
    :host {
      display: block;
      min-height: 100vh;
      background-color: #0a0a0a;
    }

    /* --- NAVIGATION STYLES --- */
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 70px;
      display: flex;
      align-items: center;
      justify-content: space-between; /* Brand Left, Links Right */
      padding: 0 2rem;
      z-index: 1000;

      /* Glassmorphism Effect */
      background: rgba(10, 10, 10, 0.85);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
    }

    .navbar-brand {
      font-size: 1.5rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: #fff;
      text-decoration: none;
      background: linear-gradient(90deg, #fff, #00E5FF);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      cursor: pointer;
    }

    /* Desktop Navigation */
    .navbar-nav {
      list-style: none;
      display: flex;
      flex-direction: row; /* FIX: Force horizontal layout */
      align-items: center; /* FIX: Vertically center links */
      gap: 2rem;
      margin: 0;
      padding: 0;
    }

    .nav-link {
      color: #a1a1a1;
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      transition: all 0.3s ease;
      position: relative;
      padding: 5px 0;
    }

    .nav-link:hover {
      color: #fff;
      text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
    }

    .nav-link.active-link {
      color: #00E5FF;
      text-shadow: 0 0 15px rgba(0, 229, 255, 0.6);
    }

    .nav-link.active-link::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      width: 100%;
      height: 2px;
      background: #00E5FF;
      box-shadow: 0 0 10px #00E5FF;
      animation: expandLine 0.3s ease-out forwards;
    }

    @keyframes expandLine {
      from { width: 0; opacity: 0; }
      to { width: 100%; opacity: 1; }
    }

    /* --- MOBILE MENU TOGGLE --- */
    .mobile-toggle {
      display: none;
      background: none;
      border: none;
      color: #fff;
      font-size: 1.8rem; /* Slightly larger for touch targets */
      cursor: pointer;
      padding: 0;
      line-height: 1;
    }

    .mobile-toggle .icon {
      font-style: normal;
    }

    .content-wrapper {
      padding-top: 70px;
      min-height: 100vh;
    }

    /* --- RESPONSIVE DESIGN --- */
    @media (max-width: 768px) {
      .navbar {
        padding: 0 1.5rem;
      }

      .mobile-toggle {
        display: block;
      }

      .navbar-nav {
        position: absolute;
        top: 70px;
        left: 0;
        width: 100%;
        background: #0a0a0a; /* Opaque background for menu */
        flex-direction: column; /* FIX: Stack vertically on mobile */
        padding: 2rem;
        gap: 1.5rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        display: none; /* Hidden by default */
      }

      .navbar-nav.open {
        display: flex;
        animation: slideDown 0.3s ease-out;
      }
    }

    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class AppComponent {
  title = 'prelim-badge';
  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}
