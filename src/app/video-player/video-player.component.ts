import { Component, ElementRef, ViewChild, AfterViewInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './video-player.component.html',
  styleUrls: ['./video-player.component.css']
})
export class VideoPlayerComponent implements AfterViewInit {
  @ViewChild('videoPlayer', { static: false }) videoRef!: ElementRef<HTMLVideoElement>;
  @Output() navigateToTable = new EventEmitter<void>();

  videoUrl = 'assets/sample_video.mp4';
  isPlaying = false;
  currentTime = 0;
  duration = 0;
  playbackRate = 1;
  thumbnails: { time: number; url: string }[] = [];
  loadingThumbnails = false;

  ngAfterViewInit() {
    const video = this.videoRef.nativeElement;

    video.addEventListener('loadedmetadata', () => {
      this.duration = video.duration;
      this.generateThumbnails();
    });

    video.addEventListener('timeupdate', () => {
      this.currentTime = video.currentTime;
    });
  }

  togglePlay() {
    const video = this.videoRef.nativeElement;
    if (video.paused) {
      video.play();
      this.isPlaying = true;
    } else {
      video.pause();
      this.isPlaying = false;
    }
  }

  skip(seconds: number) {
    const video = this.videoRef.nativeElement;
    video.currentTime = Math.min(Math.max(video.currentTime + seconds, 0), this.duration);
  }

  changeSpeed(rate: number) {
    const video = this.videoRef.nativeElement;
    video.playbackRate = rate;
    this.playbackRate = rate;
  }

  scrub(event: any) {
    const value = event.target.value;
    this.videoRef.nativeElement.currentTime = value;
  }

  jumpTo(time: number) {
    const video = this.videoRef.nativeElement;
    video.currentTime = time;
    video.pause();
    this.isPlaying = false;
  }

  private generateThumbnails() {
    const video = this.videoRef.nativeElement;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    this.loadingThumbnails = true;
    const interval = 10; // every 10 seconds
    const thumbs: { time: number; url: string }[] = [];

    video.pause();
    let current = 0;

    const captureNext = () => {
      if (current > video.duration) {
        this.thumbnails = thumbs;
        this.loadingThumbnails = false;
        video.currentTime = 0;
        return;
      }

      video.currentTime = current;
      video.addEventListener('seeked', () => {
        canvas.width = video.videoWidth / 4;
        canvas.height = video.videoHeight / 4;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageUrl = canvas.toDataURL('image/jpeg');
        thumbs.push({ time: current, url: imageUrl });

        current += interval;
        captureNext();
      }, { once: true });
    };

    captureNext();
  }

  onNavigateToTable() {
    this.navigateToTable.emit();
  }
}
