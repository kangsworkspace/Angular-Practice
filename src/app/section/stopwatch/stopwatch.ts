import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Buttons } from './buttons/buttons';
import { TimeDisplay } from './time-display/time-display';
import { PageToggleService } from '../../share/page-toggle';

@Component({
  selector: 'app-stopwatch',
  standalone: true,
  imports: [
    RouterLink,
    Buttons,
    TimeDisplay
  ],
  templateUrl: './stopwatch.html',
  styleUrl: './stopwatch.scss'
})
export class Stopwatch {
  present: string = "";
  
  constructor(
    private router: Router,
    public pageToggleService: PageToggleService
  ) {
    
  }
  startTime(event: string) {
    this.present = event;
  }

  goClock() {
    this.pageToggleService.goPage('/clock');
  }
}
