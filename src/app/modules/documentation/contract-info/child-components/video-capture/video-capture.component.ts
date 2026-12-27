import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, ElementRef, EventEmitter, OnDestroy, Output, signal, ViewChild } from '@angular/core';
import { FaceMesh } from '@mediapipe/face_mesh';
import { TechContractService } from '../../../../../core/services/techContract/tech-contract.service';

@Component({
  selector: 'app-video-capture',
  standalone: false,
  templateUrl: './video-capture.component.html',
  styleUrl: './video-capture.component.scss'
})
export class VideoCaptureComponent implements AfterViewInit, OnDestroy {
  @ViewChild('videoEl', { static: false }) videoEl!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvasEl', { static: false }) canvasEl!: ElementRef<HTMLCanvasElement>;
  @ViewChild('previewEl', { static: false }) previewEl!: ElementRef<HTMLVideoElement>;
  @Output() videoReady = new EventEmitter<any>();
  @Output() refuseContract = new EventEmitter<any>;
  stream: MediaStream | null = null;
  mediaRecorder: MediaRecorder | null = null;
  recordedChunks: Blob[] = [];
  recordedBlob: Blob | null = null;
  recordedVideoUrl: string | null = null;

  isCameraReady = false;
  isRecording = false;
  recordingFinished = false;
  isUploading = false;

  faceDetected = false;
  faceInsideCircle = false;
  movedLeft = false;
  movedRight = false;
  livenessPassed = false;
  speech = signal<string>('');
  instruction = 'صورت خود را داخل کادر قرار دهید';
  status = 'آماده';

  private faceMesh: any;
  private animationFrameId: number | null = null;
  private baselineNoseX: number | null = null;

  constructor(private http: HttpClient, private contractService: TechContractService) { }

  async ngAfterViewInit(): Promise<void> {
    this.getSpeech();
    await this.initCamera();
    await this.initFaceMesh();
    this.startDetectionLoop();
  }
  private getSpeech() {
    this.contractService.getSpeech().subscribe({
      next: (data: any): void => { this.speech.set(data.data) },
      error: (): void => { }
    })
  }
  private reset() {
    this.faceDetected = false;
    this.faceInsideCircle = false;
    this.movedLeft = false;
    this.movedRight = false;
    this.livenessPassed = false;
    this.initFaceMesh();
  }
  ngOnDestroy(): void {
    this.stopTracks();
    if (this.recordedVideoUrl) {
      URL.revokeObjectURL(this.recordedVideoUrl);
    }
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  async initCamera(): Promise<void> {
    try {
      this.status = 'درخواست دسترسی به دوربین...';

      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
          frameRate: { ideal: 24 }
        },
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: false,
          channelCount: 1
        }
      });

      const video = this.videoEl.nativeElement;
      this.videoEl.nativeElement.muted = true;
      this.videoEl.nativeElement.volume = 0;
      video.srcObject = this.stream;
      await video.play();

      this.isCameraReady = true;
      this.status = 'دوربین آماده';
    } catch (err) {
      console.error(err);
      this.status = 'خطا در دسترسی به دوربین/میکروفن';
    }
  }

  async initFaceMesh(): Promise<void> {
    this.faceMesh = new FaceMesh({
      locateFile: (file: string) => `/assets/mediapipe/face_mesh/${file}`
    });
    //  this.faceMesh = new FaceMesh({
    //       locateFile: (file) =>
    //         `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
    //     });
    this.faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5
    });

    this.faceMesh.onResults((results: any) => {
      this.drawResults(results);
      this.processFace(results);
    });
  }

  startDetectionLoop(): void {
    const detect = async () => {
      if (this.videoEl?.nativeElement && this.faceMesh) {
        await this.faceMesh.send({ image: this.videoEl.nativeElement });
      }
      this.animationFrameId = requestAnimationFrame(detect);
    };

    detect();
  }

  drawResults(results: any): void {
    //alert('result');
    const canvas = this.canvasEl.nativeElement;
    const video = this.videoEl.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = video.getBoundingClientRect();
    const displayWidth = Math.round(rect.width);
    const displayHeight = Math.round(rect.height);

    if (canvas.width !== displayWidth || canvas.height !== displayHeight) {
      canvas.width = displayWidth;
      canvas.height = displayHeight;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Use smaller dimension so it stays visually circular
    const radius = Math.min(canvas.width, canvas.height) * 0.28;

    // Draw true circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = this.faceInsideCircle ? '#22c55e' : '#f59e0b';
    ctx.stroke();

    ctx.font = '12px DroidKufi';
    ctx.fillStyle = '#ff59e0b';
    ctx.fillText(this.instruction, canvas.width - 5, canvas.height - 10);

    if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
      const landmarks = results.multiFaceLandmarks[0];
      const nose = landmarks[1];

      if (nose) {
        const x = nose.x * canvas.width;
        const y = nose.y * canvas.height;

        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#00e5ff';
        ctx.fill();
      }
    }
  }


  processFace(results: any): void {
    this.faceDetected = false;
    this.faceInsideCircle = false;

    if (!results.multiFaceLandmarks || results.multiFaceLandmarks.length === 0) {
      this.instruction = 'چهره یافت نشد';
      return;
    }

    const canvas = this.canvasEl.nativeElement;
    const landmarks = results.multiFaceLandmarks[0];
    const nose = landmarks[1]; // nose tip landmark

    if (!nose) {
      this.instruction = 'چهره یافت شد, فعلا نگه دارید';
      return;
    }

    this.faceDetected = true;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(canvas.width, canvas.height) * 0.28;

    const noseX = nose.x * canvas.width;
    const noseY = nose.y * canvas.height;

    const dx = noseX - centerX;
    const dy = noseY - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    this.faceInsideCircle = distance < radius * 0.45;

    if (!this.faceInsideCircle) {
      this.instruction = 'صورت خود را داخل کادر قرار دهید';
      this.baselineNoseX = null;
      return;
    }

    if (this.baselineNoseX === null) {
      this.baselineNoseX = noseX;
      this.instruction = 'سر خود را به سمت چپ حرکت دهید';
      return;
    }

    const deltaX = noseX - this.baselineNoseX;

    if (!this.movedLeft && deltaX < -20) {
      this.movedLeft = true;
      this.instruction = 'سر خود را به سمت راست حرکت دهید';
      return;
    }

    if (this.movedLeft && !this.movedRight && deltaX > 20) {
      this.movedRight = true;
      this.livenessPassed = true;
      this.instruction = 'تشخیض چهره کامل شد.میتوانید ضبط ویدیو را آغاز کنید';
      return;
    }

    if (!this.movedLeft) {
      this.instruction = 'سر خود را به سمت چپ حرکت دهید';
    } else if (!this.movedRight) {
      this.instruction = 'حالا سر خود را به سمت راست حرکت دهید';
    }
  }

  startRecording(): void {
    if (!this.stream) return;

    this.recordedChunks = [];
    this.recordedBlob = null;
    this.recordingFinished = false;

    const mimeType = this.getSupportedMimeType();

    // this.mediaRecorder = new MediaRecorder(
    //   this.stream,
    //   mimeType ? { mimeType } : undefined
    // );
    this.mediaRecorder = new MediaRecorder(this.stream, {
      mimeType: (mimeType) ? mimeType : undefined,
      videoBitsPerSecond: 800000,
      audioBitsPerSecond: 64000
    });
    this.mediaRecorder.ondataavailable = (event: BlobEvent) => {
      if (event.data && event.data.size > 0) {
        this.recordedChunks.push(event.data);
      }
    };

    this.mediaRecorder.onstop = () => {
      this.recordedBlob = new Blob(this.recordedChunks, {
        type: mimeType || 'video/webm'
      });

      if (this.recordedVideoUrl) {
        URL.revokeObjectURL(this.recordedVideoUrl);
      }

      this.recordedVideoUrl = URL.createObjectURL(this.recordedBlob);
      this.recordingFinished = true;
      this.isRecording = false;
      this.status = 'ضبط به پایان رسید';

      setTimeout(() => {
        if (this.previewEl?.nativeElement && this.recordedVideoUrl) {
          this.previewEl.nativeElement.load();
        }
      });
    };

    this.mediaRecorder.start();
    this.isRecording = true;
    this.status = 'در حال ضبط ...';
  }

  stopRecording(): void {
    if (this.mediaRecorder && this.isRecording) {
      this.mediaRecorder.stop();
    }
  }

  retake(): void {
    this.recordingFinished = false;
    this.recordedBlob = null;

    if (this.recordedVideoUrl) {
      URL.revokeObjectURL(this.recordedVideoUrl);
      this.recordedVideoUrl = null;
    }

    this.recordedChunks = [];
    this.status = 'آماده برای ضبظ مجدد';
    this.reset();
    this.initCamera();
  }

  sendToBackend(): void {
    if (!this.recordedBlob) return;

    this.isUploading = true;
    this.status = 'بارگذاری...';

    const formData = new FormData();
    formData.append('video', this.recordedBlob, 'authorization-video.webm');
    formData.append('livenessPassed', String(this.livenessPassed));
    formData.append('movedLeft', String(this.movedLeft));
    formData.append('movedRight', String(this.movedRight));

    this.http.post('/api/contract-authorization/upload-video', formData).subscribe({
      next: () => {
        this.isUploading = false;
        this.status = 'Uploaded successfully';
      },
      error: (err: any) => {
        console.error(err);
        this.isUploading = false;
        this.status = 'Upload failed';
      }
    });
  }

  nextStep(): void {
    this.videoReady.emit(
      this.recordedBlob
    );
    this.stopRecording();
    // this.status = 'Proceed to signature pad';
    // console.log('Next step -> signature pad');
  }
  prevStep() {
    this.refuseContract.emit();
  }
  private stopTracks(): void {
    this.stream?.getTracks().forEach(track => track.stop());
  }

  private getSupportedMimeType(): string | null {
    const types = [
      'video/webm;codecs=vp8,opus',
      'video/webm;codecs=vp9,opus',
      'video/webm',
      'video/mp4'
    ];

    for (const type of types) {
      if ((window as any).MediaRecorder?.isTypeSupported?.(type)) {
        return type;
      }
    }

    return null;
  }
}