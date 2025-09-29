import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Selection {
  id: string;
  match: string;
  market: string;
  price: number;
  stake?: number;
}

@Injectable({ providedIn: 'root' })
export class BetSlipService {
  private _selections = new BehaviorSubject<Selection[]>([]);
  selections$ = this._selections.asObservable();

  get selections() { return this._selections.value; }

  add(selection: Selection) {
    const exists = this.selections.find(s => s.id === selection.id);
    if (!exists) {
      this._selections.next([...this.selections, { ...selection, stake: 0 }]);
    } else {
      this.remove(selection.id);
    }
  }

  remove(id: string) {
    this._selections.next(this.selections.filter(s => s.id !== id));
  }

  updateStake(id: string, stake: number) {
    const updated = this.selections.map(s => s.id === id ? { ...s, stake } : s);
    this._selections.next(updated);
  }

  clear() {
    this._selections.next([]);
  }

  get totalStake() {
    return this.selections.reduce((s, sel) => s + (sel.stake || 0), 0);
  }

  get potentialReturn() {
    if (this.selections.length === 0) return 0;
    const totalOdds = this.selections.reduce((acc, sel) => acc * sel.price, 1);
    const stake = this.totalStake;
    return +(stake * totalOdds).toFixed(2);
  }
}
