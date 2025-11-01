import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { VideoPlayerComponent } from './video-player/video-player.component';
import { DataTableComponent } from './data-table/data-table.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, VideoPlayerComponent, DataTableComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular-video-player';
  currentView: 'video' | 'dataTable' = 'dataTable';

  showVideoPlayer() {
    this.currentView = 'video';
  }

  showDataTable() {
    this.currentView = 'dataTable';
  }
}
