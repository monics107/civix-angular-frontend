import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipSet, MatChip } from '@angular/material/chips';
import { AuthService } from '../../services/auth.service';

interface PendingPetition {
  id: number; title: string; area: string; status: string; action: 'pending' | 'approved' | 'rejected';
}

@Component({
  selector: 'app-official-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule, MatChipSet, MatChip],
  templateUrl: './official-dashboard.component.html',
  styleUrl: './official-dashboard.component.css'
})
export class OfficialDashboardComponent {
  private auth = inject(AuthService);
  get user() { return this.auth.getUser(); }

  stats = { totalPetitions: 145, pendingReview: 18, approved: 102, rejected: 25 };

  pendingPetitions: PendingPetition[] = [
    { id: 1, title: 'Repair Main Road',       area: 'Kodambakkam', status: 'Pending', action: 'pending' },
    { id: 2, title: 'Street Light Issue',      area: 'Nungambakkam', status: 'Pending', action: 'pending' },
    { id: 3, title: 'Garbage Collection Fix',  area: 'Adyar',       status: 'Pending', action: 'pending' },
    { id: 4, title: 'Park Renovation Request', area: 'Anna Nagar',  status: 'Pending', action: 'pending' },
    { id: 5, title: 'Water Supply Issue',      area: 'Velachery',   status: 'Pending', action: 'pending' },
  ];

  approve(p: PendingPetition) { p.action = 'approved'; p.status = 'Approved'; this.stats.approved++; this.stats.pendingReview--; }
  reject(p: PendingPetition)  { p.action = 'rejected'; p.status = 'Rejected'; this.stats.rejected++; this.stats.pendingReview--; }
}
