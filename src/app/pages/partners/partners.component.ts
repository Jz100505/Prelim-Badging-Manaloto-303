import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './partners.component.html',
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #0a0a0a;
      color: #fff;
      overflow-x: hidden;
    }

    /* --- Theme Variables --- */
    .partners-container {
      --primary: #00E5FF;
      --platinum: #e5e4e2;
      --gold: #ffd700;
      --silver: #c0c0c0;
      --bronze: #cd7f32;

      padding: 8rem 2rem;
      max-width: 1280px;
      margin: 0 auto;
      position: relative;
    }

    /* --- Ambient Background --- */
    .bg-glow {
      position: absolute;
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, rgba(0, 229, 255, 0.1) 0%, rgba(10, 10, 10, 0) 70%);
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
      z-index: 0;
    }

    /* --- Header --- */
    .header-section {
      text-align: center;
      margin-bottom: 6rem;
      position: relative;
      z-index: 1;
      animation: fadeSlideDown 0.8s ease-out forwards;
    }

    h1 {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      margin-bottom: 1rem;
    }

    h1 span {
      background: linear-gradient(90deg, #fff, var(--primary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    p.subtitle {
      color: #a1a1a1;
      font-size: 1.125rem;
      max-width: 600px;
      margin: 0 auto;
    }

    /* --- Grid Layout --- */
    .partners-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 2rem;
      position: relative;
      z-index: 1;
    }

    /* --- Partner Card --- */
    .partner-card {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      padding: 3rem 2rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      text-align: center;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      opacity: 0;
      animation: zoomIn 0.6s ease-out forwards;
      position: relative;
      overflow: hidden;
      min-height: 280px; /* Reduced height since logos are gone */
    }

    .partner-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 100%);
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
    }

    .partner-card:hover {
      transform: translateY(-10px);
      background: rgba(255, 255, 255, 0.05);
      border-color: rgba(255, 255, 255, 0.2);
      box-shadow: 0 20px 40px rgba(0,0,0,0.5);
    }

    .partner-card:hover::before {
      opacity: 1;
    }

    .partner-name {
      font-size: 2rem; /* Larger font size for impact */
      font-weight: 700;
      color: #fff;
      margin: 1rem 0;
    }

    .tier-badge {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.2em;
      margin-bottom: 0.5rem;
      padding: 0.5rem 1rem;
      border-radius: 50px;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      font-weight: 600;
    }

    .separator {
      width: 40px;
      height: 2px;
      background: rgba(255,255,255,0.2);
      margin: 1.5rem 0;
    }

    /* --- View Website Button --- */
    .view-btn {
      display: inline-block;
      padding: 0.8rem 1.5rem;
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 30px;
      color: #fff;
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 600;
      transition: all 0.3s ease;
      background: transparent;
      margin-top: auto;
    }

    .view-btn:hover {
      background: #fff;
      color: #000;
      transform: translateY(-2px);
    }

    /* --- Tier Specific Styling --- */

    /* Platinum */
    .partner-card.platinum {
      grid-column: 1 / -1;
      background: linear-gradient(135deg, rgba(0, 229, 255, 0.05), rgba(10, 10, 10, 0.8));
      border-color: rgba(0, 229, 255, 0.3);
      padding: 4rem 2rem;
      min-height: auto;
    }

    .partner-card.platinum .tier-badge {
      color: var(--primary);
      border-color: var(--primary);
      box-shadow: 0 0 15px rgba(0, 229, 255, 0.2);
    }

    .partner-card.platinum .view-btn {
      border-color: var(--primary);
      color: var(--primary);
    }

    .partner-card.platinum .view-btn:hover {
      background: var(--primary);
      color: #000;
    }

    /* Gold */
    .partner-card.gold .tier-badge { color: var(--gold); border-color: var(--gold); }
    .partner-card.gold:hover { border-color: var(--gold); }

    /* Silver */
    .partner-card.silver .tier-badge { color: var(--silver); border-color: var(--silver); }
    .partner-card.silver:hover { border-color: var(--silver); }

    /* Bronze */
    .partner-card.bronze .tier-badge { color: var(--bronze); border-color: var(--bronze); }
    .partner-card.bronze:hover { border-color: var(--bronze); }

    /* --- Animation Delays --- */
    .partner-card:nth-child(1) { animation-delay: 0.1s; }
    .partner-card:nth-child(2) { animation-delay: 0.2s; }
    .partner-card:nth-child(3) { animation-delay: 0.3s; }
    .partner-card:nth-child(4) { animation-delay: 0.4s; }

    @keyframes fadeSlideDown {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes zoomIn {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }
  `]
})
export class PartnersComponent {
  partners = [
    {
      id: 1,
      name: 'Microsoft',
      level: 'Platinum',
      url: 'https://www.microsoft.com'
    },
    {
      id: 2,
      name: 'Apple',
      level: 'Gold',
      url: 'https://www.apple.com'
    },
    {
      id: 3,
      name: 'Amazon',
      level: 'Silver',
      url: 'https://www.amazon.com'
    },
    {
      id: 4,
      name: 'Google',
      level: 'Bronze',
      url: 'https://www.google.com'
    }
  ];

  getTierClass(level: string): string {
    return level.toLowerCase();
  }
}
