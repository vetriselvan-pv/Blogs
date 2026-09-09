import { Component, ChangeDetectionStrategy, OnInit, signal, OnDestroy } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  concatMap,
  delay,
  of,
  tap,
  Subscription,
  Subject,
  takeUntil,
  debounce,
  debounceTime,
  map,
} from 'rxjs';

@Component({
  selector: 'app-autosave-concatmap',
  imports: [ReactiveFormsModule],
  templateUrl: './autosave-concatmap.html',
  styleUrl: './autosave-concatmap.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutosaveConcatmap implements OnInit, OnDestroy {
  contentControl = new FormControl('');
  saveStatus = signal<'Saved' | 'Saving...' | 'Waiting'>('Waiting');
  savedValue = signal<string>('');

  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.contentControl.valueChanges
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(300),
        tap(() => this.saveStatus.set('Saving...')),
        concatMap((value) => this.mockSaveApi(value ?? '')),
      )
      .subscribe((savedVal) => {
        this.savedValue.set(savedVal);
        this.saveStatus.set('Saved');
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private mockSaveApi(value: string) {
    // Mock an API call that takes 1 second
    return of(value).pipe(
      delay(1000),
      tap((value) => console.log(value)),
    );
  }
}
