import { Component, Input, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-time-display',
  standalone: true,
  imports: [],
  templateUrl: './time-display.html',
  styleUrl: './time-display.scss'
})
export class TimeDisplay {
  @Input()
  inputData: string = "";

  min: number = 0;
  sec: number = 0;
  ms: number = 0;

  timeInterval: any;

  constructor() {
    
  }

  timeStart() {
    this.timeInterval = setInterval(() => {
      if (this.ms >= 100) {
        this.ms = 0;
        this.sec += 1;
      }

      if (this.sec >= 60) {
        this.sec = 0;
        this.min += 1;
      }

      this.ms += 1;
    }, 10);
  };

  timeStop() {
    clearInterval(this.timeInterval);
  };

  timeReset() {
    this.timeStop();
    this.ms = 0;
    this.sec = 0;
    this.min = 0;
  };

  ngOnInit() {

  };

  ngOnChanges(changes: SimpleChanges) {
    for (const propName in changes) {
      if (propName == 'inputData') {
        switch (changes[propName].currentValue) {
          case "start":
            this.timeStart();
            break;
          case "stop":
            this.timeStop();
            break;
          case "reset":
            this.timeReset();
            break;
        }
      };
    }
  };
}
