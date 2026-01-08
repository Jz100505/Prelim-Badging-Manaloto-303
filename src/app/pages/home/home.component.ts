import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styles: [`
    :host {
      display: block;
      width: 100%;
      overflow-x: hidden;
    }

    /* --- Variables (Local Scope) --- */
    .hero-container {
      --primary: #00E5FF;
      --secondary: #7000FF;
      --bg-dark: #0a0a0a;
      --text-main: #ffffff;
      --text-muted: #a1a1a1;

      background-color: var(--bg-dark);
      color: var(--text-main);
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      position: relative;
    }

    .glow-effect { position: absolute; width: 600px; height: 600px; background: radial-gradient(circle, rgba(0, 229, 255, 0.1) 0%, rgba(10, 10, 10, 0) 70%); top: -100px; right: -100px; z-index: 0; pointer-events: none; }
    .hero-content { position: relative; z-index: 1; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 2rem; max-width: 1280px; margin: 0 auto; padding: 8rem 2rem 4rem; align-items: center; min-height: 80vh; }
    .text-column { display: flex; flex-direction: column; gap: 1.5rem; }
    .eyebrow { color: var(--primary); font-size: 0.875rem; text-transform: uppercase; letter-spacing: 0.2em; font-weight: 600; opacity: 0; animation: fadeSlideUp 0.8s ease-out forwards; }
    h1 { font-size: clamp(3rem, 5vw, 5rem); line-height: 1.1; font-weight: 800; margin: 0; opacity: 0; animation: fadeSlideUp 0.8s ease-out 0.2s forwards; }
    h1 span { background: linear-gradient(90deg, #fff, var(--primary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .lead-text { font-size: 1.125rem; color: var(--text-muted); max-width: 550px; line-height: 1.6; opacity: 0; animation: fadeSlideUp 0.8s ease-out 0.4s forwards; }
    .cta-group { display: flex; gap: 1rem; margin-top: 1rem; opacity: 0; animation: fadeSlideUp 0.8s ease-out 0.6s forwards; }
    .btn { padding: 1rem 2rem; border-radius: 50px; font-weight: 600; text-decoration: none; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); display: inline-flex; align-items: center; gap: 0.5rem; cursor: pointer; }
    .btn-primary { background: var(--primary); color: #000; box-shadow: 0 0 20px rgba(0, 229, 255, 0.3); border: 2px solid var(--primary); }
    .btn-primary:hover { box-shadow: 0 0 40px rgba(0, 229, 255, 0.5); transform: translateY(-2px); }
    .btn-outline { border: 2px solid rgba(255, 255, 255, 0.2); color: #fff; background: transparent; }
    .btn-outline:hover { border-color: #fff; background: rgba(255, 255, 255, 0.05); }
    .visual-column { display: flex; justify-content: center; align-items: center; position: relative; perspective: 1000px; }
    .visual-wrapper { position: relative; width: 100%; height: 100%; min-height: 500px; display: flex; justify-content: center; align-items: center; opacity: 0; animation: fadeIn 1.2s ease-out 0.4s forwards; }
    .planet-container { position: absolute; width: 450px; height: 450px; animation: float 8s ease-in-out infinite; z-index: 0; }
    .planet-surface { position: absolute; inset: 0; border-radius: 50%; border: 1px solid rgba(0, 229, 255, 0.1); background: radial-gradient(circle at 30% 30%, rgba(0, 229, 255, 0.1) 0%, rgba(0, 0, 0, 0) 60% ); box-shadow: inset 0 0 50px rgba(0, 229, 255, 0.05), 0 0 30px rgba(0, 229, 255, 0.1); animation: pulseGlow 4s ease-in-out infinite alternate; }
    .orbit-ring { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); border-radius: 50%; border: 1px dashed rgba(255, 255, 255, 0.15); box-shadow: 0 0 10px rgba(0, 229, 255, 0.05); }
    .ring-1 { width: 140%; height: 140%; border-left-color: var(--primary); animation: rotateScale 20s linear infinite; }
    .ring-2 { width: 110%; height: 110%; border-top-color: var(--secondary); animation: rotateScale 25s linear infinite reverse; }
    .data-core { position: relative; width: 200px; height: 200px; background: conic-gradient(from 0deg, var(--secondary), var(--primary), var(--secondary)); border-radius: 50%; filter: blur(40px); opacity: 0.6; animation: floatProduct 6s ease-in-out infinite; z-index: 1; }
    .tech-overlay { position: absolute; z-index: 10; font-family: monospace; color: var(--primary); font-size: 0.8rem; background: rgba(0,0,0,0.8); padding: 1rem; border: 1px solid var(--primary); border-radius: 8px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); animation: floatProduct 6s ease-in-out infinite; animation-delay: 0.5s; }
    @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-20px); } }
    @keyframes floatProduct { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
    @keyframes rotateScale { 0% { transform: translate(-50%, -50%) rotate(0deg); } 100% { transform: translate(-50%, -50%) rotate(360deg); } }
    @keyframes pulseGlow { from { box-shadow: 0 0 20px rgba(0, 229, 255, 0.1); } to { box-shadow: 0 0 50px rgba(0, 229, 255, 0.3); } }
    @media (max-width: 768px) { .hero-content { grid-template-columns: 1fr; padding-top: 6rem; text-align: center; } .text-column { align-items: center; } .visual-column { order: -1; margin-bottom: 2rem; perspective: none; } .planet-container { width: 300px; height: 300px; } .glow-effect { width: 100%; right: 0; } }

    /* ========================================= */
    /* CONFERENCE SECTION STYLES                 */
    /* ========================================= */

    .conference-section {
      --primary: #00E5FF;
      --bg-dark: #0a0a0a;
      --card-bg: rgba(255, 255, 255, 0.03);
      --card-border: rgba(255, 255, 255, 0.1);

      padding: 80px 0;
      background-color: var(--bg-dark);
      position: relative;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
    }

    .main-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
    }

    .conference-section .section-heading {
      font-size: 2.5rem;
      font-weight: 700;
      text-align: center;
      color: #ffffff;
      margin-bottom: 16px;
      text-shadow: 0 0 20px rgba(0, 229, 255, 0.2);
    }

    .conference-section .section-subheading {
      text-align: center;
      font-size: 1.125rem;
      color: #a1a1a1;
      margin-bottom: 48px;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    /* Grid System */
    .country-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 24px;
      align-items: start; /* Ensures items don't stretch weirdly when one expands */
    }

    /* Card Styling */
    .country-card {
      background-color: var(--card-bg);
      padding: 32px 24px;
      border-radius: 12px;
      text-align: center;
      color: #ffffff;
      border: 1px solid var(--card-border);
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .country-card:hover {
      background-color: rgba(255, 255, 255, 0.08);
      border-color: var(--primary);
    }

    .country-name {
      font-size: 1.3rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    /* Expand Button */
    .expand-btn {
      background: transparent;
      border: 1px solid var(--primary);
      color: var(--primary);
      padding: 0.5rem 1.2rem;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-top: auto; /* Pushes button down if content grows */
    }

    .expand-btn:hover {
      background: var(--primary);
      color: #000;
      box-shadow: 0 0 15px rgba(0, 229, 255, 0.4);
    }

    /* Description Area (Hidden by default) */
    .description-box {
      max-height: 0;
      overflow: hidden;
      opacity: 0;
      transition: all 0.4s ease-in-out;
      margin-top: 0;
      font-size: 0.95rem;
      color: #ccc;
      line-height: 1.5;
    }

    /* Expanded State */
    .country-card.expanded {
      box-shadow: 0 0 30px rgba(0, 229, 255, 0.1);
      border-color: var(--primary);
      background-color: rgba(0, 229, 255, 0.05);
    }

    .country-card.expanded .description-box {
      max-height: 200px; /* Arbitrary limit for transition */
      opacity: 1;
      margin-top: 1.5rem;
      margin-bottom: 1rem;
    }
  `]
})
export class HomeComponent implements OnInit {

  conferenceLocations = [
    { name: 'United States', description: 'Hosting the Global AI Ethics Summit in San Francisco. Join leading researchers to discuss the future of machine learning safety.' },
    { name: 'United Kingdom', description: 'Center for Renewable Energy Innovation. Exploring next-gen wind and tidal power technologies in London.' },
    { name: 'Germany', description: 'Berlin Automotive Tech Conference. Focusing on autonomous driving systems and smart city infrastructure.' },
    { name: 'France', description: 'Paris Digital Privacy Symposium. A deep dive into encryption standards and European data sovereignty.' },
    { name: 'Japan', description: 'Tokyo Robotics Expo. Showcasing advancements in humanoid robotics, automation, and elderly care technology.' },
    { name: 'Singapore', description: 'Smart Nation Fintech Forum. Discussing blockchain, decentralized finance, and urban planning technology.' },
    { name: 'Australia', description: 'Sydney Marine Tech Summit. Researching climate resilience, oceanography, and sustainable reef systems.' },
    { name: 'Canada', description: 'Montreal Deep Learning Conference. Pushing the boundaries of neural networks and health data analytics.' }
  ];

  // Track the index of the expanded card
  expandedIndex: number | null = null;

  constructor() { }
  ngOnInit(): void {}

  toggleDetails(index: number): void {
    if (this.expandedIndex === index) {
      this.expandedIndex = null; // Collapse if already open
    } else {
      this.expandedIndex = index; // Expand clicked one
    }
  }
}
