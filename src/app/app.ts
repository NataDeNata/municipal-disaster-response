import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReliefDistributionComponent } from './relief-distribution.component';
import { EvacuationStatusComponent } from './evacuation-status.component';
import { IncidentReportsComponent } from './incident-reports.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ReliefDistributionComponent, EvacuationStatusComponent, IncidentReportsComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'municipal-disaster-response2';
}
