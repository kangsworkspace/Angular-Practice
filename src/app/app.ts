import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Section } from './section/section';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    Section,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class App {
  protected readonly title = signal('front-end');
}
