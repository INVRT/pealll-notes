import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { forkJoin } from 'rxjs';
import { RouterModule } from '@angular/router';

// Lucide icons
import {
  LucideActivity,
  LucideCheckCircle2,
  LucideXCircle,
  LucideArrowUpRight,
  LucideArrowDownLeft,
  LucideUsers,
  LucideCreditCard,
  LucideUser,
  LucideScanFace
} from '@lucide/angular';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    CurrencyPipe,
    // Lucide
    LucideActivity,
    LucideCheckCircle2,
    LucideXCircle,
    LucideArrowUpRight,
    LucideArrowDownLeft,
    LucideUsers,
    LucideCreditCard,
    LucideUser,
    LucideScanFace
  ],
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.css'
})
export class AccountsComponent implements OnInit {
  currentAccountId = signal<number | null>(null);
  currentAccount = signal<any>(null);
  isLoading = signal<boolean>(true);

  // KPI Metrics
  totalTransactions = signal<number>(0);
  successfulTransactions = signal<number>(0);
  failedTransactions = signal<number>(0);
  totalAmountTransferred = signal<number>(0);
  totalAmountReceived = signal<number>(0);
  mostTransactedPerson = signal<{ name: string; count: number }>({ name: '', count: 0 });
  topRecipients = signal<any[]>([]);

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadAccounts();
  }

  loadAccounts() {
    this.isLoading.set(true);
    forkJoin({
      account: this.api.getAccount(),
      history: this.api.getHistory()
    }).subscribe({
      next: (result) => {
        if (result.account) {
          this.currentAccountId.set(result.account.id);
          this.currentAccount.set(result.account);
        }
        this.calculateAnalytics(result.history || []);
        this.isLoading.set(false);
      },
      error: () => {
        this.isLoading.set(false);
      }
    });
  }

  calculateAnalytics(transactions: any[]) {
    this.totalTransactions.set(transactions.length);

    this.successfulTransactions.set(transactions.filter(t => t.status === 'SUCCESS').length);
    this.failedTransactions.set(transactions.filter(t => t.status === 'FAILED').length);

    let sentTotal = 0;
    let receivedTotal = 0;

    transactions.forEach((tx: any) => {
      if (tx.status === 'SUCCESS') {
        if (tx.fromAccountId === this.currentAccountId()) {
          sentTotal += Number(tx.amount);
        } else {
          receivedTotal += Number(tx.amount);
        }
      }
    });

    this.totalAmountTransferred.set(sentTotal);
    this.totalAmountReceived.set(receivedTotal);

    const personCount: { [key: string]: number } = {};

    transactions.forEach((tx: any) => {
      const otherParty = tx.fromAccountId === this.currentAccountId()
        ? tx.toAccountHolderName
        : tx.fromAccountHolderName;

      if (otherParty) {
        personCount[otherParty] = (personCount[otherParty] || 0) + 1;
      }
    });

    let maxCount = 0;
    let maxPerson = '';
    for (const [person, count] of Object.entries(personCount)) {
      if (count > maxCount) {
        maxCount = count;
        maxPerson = person;
      }
    }

    this.mostTransactedPerson.set({ name: maxPerson, count: maxCount });

    const topList = Object.entries(personCount)
      .map(([person, count]) => ({
        name: person,
        count: count
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    this.topRecipients.set(topList);
  }
}
