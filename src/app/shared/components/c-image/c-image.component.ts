import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'c-image',
  imports: [CommonModule],
  templateUrl: './c-image.component.html',
  styleUrl: './c-image.component.scss'
})
export class CImageComponent {
  @Input() imageSrc: string | undefined | null;
  openImageInNewTab() {
    const newTab = window.open();
    if (newTab)
      newTab.document.body.innerHTML = `<img src="data:image/jpeg;base64,${this.imageSrc}" />`;
  }
}
