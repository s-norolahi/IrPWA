import { Injectable, HostListener } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DeviceService {
  // Set your mobile breakpoint (e.g., 768px)
  private mobileBreakpoint = 768;
  
  private isMobileSubject = new BehaviorSubject<boolean>(window.innerWidth < this.mobileBreakpoint);
  isMobile$ = this.isMobileSubject.asObservable();

  constructor() {
    window.addEventListener('resize', () => {
      this.isMobileSubject.next(window.innerWidth < this.mobileBreakpoint);
    });
  }

  get isMobile(): boolean {
    return this.isMobileSubject.getValue();
  }
}
