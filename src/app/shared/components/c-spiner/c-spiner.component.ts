import { Component } from '@angular/core';
import { SpinnerIcon } from 'primeng/icons/spinner';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { SpinnerModule } from 'primeng/spinner';

@Component({
  selector: 'c-spiner',
  imports: [ProgressSpinnerModule],
  templateUrl: './c-spiner.component.html',
  styleUrl: './c-spiner.component.scss'
})
export class CSpinerComponent {

}
