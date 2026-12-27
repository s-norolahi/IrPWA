import { Component, ElementRef, ViewChild, OnInit, OnDestroy, Output, EventEmitter, AfterViewInit } from '@angular/core';
import { FaceMesh, Results } from '@mediapipe/face_mesh';
import { Camera } from '@mediapipe/camera_utils';

@Component({
  standalone: false,
  selector: 'app-video-authorization',
  templateUrl: './video-authorization.component.html',
  styleUrls: ['./video-authorization.component.scss']
})
export class VideoAuthorizationComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('video') videoElement!: ElementRef<HTMLVideoElement>;
  @Output() videoReady = new EventEmitter<any>();

  // State flags
  faceInFrame = false;
  headMovedLeft = false;
  headMovedRight = false;
  headMovementVerified = false;
  speechVerified = false;
  recording = false;
speechFeedback!:string;
  // MediaPipe & Recording
  faceMesh!: FaceMesh;
  camera!: Camera;
  mediaRecorder!: MediaRecorder;
  stream!: MediaStream;
  chunks: Blob[] = [];

  // Calibration baseline
  baselineX: number | null = null;
  movementThreshold = 0.08; // Sensitivity threshold for head turn/movement

  phrase = "من این قرارداد را مطالعه کرده و آن را تایید می‌کنم";

  constructor() { }

  ngOnInit() {
    this.initFaceMesh();
  }

  async ngAfterViewInit() {
    await this.startCamera();
    this.startSpeechRecognition();
  }

  initFaceMesh() {
    this.faceMesh = new FaceMesh({
      locateFile: (file) => {
        return `/assets/mediapipe/face_mesh/${file}`;
      }
    });
    // this.faceMesh = new FaceMesh({
    //   locateFile: (file) =>
    //     `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
    // });
    this.faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5
    });

    this.faceMesh.onResults((results) => this.processFaceResults(results));
  }

  async startCamera() {
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false
      });

      this.videoElement.nativeElement.srcObject = this.stream;

      this.camera = new Camera(this.videoElement.nativeElement, {
        onFrame: async () => {
          await this.faceMesh.send({ image: this.videoElement.nativeElement });
        },
        width: 640,
        height: 480
      });

      this.camera.start();
      this.startRecording();
    } catch (err) {
      console.error("Camera failed", err);
      alert("خطا در دسترسی به دوربین");
    }
  }

  processFaceResults(results: Results) {

    if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
      const landmarks = results.multiFaceLandmarks[0];


      const nose = landmarks[1];


      this.faceInFrame = (nose.x > 0.25 && nose.x < 0.75 && nose.y > 0.25 && nose.y < 0.75);

      if (this.faceInFrame) {

        if (this.baselineX === null) {
          this.baselineX = nose.x;
        }


        if (nose.x < this.baselineX - this.movementThreshold) {
          this.headMovedLeft = true;
        }
        if (nose.x > this.baselineX + this.movementThreshold) {
          this.headMovedRight = true;
        }


        if (this.headMovedLeft && this.headMovedRight) {
          this.headMovementVerified = true;
          this.checkAndStop();
        }
      }
    } else {
      this.faceInFrame = false;
      this.baselineX = null;
    }
  }
previewStream!: MediaStream;
recordStream!: MediaStream;
recognition: any;
  startSpeechRecognition() {
    const SpeechRec = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SpeechRec) {
      console.error("Speech Recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRec();

    // Settings for better mobile compatibility
    recognition.lang = 'fa-IR';
    recognition.continuous = true;
    recognition.interimResults = true; // IMPORTANT: helps fire results faster on mobile
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      
    };

    recognition.onresult = (event: any) => {
      

      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          console.log("Final phrase:", transcript);
          this.verifyText(transcript);
        } else {
          interimTranscript += transcript;
          // Even if not final, try to verify to make it feel faster
          this.verifyText(interimTranscript);
        }
      }
    };

    recognition.onerror = (event: any) => {
      alert("Speech Recognition Error:");
      // If it stops due to 'no-speech', restart it
      if (event.error === 'no-speech' || event.error === 'network') {
        setTimeout(() => recognition.start(), 1000);
      }
    };

    recognition.onend = () => {
      console.log("Recognition ended.");
      // If not verified yet, restart it automatically
      if (!this.speechVerified) {
        recognition.start();
      }
    };

    try {
      recognition.start();
    } catch (e) {
      console.error("Recognition start exception:", e);
    }
  }



  verifyEnglishText(text: string) {
    console.log("Evaluating:", text);
    // Flexible matching
    if (text.includes("authorize") || text.includes("contract")) {
      this.speechVerified = true;
      //this.speechFeedback = "Speech Verified ✅";
      this.checkAndStop();
    }
  }


  // Helper to normalize and check Persian text
  verifyText(text: string) {
    const normalized = text.replace(/[\u200c\u200b]/g, ' ').trim();
    console.log("Checking text:", normalized);

    // Check for keywords instead of the whole long sentence (more reliable)
    const keywords = ["تایید", "قرارداد", "مطالعه", "قبول"];
    const matchCount = keywords.filter(word => normalized.includes(word)).length;

    if (matchCount >= 2 || normalized.includes("تایید می‌کنم")) {
      this.speechVerified = true;
      console.log("Speech Verified! ✅");
      this.checkAndStop();
    }
  }


  startRecording() {
    this.chunks = [];
    this.mediaRecorder = new MediaRecorder(this.stream);
    this.mediaRecorder.ondataavailable = (e) => this.chunks.push(e.data);
    this.mediaRecorder.onstop = () => {
      const blob = new Blob(this.chunks, { type: 'video/webm' });
      this.videoReady.emit({
        video: blob,
        face: this.captureFrame()
      });
    };
    this.mediaRecorder.start();
    this.recording = true;
  }

  checkAndStop() {
    // Requirements: Face inside frame + Head movement verified + Said Phrase
    if (this.speechVerified && this.headMovementVerified && this.faceInFrame) {
      setTimeout(() => {
        if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
          this.mediaRecorder.stop();
          this.recording = false;
        }
      }, 1500);
    }
  }

  captureFrame() {
    const canvas = document.createElement('canvas');
    const video = this.videoElement.nativeElement;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/png');
  }

  ngOnDestroy() {
    this.camera?.stop();
    this.stream?.getTracks().forEach(t => t.stop());
  }
}
