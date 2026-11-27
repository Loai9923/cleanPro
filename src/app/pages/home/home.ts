import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/language/translate.pipe';
import { BeforeAfter } from '../../shared/ui/before-after/before-after';
import { SectionHeading } from '../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-home',
  imports: [RouterLink, TranslatePipe, SectionHeading, BeforeAfter],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  protected readonly services = [
    { key: 'home.serviceHome', icon: 'home' },
    { key: 'home.serviceOffice', icon: 'office' },
    { key: 'home.serviceSterilize', icon: 'shield' },
    { key: 'home.serviceFloor', icon: 'spark' },
  ] as const;
}
