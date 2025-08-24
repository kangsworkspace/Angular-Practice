import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Stopwatch } from '../section/stopwatch/stopwatch';
import { Clock } from '../section/clock/clock';

@Injectable({
  providedIn: 'root'
})
export class PageToggleService {
  public routingCount: number = 0;
  
  constructor(
    private router: Router
  ){}

  goPage(target: string) {
    this.plusCount();
    this.router.navigateByUrl(target);
  }

  plusCount() {
    this.routingCount += 1;
  }
}
