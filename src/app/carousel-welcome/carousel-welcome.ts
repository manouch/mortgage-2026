import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-carousel-welcome',
  imports: [CommonModule],
  templateUrl: './carousel-welcome.html',
  styleUrls: ['./carousel-welcome.css'],
})
export class CarouselWelcome implements OnInit {
  currentIndex = 0;

  items: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('/data/content-welcome.json').subscribe({
    next: (data) => {
      this.items = data; // <-- assign the JSON to items
      console.log('Carousel items loaded', data);
    },
    error: (err) => console.error('Error loading JSON', err),
  });
    // this.http.get<any[]>('/data/carousel-welcome.json').subscribe(data => this.items = data);

    // this.http.get('/assets/data/carousel-welcome.json')
  }

  // items = [
  //   {
  //     title: "Welcome to United Wholesale Mortgage's loan servicing website!",
  //     description: `Tax Form 1098 (Mortgage Interest Statement) is available to view, download, and print in the Taxes folder in the Document Center. If you receive paper statements, a copy was mailed to you in January.

  //      Enroll in Paperless Statements and receive an email alert to view and download important forms instantly. Note: Clicking on the links above will open up a new browser tab for you to log on.`,
  //   },
  //   {
  //     title: 'Slide 2',
  //     description: 'Second slide here',
  //   },
  //   {
  //     title: 'Slide 2',
  //     description: 'Second slide here',
  //   },
  // ];

  next() {
    if (this.currentIndex < this.items.length - 1) {
      this.currentIndex++;
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  goToSlide(index: number) {
    this.currentIndex = index;
  }
}
