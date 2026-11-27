import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export type Lang = 'ar' | 'en';

type Dict = Record<string, unknown>;

const STORAGE_KEY = 'pcj-lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly http = inject(HttpClient);
  private readonly dictionaries = signal<Partial<Record<Lang, Dict>>>({});

  readonly lang = signal<Lang>(this.readInitialLang());
  readonly dir = computed(() => (this.lang() === 'ar' ? 'rtl' : 'ltr'));
  readonly ready = signal(false);

  async init(): Promise<void> {
    await Promise.all([this.load('ar'), this.load('en')]);
    this.applyDocument(this.lang());
    this.ready.set(true);
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
    localStorage.setItem(STORAGE_KEY, lang);
    this.applyDocument(lang);
  }

  toggle(): void {
    this.setLang(this.lang() === 'ar' ? 'en' : 'ar');
  }

  t(key: string): string {
    const dict = this.dictionaries()[this.lang()];
    if (!dict) {
      return key;
    }
    const value = key.split('.').reduce<unknown>((acc, part) => {
      if (acc && typeof acc === 'object' && part in (acc as Dict)) {
        return (acc as Dict)[part];
      }
      return undefined;
    }, dict);
    return typeof value === 'string' ? value : key;
  }

  private async load(lang: Lang): Promise<void> {
    const data = await firstValueFrom(
      this.http.get<Dict>(`assets/i18n/${lang}.json`),
    );
    this.dictionaries.update((current) => ({ ...current, [lang]: data }));
  }

  private applyDocument(lang: Lang): void {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.dataset['lang'] = lang;
  }

  private readInitialLang(): Lang {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') {
      return saved;
    }
    return 'ar';
  }
}
