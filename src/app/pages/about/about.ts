import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/language/translate.pipe';
import { SectionHeading } from '../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-about',
  imports: [RouterLink, TranslatePipe, SectionHeading],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class AboutPage {
  protected readonly values = [
    {
      title: 'about.valueQuality',
      desc: 'about.valueQualityDesc',
    },
    {
      title: 'about.valuePrecision',
      desc: 'about.valuePrecisionDesc',
    },
    {
      title: 'about.valueHealth',
      desc: 'about.valueHealthDesc',
    },
    {
      title: 'about.valueTrust',
      desc: 'about.valueTrustDesc',
    },
  ] as const;
}
