import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  COMPANY,
  telHref,
  whatsappHref,
} from '../../core/config/company.config';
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
  protected readonly company = COMPANY;
  protected readonly tel = telHref();
  protected readonly whatsapp = whatsappHref();

  protected readonly services = [
    {
      key: 'home.serviceHome',
      descKey: 'home.serviceHomeDesc',
      icon: 'home',
    },
    {
      key: 'home.serviceOffice',
      descKey: 'home.serviceOfficeDesc',
      icon: 'office',
    },
  ] as const;
}
