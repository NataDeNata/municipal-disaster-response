import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FirebaseService } from './services/firebase.service';
interface EvacCenter {
  id?: string;
  centerName: string;
  barangay: string;
  capacity?: number;
  currentPopulation?: number;
  status?: 'Open' | 'Closed' | 'Full';
}
@Component({
  selector: 'app-evacuation-status',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './evacuation-status.component.html',
  styleUrls: ['./evacuation-status.component.css']
})
export class EvacuationStatusComponent implements OnInit, OnDestroy {
  centers: EvacCenter[] = [];
  newCenterName = '';
  newBarangay = '';
  newCapacity: number | null = null;
  private unsubscribeSnapshot: any;
  constructor(private fb: FirebaseService) {}
  ngOnInit() {
    this.unsubscribeSnapshot = this.fb.onCollectionSnapshot('evacuation_centers',
      (items: any[]) => {
        this.centers = items;
      });
  }
  ngOnDestroy() {
    if (this.unsubscribeSnapshot) this.unsubscribeSnapshot();
  }
  async addCenter() {
    if (!this.newCenterName || !this.newBarangay || !this.newCapacity) return;
    await this.fb.add('evacuation_centers', {
      centerName: this.newCenterName,
      barangay: this.newBarangay,
      capacity: this.newCapacity,
      currentPopulation: 0,
      status: 'Open'
    });
    this.newCenterName = '';
    this.newBarangay = '';
    this.newCapacity = null;
  }
  async updatePopulation(center: EvacCenter, change: number) {
    if (!center.id) return;
    const current = typeof center.currentPopulation === 'number' ? center.currentPopulation : 0;
    const cap = typeof center.capacity === 'number' ? center.capacity : 0;
    const newPopulation = Math.max(0, Math.min(cap, current + change));
    const newStatus = newPopulation >= cap ? 'Full' : 'Open';
    await this.fb.update('evacuation_centers', center.id, { currentPopulation: newPopulation, status: newStatus });
  }
  async closeCenter(center: EvacCenter) {
    if (!center.id) return;
    await this.fb.update('evacuation_centers', center.id, { status: 'Closed' });
  }
}
