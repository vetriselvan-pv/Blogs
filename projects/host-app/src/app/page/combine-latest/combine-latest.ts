import { Component, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { Subject, combineLatest } from 'rxjs';

@Component({
  selector: 'app-combine-latest',
  imports: [],
  templateUrl: './combine-latest.html',
  styleUrl: './combine-latest.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CombineLatestComponent implements OnInit {
  colors = signal<string[]>(['Red', 'Green', 'Blue']);
  sizes = signal<string[]>(['Small', 'Medium', 'Large']);
  
  color$ = new Subject<string>();
  size$ = new Subject<string>();
  
  result = signal<string>('Select a color and a size...');

  ngOnInit(): void {
    // combineLatest will emit when both subjects have emitted at least once, 
    // and then it will emit every time any of them emits.
    combineLatest([this.color$, this.size$]).subscribe({
      next: ([color, size]) => {
        this.result.set(`${color} ${size}`);
      },
      error: (err) => console.error(err)
    });
  }

  colorClick(color: string) {
    this.color$.next(color);
  }

  sizeClick(size: string) {
    this.size$.next(size);
  }
}
