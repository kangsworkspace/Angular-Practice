import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-buttons',
  standalone: true,
  imports: [],
  templateUrl: './buttons.html',
  styleUrl: './buttons.scss'
})
export class Buttons {
  @Output()
  clickEvent = new EventEmitter<string>();
  
  constructor() {};

  executeButton(command: string) {
    this.clickEvent.emit(command);
  }
}
