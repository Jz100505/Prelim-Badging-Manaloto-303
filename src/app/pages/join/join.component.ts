import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-join',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './join.component.html',
  styles: [`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #0a0a0a;
      color: #fff;
      overflow-x: hidden;
    }

    /* --- Theme Variables --- */
    .join-container {
      --primary: #00E5FF;
      --secondary: #7000FF;
      --bg-input: rgba(255, 255, 255, 0.05);
      --border-input: rgba(255, 255, 255, 0.1);

      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      padding: 4rem 2rem;
    }

    /* --- Background Ambience --- */
    .glow-blob {
      position: absolute;
      width: 800px;
      height: 800px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(112, 0, 255, 0.1) 0%, rgba(10, 10, 10, 0) 70%);
      top: 50%;
      right: -200px;
      transform: translateY(-50%);
      pointer-events: none;
      z-index: 0;
    }

    .glow-blob-2 {
      position: absolute;
      width: 600px;
      height: 600px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(0, 229, 255, 0.05) 0%, rgba(10, 10, 10, 0) 70%);
      bottom: -100px;
      left: -100px;
      pointer-events: none;
      z-index: 0;
    }

    /* --- Main Content Wrapper --- */
    .content-wrapper {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      max-width: 1200px;
      width: 100%;
      position: relative;
      z-index: 1;
      align-items: center;
    }

    /* --- Left Column: Text --- */
    .text-column {
      animation: fadeSlideRight 0.8s ease-out forwards;
    }

    h1 {
      font-size: clamp(3rem, 5vw, 4.5rem);
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1.5rem;
    }

    .highlight {
      color: var(--primary);
    }

    p.lead {
      font-size: 1.125rem;
      color: #a1a1a1;
      line-height: 1.6;
      margin-bottom: 2rem;
      max-width: 90%;
    }

    .benefits-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .benefits-list li {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1rem;
      font-weight: 500;
      opacity: 0;
      animation: fadeSlideUp 0.6s ease-out forwards;
    }

    .benefits-list li i {
      color: var(--secondary);
      background: rgba(112, 0, 255, 0.1);
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
    }

    .benefits-list li:nth-child(1) { animation-delay: 0.2s; }
    .benefits-list li:nth-child(2) { animation-delay: 0.3s; }
    .benefits-list li:nth-child(3) { animation-delay: 0.4s; }

    /* --- Right Column: Form --- */
    .form-column {
      animation: fadeSlideLeft 0.8s ease-out forwards;
    }

    .join-card {
      background: rgba(20, 20, 20, 0.6);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 3rem;
      border-radius: 24px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    label {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: #ccc;
      margin-left: 0.5rem;
    }

    .form-control {
      width: 100%;
      background: var(--bg-input);
      border: 1px solid var(--border-input);
      border-radius: 12px;
      padding: 1rem 1.25rem;
      color: #fff;
      font-size: 1rem;
      transition: all 0.3s ease;
      font-family: inherit;
    }

    .form-control:focus {
      outline: none;
      border-color: var(--primary);
      background: rgba(0, 229, 255, 0.05);
      box-shadow: 0 0 0 4px rgba(0, 229, 255, 0.1);
    }

    select.form-control {
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='%23ffffff' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 1.25rem center;
    }

    /* --- FIX: DROPDOWN CHOICES STYLE --- */
    /* Forces the dropdown menu options to have a black background and white text */
    option {
      background-color: #000000;
      color: #ffffff;
    }

    .btn-submit {
      width: 100%;
      padding: 1rem;
      border-radius: 12px;
      border: none;
      background: var(--primary);
      color: #000;
      font-weight: 700;
      font-size: 1rem;
      cursor: pointer;
      margin-top: 1rem;
      transition: all 0.3s ease;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .btn-submit:hover {
      box-shadow: 0 0 30px rgba(0, 229, 255, 0.4);
      transform: translateY(-2px);
    }

    /* --- Responsive --- */
    @media (max-width: 992px) {
      .content-wrapper {
        grid-template-columns: 1fr;
        gap: 3rem;
      }

      .join-container {
        align-items: flex-start;
      }

      .text-column {
        text-align: center;
      }

      .benefits-list li {
        justify-content: center;
      }

      p.lead {
        margin: 0 auto 2rem;
      }
    }

    /* --- Animations --- */
    @keyframes fadeSlideRight {
      from { opacity: 0; transform: translateX(-30px); }
      to { opacity: 1; transform: translateX(0); }
    }

    @keyframes fadeSlideLeft {
      from { opacity: 0; transform: translateX(30px); }
      to { opacity: 1; transform: translateX(0); }
    }

    @keyframes fadeSlideUp {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class JoinComponent {
  formData = {
    firstName: '',
    email: '',
    interest: ''
  };

  submitForm() {
    console.log('Research Registration Submitted:', this.formData);
    alert('Thank you for registering. Our committee will review your application.');
  }
}
