import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { EventsComponent } from './components/events/events.component';
import { BetslipComponent } from './components/betslip/betslip.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeaderComponent, SidebarComponent, EventsComponent, BetslipComponent],
  template: `
  <div class="app-shell">
    <div class="header">
      <app-header></app-header>
    </div>

    <aside class="sidebar">
      <app-sidebar></app-sidebar>
    </aside>

    <main class="center">
      <app-events></app-events>
    </main>

    <aside class="betslip">
      <app-betslip></app-betslip>
    </aside>
  </div>
  `,
  styles: [``]
})
export class AppComponent { }
