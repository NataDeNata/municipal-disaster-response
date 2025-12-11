import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FirebaseService } from './services/firebase.service';
interface IncidentReport {
  id?: string;
  date: string;
  location: string;
  type: string;
  damageLevel: 'None' | 'Minor' | 'Moderate' | 'Severe';
  remarks?: string;
}
@Component({
  selector: 'app-incident-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './incident-reports.component.html',
  styleUrls: ['./incident-reports.component.css']
})
export class IncidentReportsComponent implements OnInit, OnDestroy {
  reports: IncidentReport[] = [];
  newDate = '';
  newLocation = '';
  newType = '';
  newDamageLevel: IncidentReport['damageLevel'] = 'None';
  newRemarks = '';
  private unsubscribeSnapshot: any;
  constructor(private fb: FirebaseService) {}
  ngOnInit() {
    this.unsubscribeSnapshot = this.fb.onCollectionSnapshot('disaster_incidents',
      (items: any[]) => {
        this.reports = items;
      });
  }
  ngOnDestroy() {
    if (this.unsubscribeSnapshot) this.unsubscribeSnapshot();
  }
  async addReport() {
    if (!this.newDate || !this.newLocation || !this.newType) return;
    await this.fb.add('disaster_incidents', {
      date: this.newDate,
      location: this.newLocation,
      type: this.newType,
      damageLevel: this.newDamageLevel,
      remarks: this.newRemarks
    });
    this.newDate = '';
    this.newLocation = '';
    this.newType = '';
    this.newDamageLevel = 'None';
    this.newRemarks = '';
  }
  async removeReport(id?: string) {
    if (!id) return;
    await this.fb.remove('disaster_incidents', id);
  }
}
