import { Component } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { map, interval } from 'rxjs';
import { PageToggleService } from '../../share/page-toggle';

@Component({
  selector: 'app-clock',
  standalone: true,
  imports: [],
  templateUrl: './clock.html',
  styleUrl: './clock.scss'
})
export class Clock {
  timeString = '';

  constructor(
    private router: Router,
    public pageToggleService: PageToggleService,
  ) {
    interval(1000).pipe(
      map(() => {
        return moment().format('YYYY-MM:DDD HH:mm:ss');
      })
    ).subscribe((data) => {
      this.timeString = data;
    });
  }

  goStopwatch() {
    this.pageToggleService.goPage('/stopwatch');
  }
}
