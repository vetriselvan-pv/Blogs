import { Component, debounced, inject, model, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuBarComponent } from './page/menu/menu-bar';
import { FormsModule } from '@angular/forms';
import { ServiceA } from './circule-dependency.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuBarComponent, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('host-app');
  private _serviceA = inject(ServiceA)

  ngOnInit(): void {
    this._serviceA.console()
  }
  text = model<string>("");
  debouncedSignal = debounced(() => {
    return this.text()
  }, 5000)
}
