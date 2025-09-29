import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div style="display:flex;align-items:center;gap:12px;width:100%">
    <div class="logo">
      <div class="mark">B</div>
      <div>
        <div style="font-weight:800">BetLite</div>
        <div class="small">Live Markets</div>
      </div>
    </div>

    <div style="flex:1"></div>

    <div class="search" style="width:420px;">
      <input [(ngModel)]="search" placeholder="Search events, teams or markets" style="width:100%;background:transparent;border:none;color:var(--white);outline:none" />
      <div class="small kv">Ctrl+K</div>
    </div>

    <div style="display:flex;gap:8px;align-items:center">
      <button class="btn ghost">Login</button>
      <button class="btn">Join</button>
    </div>
  </div>
  `,
  styles: [``]
})
export class HeaderComponent {
  search = '';
}
