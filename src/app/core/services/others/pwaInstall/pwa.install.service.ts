import { inject, Injectable } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';

@Injectable({
  providedIn: 'root'
})
export class PwaInstallService {
  // Check if running in installed mode (launched from home screen)
  isRunningInInstalledMode(): boolean {
    // iOS detection
    if (this.isIos() && (window.navigator as any).standalone) return true;

    // Display mode detection for other browsers
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches
    );
  }

  // Track installation via event and localStorage
  trackInstallEvent(): void {
    window.addEventListener('appinstalled', () => {
      localStorage.setItem('appInstalled', 'true');
    });
  }

  // General check (installed at least once OR running in installed mode)
  isAppInstalled(): boolean {
    return this.isRunningInInstalledMode() || localStorage.getItem('appInstalled') === 'true';
  }

  private isIos(): boolean {
    return /iphone|ipad|ipod/i.test(navigator.userAgent);
  }
}
