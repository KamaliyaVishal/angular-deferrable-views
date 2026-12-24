import { Component } from '@angular/core';
import { OfferPreview } from '../offer-preview/offer-preview';

@Component({
  imports: [OfferPreview],
  selector: 'app-welcome',
  styleUrl: './welcome.css',
  templateUrl: './welcome.html',
})
export class Welcome {}
