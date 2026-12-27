import { Component, Input } from '@angular/core';

@Component({
  selector: 'c-label-comment',
  imports: [],
  templateUrl: './c-label-comment.component.html',
  styleUrl: './c-label-comment.component.scss'
})
export class CLabelCommentComponent {
  @Input() label?: string;
  @Input() value?: string;
}
