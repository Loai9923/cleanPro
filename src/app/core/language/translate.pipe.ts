import { Pipe, PipeTransform, inject } from '@angular/core';
import { LanguageService } from './language.service';

@Pipe({
  name: 't',
  pure: false,
})
export class TranslatePipe implements PipeTransform {
  private readonly language = inject(LanguageService);

  transform(key: string): string {
    // Re-evaluate when language signal changes via impure pipe + signal read
    this.language.lang();
    return this.language.t(key);
  }
}
