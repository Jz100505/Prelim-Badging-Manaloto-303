import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styles: [`
    :host {
      display: block;
      width: 100%;
      background-color: #0a0a0a;
      color: #ffffff;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* --- Theme Variables --- */
    .about-container {
      --primary: #00E5FF;
      --secondary: #7000FF;
      --text-muted: #a1a1a1;
      --card-bg: rgba(255, 255, 255, 0.03);

      padding: 6rem 2rem;
      max-width: 1280px;
      margin: 0 auto;
      position: relative;
    }

    /* --- Ambient Background --- */
    .ambient-glow {
      position: absolute;
      width: 500px;
      height: 500px;
      background: radial-gradient(circle, rgba(112, 0, 255, 0.15) 0%, rgba(10, 10, 10, 0) 70%);
      top: 0;
      left: -100px;
      z-index: 0;
      pointer-events: none;
    }

    /* --- Typography & Header --- */
    .header-section {
      text-align: center;
      margin-bottom: 5rem;
      position: relative;
      z-index: 1;
      animation: fadeSlideDown 0.8s ease-out forwards;
    }

    h1 {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      margin-bottom: 1rem;
      letter-spacing: -0.02em;
    }

    .highlight {
      background: linear-gradient(90deg, #fff, var(--primary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .lead-text {
      color: var(--text-muted);
      font-size: 1.125rem;
      max-width: 600px;
      margin: 0 auto;
      line-height: 1.6;
    }

    /* --- Values Grid --- */
    .values-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-bottom: 5rem;
      position: relative;
      z-index: 1;
    }

    .value-card {
      background: var(--card-bg);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 20px;
      padding: 2.5rem;
      transition: all 0.3s ease;
      opacity: 0;
      animation: fadeSlideUp 0.8s ease-out forwards;
    }

    .value-card:nth-child(1) { animation-delay: 0.2s; }
    .value-card:nth-child(2) { animation-delay: 0.3s; }
    .value-card:nth-child(3) { animation-delay: 0.4s; }

    .value-card:hover {
      transform: translateY(-5px);
      border-color: var(--primary);
      box-shadow: 0 10px 30px rgba(0, 229, 255, 0.1);
    }

    .icon-box {
      width: 50px;
      height: 50px;
      background: rgba(0, 229, 255, 0.1);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.5rem;
      color: var(--primary);
      font-size: 1.5rem;
    }

    h3 {
      font-size: 1.5rem;
      margin-bottom: 1rem;
      font-weight: 600;
    }

    p {
      color: var(--text-muted);
      line-height: 1.6;
      margin: 0;
    }

    /* --- Legacy/Toggle Section --- */
    .legacy-section {
      text-align: center;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 4rem;
      position: relative;
    }

    .toggle-btn {
      background: transparent;
      border: 2px solid rgba(255, 255, 255, 0.2);
      color: #fff;
      padding: 1rem 2.5rem;
      border-radius: 50px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 1rem;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    .toggle-btn:hover {
      border-color: var(--primary);
      color: var(--primary);
      background: rgba(0, 229, 255, 0.05);
    }

    .toggle-btn.active {
      background: var(--primary);
      color: #000;
      border-color: var(--primary);
    }

    .hidden-content {
      max-width: 800px;
      margin: 3rem auto 0;
      padding: 2rem;
      background: linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(10,10,10,0) 100%);
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    /* --- Animations --- */
    @keyframes fadeSlideDown {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class AboutComponent {
  showMore = false;

  toggleText() {
    this.showMore = !this.showMore;
  }
}
