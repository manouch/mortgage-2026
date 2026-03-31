import { Component } from '@angular/core';
import { CarouselWelcome } from "../carousel-welcome/carousel-welcome";
import { Login } from "../login/login";

@Component({
  selector: 'app-welcome',
  imports: [CarouselWelcome, Login],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {}
