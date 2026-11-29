import {
  Component,
  ElementRef,
  HostListener,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-before-after',
  templateUrl: './before-after.html',
  styleUrl: './before-after.scss',
})
export class BeforeAfter {
  private readonly host = inject(ElementRef<HTMLElement>);

  readonly beforeSrc = input.required<string>();
  readonly afterSrc = input.required<string>();
  readonly imageAlt = input('Before and after cleaning comparison');
  readonly beforeLabel = input('Before');
  readonly afterLabel = input('After');
  readonly caption = input('');

  protected readonly position = signal(50);
  protected readonly dragging = signal(false);
  private readonly track = viewChild<ElementRef<HTMLElement>>('track');

  protected startDrag(event: PointerEvent): void {
    this.dragging.set(true);
    (event.target as HTMLElement).setPointerCapture?.(event.pointerId);
    this.updateFromEvent(event);
  }

  protected onDrag(event: PointerEvent): void {
    if (!this.dragging()) {
      return;
    }
    this.updateFromEvent(event);
  }

  protected endDrag(): void {
    this.dragging.set(false);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const isRtl = getComputedStyle(document.documentElement).direction === 'rtl';
    const step = event.shiftKey ? 10 : 4;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.nudge(isRtl ? step : -step);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nudge(isRtl ? -step : step);
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.position.set(5);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.position.set(95);
    }
  }

  @HostListener('window:pointerup')
  protected onWindowUp(): void {
    this.dragging.set(false);
  }

  private nudge(delta: number): void {
    this.position.update((value) => Math.min(95, Math.max(5, value + delta)));
  }

  private updateFromEvent(event: PointerEvent): void {
    const el = this.track()?.nativeElement ?? this.host.nativeElement;
    const rect = el.getBoundingClientRect();
    const isRtl = getComputedStyle(document.documentElement).direction === 'rtl';
    const raw = ((event.clientX - rect.left) / rect.width) * 100;
    const value = isRtl ? 100 - raw : raw;
    this.position.set(Math.min(95, Math.max(5, value)));
  }
}
