import { CommonModule } from '@angular/common';
import { Component, Input, TemplateRef } from '@angular/core';

@Component({
  selector: 'recycler',
  imports:[CommonModule,],
  templateUrl: './recycler.component.html',
  styleUrl: './recycler.component.scss'
})
export class RecyclerComponent {
  @Input() items: any[] = [];
  @Input() itemTemplate!: TemplateRef<any>;
  @Input() maxHeigh=80;
}
