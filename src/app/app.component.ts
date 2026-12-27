import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';
import { filter, map, Observable } from 'rxjs';

import { CommonModule } from '@angular/common';
import { CFooterComponent } from './layout/c-footer/c-footer.component';
import { ToastModule } from 'primeng/toast';
import { PrimeNGConfig } from 'primeng/api';
import { LoadingService } from './core/services/others/loading/loading.service';
import { PwaInstallService } from './core/services/others/pwaInstall/pwa.install.service';
import { AuthService } from './core/services/auth/auth-service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastModule, CommonModule, CFooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'خدمات پس از فروش';
  updateAvailable = false;
  deferredPrompt: Event | undefined;
  jsonObject: any;
  showInstallButton = false;
  isLoading$!: Observable<boolean>;

  constructor(
    private swUpdate: SwUpdate,    
    private primeNGConfig: PrimeNGConfig,
    private loadingService: LoadingService,
    private pwaInstallService: PwaInstallService,
    private authService: AuthService
  ) {
    this.isLoading$ = this.loadingService.isLoading$;
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      this.deferredPrompt = event;
      if (!this.pwaInstallService.isAppInstalled()) {
        this.showInstallButton = true;
      }
    });
  }
  ngOnInit() {
    this.pwaInstallService.trackInstallEvent();
    this.checkUpdate();
    this.loadTranslation();
  }
 
  addToHomeScreen() {
    if (this.deferredPrompt) {
      const promptEvent = this.deferredPrompt as any;
      promptEvent.prompt();
      promptEvent.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted')
          this.showInstallButton = false;
        this.deferredPrompt = undefined;
      });
    }
  }
  forceUpdate() {
    this.swUpdate.activateUpdate().then(() => {
      document.location.reload();
    });
  }
  get isAuthenticated(){
    return this.authService.isAuthenticated();
  }
  private checkUpdate() {
    if (this.swUpdate.isEnabled) {
      this.swUpdate.versionUpdates
        .pipe(filter((evt): evt is VersionReadyEvent => (evt.type === 'VERSION_DETECTED' || evt.type === 'VERSION_READY')))
        .subscribe(() => this.updateAvailable = true);
      setInterval(() => { this.swUpdate.checkForUpdate(); console.log('check for update'); }, 60000
      );
    }
  }
  private loadTranslation() {
    fetch('assets/i18n/es.json')
      .then(response => {
        console.log(response, 'response')
        if (!response.ok) {
          throw new Error('network error');
        }
        return response.json();
      })
      .then(data => {
        this.primeNGConfig.setTranslation(data);
      })
      .catch(error => {
        console.error('error', error);
      });
  }



   
}
