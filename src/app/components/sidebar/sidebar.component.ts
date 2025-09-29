import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <div style="font-weight:700">Sports</div>
      <div class="kv small">Live</div>
    </div>

    <div *ngFor="let s of sports" style="display:flex;justify-content:space-between;align-items:center;padding:8px;border-radius:6px;margin-bottom:6px;cursor:pointer">
      <div style="display:flex;gap:8px;align-items:center">
        <div style="width:36px;height:24px;background:rgba(255,255,255,0.02);border-radius:4px;display:flex;align-items:center;justify-content:center;font-weight:700">
          {{ s.name.charAt(0) }}
        </div>
        <div>
          <div style="font-weight:600">{{ s.name }}</div>
          <div class="small kv">{{ s.markets }} markets</div>
        </div>
      </div>
      <div class="small kv">▶</div>
    </div>
  </div>
  `,
  styles: [``]
})
export class SidebarComponent {
  sports = [
    { id: 'football', name: 'Football', markets: 1423 },
    { id: 'tennis', name: 'Tennis', markets: 289 },
    { id: 'basketball', name: 'Basketball', markets: 410 },
    { id: 'esports', name: 'Esports', markets: 70 },
    { id: 'virtuals', name: 'Virtuals', markets: 12 },
  ];
}
