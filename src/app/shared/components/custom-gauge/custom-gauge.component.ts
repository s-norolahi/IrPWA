import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-custom-gauge',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './custom-gauge.component.html',
  styleUrl: './custom-gauge.component.scss'
})
export class CustomGaugeComponent {
   speedScore:number = 0; //min : 0; max: 100
   readingSpeed:number = 0;
   niddleSpeed:number = 0;
  constructor() {     

  }
  

  updateSpeed(){
    this.readingSpeed = Math.round(this.speedScore * 180/100)-45;
    this.niddleSpeed = Math.round(this.speedScore * 180/100)-90;
  }

  getSpeed(speed:number){
    this.speedScore = speed;
    this.updateSpeed();
  }
}
