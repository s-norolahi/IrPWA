import { Component } from '@angular/core';

@Component({
  selector: 'app-audio-test',
  standalone:false,
  templateUrl: './audio-test.component.html',
  styleUrl: './audio-test.component.scss'
})
export class AudioTestComponent {

  stream: MediaStream | null = null;
  audioContext!: AudioContext;
  analyser!: AnalyserNode;
  volume = 0;
  status = 'Idle';

  async startMicTest() {
    try {
      this.status = 'Requesting microphone...';

      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: false
      });

      this.status = 'Microphone active';

      this.audioContext = new AudioContext();
      const source = this.audioContext.createMediaStreamSource(this.stream);

      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 512;

      source.connect(this.analyser);

      const data = new Uint8Array(this.analyser.frequencyBinCount);

      const update = () => {
        this.analyser.getByteFrequencyData(data);

        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          sum += data[i];
        }

        this.volume = Math.round(sum / data.length);

        requestAnimationFrame(update);
      };

      update();

    } catch (err) {
      this.status = 'Mic error';
      console.error(err);
    }
  }

  stopMicTest() {
    if (this.stream) {
      this.stream.getTracks().forEach(t => t.stop());
      this.stream = null;
    }

    if (this.audioContext) {
      this.audioContext.close();
    }

    this.volume = 0;
    this.status = 'Stopped';
  }
}