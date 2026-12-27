import { Component } from '@angular/core';

@Component({
  selector: 'app-speech-test',
  standalone:false,
  templateUrl: './speech-test.component.html',
  styleUrl: './speech-test.component.scss'
})
export class SpeechTestComponent {
  recognition: any = null;

  status = 'Idle';
  transcript = '';
  finalTranscript = '';
  errorMessage = '';
  supported = false;

  constructor() {
    const SpeechRecognitionApi =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    this.supported = !!SpeechRecognitionApi;

    if (this.supported) {
      this.recognition = new SpeechRecognitionApi();
      this.recognition.lang = 'fa-IR'; // you can change to 'en-US' for English test
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;

      this.recognition.onstart = () => {
        this.status = 'Listening...';
        this.errorMessage = '';
        console.log('SpeechRecognition started');
      };

      this.recognition.onaudiostart = () => {
        console.log('Audio capture started');
      };

      this.recognition.onsoundstart = () => {
        console.log('Sound detected');
      };

      this.recognition.onspeechstart = () => {
        console.log('Speech detected');
      };

      this.recognition.onresult = (event: any) => {
        let interim = '';
        let finalText = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const text = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalText += text + ' ';
          } else {
            interim += text + ' ';
          }
        }

        this.transcript = interim.trim();

        if (finalText.trim()) {
          this.finalTranscript = (this.finalTranscript + ' ' + finalText).trim();
        }

        console.log('Interim:', this.transcript);
        console.log('Final:', this.finalTranscript);
      };

      this.recognition.onerror = (event: any) => {
        this.status = 'Error';
        this.errorMessage = event.error || 'Unknown error';
        console.error('SpeechRecognition error:', event);
      };

      this.recognition.onend = () => {
        this.status = 'Stopped';
        console.log('SpeechRecognition ended');
      };
    }
  }

  startRecognition() {
    if (!this.recognition) {
      this.status = 'SpeechRecognition not supported';
      return;
    }

    this.transcript = '';
    this.finalTranscript = '';
    this.errorMessage = '';

    try {
      this.recognition.start();
    } catch (err: any) {
      this.status = 'Start failed';
      this.errorMessage = err?.message || 'Could not start recognition';
      console.error(err);
    }
  }

  stopRecognition() {
    if (this.recognition) {
      this.recognition.stop();
    }
  }
}