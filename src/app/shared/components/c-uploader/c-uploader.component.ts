import { CommonModule } from '@angular/common';
import { Component, forwardRef, Input } from '@angular/core';
import { AbstractControl, ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'c-uploader',
  imports: [CommonModule],
  templateUrl: './c-uploader.component.html',
  styleUrl: './c-uploader.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CUploaderComponent),
      multi: true
    }

  ]
})
export class CUploaderComponent implements ControlValueAccessor{
  @Input() label: string = '';  
  @Input() imageName:string='camera.png';
  @Input() controlItem!: AbstractControl<any, any> | null;  

  fileName: string | undefined;  
    
  writeValue(file: any): void {  
    if (file) {  
      this.fileName = file.name; 
    } else {  
      this.fileName = undefined;   
    }  
  }  

  registerOnChange(fn: any): void {  
    this.onChange = fn;   
  }  

  registerOnTouched(fn: any): void {  
    this.onTouched = fn;  
  }  

  setDisabledState?(isDisabled: boolean): void {  
  }  

  onFileChange(event: any): void {  
    const input = event.target as HTMLInputElement;  

    this.onTouched();   

    if (input.files && input.files.length > 0) {  
        const file = input.files[0]; 
        this.fileName = file.name;   
        this.controlItem?.setValue(file);   
        this.controlItem?.updateValueAndValidity();   
        this.onChange(file);   
    } else {  
        this.fileName = undefined;   
        this.controlItem?.setValue(null);   
        this.controlItem?.updateValueAndValidity();   
        this.onChange(null); 
    }  
}  
get ImagePath(){
return `../../../../assets/image/${this.imageName}`;

}

  private onChange: (_: any) => void = () => {};  
  private onTouched: () => void = () => {};  

}  