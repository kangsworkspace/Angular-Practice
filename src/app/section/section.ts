import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-section',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './section.html',
  styleUrls: ['./section.scss'],
})
export class Section {}