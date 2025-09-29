import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BetSlipService, Selection } from '../../services/betslip.service';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-betslip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [DecimalPipe],
  template: `
  <div>
    <div class="title">
      <div>Betslip</div>
      <div class="kv small">{{ selections.length }} selections</div>
    </div>

    <div *ngIf="selections.length === 0" class="card" style="text-align:center;color:var(--muted)">
      No selections — click an odd to add it.
    </div>

    <div *ngFor="let s of selections" class="selection">
      <div class="meta">
        <div style="font-weight:700">{{ s.match }}</div>
        <div class="small kv">{{ s.market }}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
        <div class="odds">{{ s.price | number: '1.2-2' }}</div>
        <div style="display:flex;gap:6px">
          <button class="btn ghost" (click)="remove(s.id)">Remove</button>
        </div>
      </div>

      <div style="width:100%;margin-top:8px">
        <input type="number" min="0" placeholder="Stake" [(ngModel)]="s.stake" (ngModelChange)="updateStake(s.id, $event)" />
      </div>
    </div>

    <div style="margin-top:auto">
      <div class="card" style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <div class="kv small">Total Stake</div>
          <div style="font-weight:800">{{ totalStake | number:'1.2-2' }}</div>
        </div>
        <div>
          <div class="kv small">Potential Return</div>
          <div style="font-weight:800;color:var(--accent)">{{ potentialReturn | number:'1.2-2' }}</div>
        </div>
      </div>

      <div style="display:flex;gap:8px;margin-top:10px">
        <button class="btn" [disabled]="selections.length===0" (click)="place()">Place Bet</button>
        <button class="btn ghost" (click)="clear()">Clear</button>
      </div>
    </div>
  </div>
  `,
  styles: [``]
})
export class BetslipComponent {
  selections: Selection[] = [];

  constructor(private betService: BetSlipService) {
    this.betService.selections$.subscribe(s => {
      // keep local reference with same objects to allow ngModel two-way on stake
      this.selections = s.map(x => ({ ...x }));
    });
  }

  remove(id: string) {
    this.betService.remove(id);
  }

  updateStake(id: string, stake: number) {
    const value = Number(stake) || 0;
    this.betService.updateStake(id, value);
  }

  clear() {
    this.betService.clear();
  }

  place() {
    // simple mock action — replace with real integration
    if (this.selections.length === 0) return;
    alert(`Placing bet — Stake: ${this.totalStake.toFixed(2)}, Potential Return: ${this.potentialReturn.toFixed(2)}`);
    this.clear();
  }

  get totalStake() {
    return this.betService.totalStake;
  }

  get potentialReturn() {
    return this.betService.potentialReturn;
  }
}
