import { Component, OnInit } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit{

  currentSlide = 0;

  ngOnInit(): void {
    setInterval(() => this.nextSlide(), 3000);
  }

  nextSlide() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    slides[this.currentSlide].classList.remove('active');
    dots[this.currentSlide].classList.remove('active');

    this.currentSlide = (this.currentSlide + 1) % slides.length;

    slides[this.currentSlide].classList.add('active');
    dots[this.currentSlide].classList.add('active');
  }
}
function ngOnInit() {
  throw new Error('Function not implemented.');
}

