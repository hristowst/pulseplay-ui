import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OddsTileComponent } from '../odds-tile/odds-tile.component';
import { BetSlipService } from '../../services/betslip.service';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, OddsTileComponent],
  template: `
  <div class="card" *ngFor="let day of fixtures">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <div style="font-weight:800">{{ day.date }}</div>
      <div class="small kv">{{ day.league }}</div>
    </div>

    <div *ngFor="let m of day.matches" class="match">
      <div class="teams">
        <div style="font-weight:700">{{ m.home }} <span class="small kv">v</span> {{ m.away }}</div>
        <div class="small kv">{{ m.venue }}</div>
      </div>

      <div class="odds-row">
        <app-odds-tile
          *ngFor="let o of m.odds; let i = index"
          [label]="o.label"
          [price]="o.price"
          [selected]="isSelected(m.id, o)"
          (select)="toggleSelection(m, o)">
        </app-odds-tile>
      </div>

      <div class="time">{{ m.time }}</div>
    </div>
  </div>
  `,
  styles: [``]
})
export class EventsComponent {
  fixtures = [
    {
      date: 'Today — Sep 29, 2025',
      league: 'Premier League',
      matches: [
        {
          id: 'm1', home: 'Arsenal', away: 'Chelsea', venue: 'Emirates', time: '19:45', odds: [
            { label: '1', price: 1.85 }, { label: 'X', price: 3.6 }, { label: '2', price: 4.2 }
          ]
        },
        {
          id: 'm2', home: 'Man United', away: 'Liverpool', venue: 'Old Trafford', time: '21:00', odds: [
            { label: '1', price: 2.45 }, { label: 'X', price: 3.2 }, { label: '2', price: 2.9 }
          ]
        },
      ]
    },
    {
      date: 'Tomorrow — Sep 30, 2025',
      league: 'LaLiga',
      matches: [
        {
          id: 'm3', home: 'Real Madrid', away: 'Barcelona', venue: 'Santiago Bernabéu', time: '20:00', odds: [
            { label: '1', price: 2.15 }, { label: 'X', price: 3.4 }, { label: '2', price: 3.1 }
          ]
        },
      ]
    }
  ];

  constructor(private betService: BetSlipService) { }

  toggleSelection(match: any, odd: any) {
    const selection = {
      id: `${match.id}_${odd.label}`,
      match: `${match.home} v ${match.away}`,
      market: odd.label,
      price: odd.price
    };
    this.betService.add(selection);
  }

  isSelected(matchId: string, odd: any) {
    const id = `${matchId}_${odd.label}`;
    return this.betService.selections.some(s => s.id === id);
  }
}
