import { inject, Injectable, Injector } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ServiceA {
  private serviceB: ServiceB | undefined;
  private injector = inject(Injector);
  // private serviceB = inject(ServiceB); // NG0200: Circular dependency detected for `_ServiceA`. Path: _ServiceA -> _ServiceB -> _ServiceA.
  constructor() {}

  console() {
    this.serviceB = this.injector.get(ServiceB);
    this.serviceB.serviceInit();
    console.log('service init');
  }
}

@Injectable({ providedIn: 'root' })
export class ServiceB {
  private serviceA = inject(ServiceA);
  constructor() {}

  serviceInit() {
    console.warn('Service B Init');
  }
}
