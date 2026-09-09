import { AfterViewInit, Component, ElementRef, OnInit, signal, viewChild, viewChildren } from '@angular/core';
import { fromEvent, Subject, zip } from 'rxjs';

@Component({
  selector: 'app-operator',
  imports: [],
  templateUrl: './operator.html',
  styleUrl: './operator.css',
})
export class ZipOperator implements OnInit {
 

  words = signal<string[]>(['One', 'Two', 'Three', 'Four', 'Five']);
  numbers = signal<number[]>([1,2,3,4,5]);
  
  words$ = new Subject<string>();
  numbers$ = new Subject<number>();


  ngOnInit(): void {
    // zip operator working 
    zip([this.words$,this.numbers$]).subscribe({
      next : (val) => {
        console.log(val)
      },
      error : () => {

      },
      complete : () => {

      }
    })
  }

  wordClick(word:string){
    this.words$.next(word);
  }
  numberClick(numbers:number){
    this.numbers$.next(numbers)
  }
 
}
