import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { UploaderItem } from '../../../models/shared/uploaderItem';

@Component({
  selector: 's-uploader',
  imports: [CommonModule],
  templateUrl: './s-uploader.component.html',
  styleUrl: './s-uploader.component.scss'
})
export class SUploaderComponent {
  @Input() config!: UploaderItem;
  @Output() clearFromParent = new EventEmitter<UploaderItem>;
  @Output() sendToParent = new EventEmitter<UploaderItem>;
  @Output() removeFromParent = new EventEmitter<number>;
  @Output() downloadFromParent = new EventEmitter<number>;
  @ViewChild('upl') upl!: ElementRef
  isPrognate:boolean=false;
  onFileChange1(event: any): void {
    const input = event.target as HTMLInputElement;
    debugger;
    if (input.files && input.files.length > 0) {
      console.log(input.files[0], 'file');
      this.isPrognate=true;
      this.sendToParent.emit({ file: input.files[0], titleId: this.config.titleId, hasFile: this.config.hasFile, title: this.config.title });
    }
  }

async onFileChange(event: Event): Promise<void> {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];

  if (!file) return;

  this.isPrognate = true;

  let processedFile = file;

  // Compress JPEG and PNG images only.
  if (['image/jpeg', 'image/png'].includes(file.type)) {
    try {
      processedFile = await this.compressImage(file);
    } catch (error) {
      console.error('Image compression failed:', error);
      // Send original file if compression fails.
    }
  }

  console.log('Original size:', (file.size / 1024).toFixed(2), 'KB');
  console.log('Processed size:', (processedFile.size / 1024).toFixed(2), 'KB');

  this.sendToParent.emit({
    file: processedFile,
    titleId: this.config.titleId,
    hasFile: this.config.hasFile,
    title: this.config.title
  });
}

private async compressImage(
  file: File,
  maxWidth = 1600,
  maxHeight = 1600,
  quality = 0.8
): Promise<File> {

  const imageUrl = URL.createObjectURL(file);

  try {
    const image = new Image();

    image.src = imageUrl;

    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () => reject(new Error('Unable to load image'));
    });

    const scale = Math.min(
      1,
      maxWidth / image.width,
      maxHeight / image.height
    );

    const canvas = document.createElement('canvas');

    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);

    const context = canvas.getContext('2d');

    if (!context) throw new Error('Canvas context unavailable');

    // Use white background because PNG transparency is lost in JPEG.
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        result => result
          ? resolve(result)
          : reject(new Error('Image compression failed')),
        'image/jpeg',
        quality
      );
    });

    const fileName = file.name.replace(/\.[^.]+$/, '') + '.jpg';

    // Return original if compression did not reduce the file size.
    if (blob.size >= file.size) return file;

    return new File([blob], fileName, {
      type: 'image/jpeg',
      lastModified: Date.now()
    });

  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

  removeImage() {
    if (window.confirm('آیا مطمئن هستید؟'))
      this.removeFromParent.emit(this.config.titleId);
  }

  openUploader=()=>{
    
    this.upl.nativeElement.click();
  }
  downloadFile(){    
    this.downloadFromParent.emit(this.config.titleId);
  }
  clearImage(){
    this.upl.nativeElement.value=null;
    this.isPrognate=false;
    this.clearFromParent.emit({ file: null, titleId: this.config.titleId, hasFile: this.config.hasFile, title: this.config.title });
  }
}
