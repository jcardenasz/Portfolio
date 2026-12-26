import { Component } from '@angular/core';
import { CONTACT } from '../../../core/contact';

@Component({
  selector: 'app-socials',
  templateUrl: './socials.html',
  styleUrl: './socials.css',
})
export class Socials {
  protected contact = CONTACT;
}
