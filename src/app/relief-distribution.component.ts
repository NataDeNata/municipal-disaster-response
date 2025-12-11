import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FirebaseService } from './services/firebase.service';
import { Subscription } from 'rxjs';
interface Distribution {
  id?: string;
  date: string;
  barangay: string;
  numberOfFamilies: number;
  reliefItems: string;
  distributedBy: string;
}
@Component({
  selector: 'app-relief-distribution',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './relief-distribution.component.html',
  styleUrls: ['./relief-distribution.component.css']
})
export class ReliefDistributionComponent implements OnInit, OnDestroy {
  distributions: Distribution[] = [];
  editingId: string | null = null;
  date = '';
  barangay = '';
  numberOfFamilies: number | null = null;
  reliefItems = '';
  distributedBy = '';
  private unsubscribeSnapshot: any;
  constructor(private fb: FirebaseService) {}
  ngOnInit() {
    this.unsubscribeSnapshot =
      this.fb.onCollectionSnapshot('relief_distributions', (items: any[]) => {
        this.distributions = items;
      });
  }
  ngOnDestroy() {
    if (this.unsubscribeSnapshot) this.unsubscribeSnapshot();
  }
  async addOrUpdate() {
    if (!this.date || !this.barangay || !this.numberOfFamilies || !this.reliefItems || !this.distributedBy) return;
    const payload = {
      date: this.date,
      barangay: this.barangay,
      numberOfFamilies: this.numberOfFamilies,
      reliefItems: this.reliefItems,
      distributedBy: this.distributedBy
    };
    if (this.editingId) {
      await this.fb.update('relief_distributions', this.editingId, payload);
      this.editingId = null;
    } else {
      await this.fb.add('relief_distributions', payload);
    }
    this.resetForm();
  }
  editDistribution(d: any) {
    this.editingId = d.id;
    this.date = d.date;
    this.barangay = d.barangay;
    this.numberOfFamilies = d.numberOfFamilies;
    this.reliefItems = d.reliefItems;
    this.distributedBy = d.distributedBy;
  }
  async removeDistribution(id?: string) {
    if (!id) return;
    await this.fb.remove('relief_distributions', id);
  }
  resetForm() {
    this.date = '';
    this.barangay = '';
    this.numberOfFamilies = null;
    this.reliefItems = '';
    this.distributedBy = '';
    this.editingId = null;
  }
}
