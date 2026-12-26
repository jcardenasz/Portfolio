import { Component, Input } from '@angular/core';

export interface PillItem {
  title: string;
  description: string;
}

@Component({
  selector: 'app-pill',
  imports: [],
  templateUrl: './pill.html',
  styleUrl: './pill.css',
})
export class Pill {
  @Input({ required: true }) item!: PillItem;
}
