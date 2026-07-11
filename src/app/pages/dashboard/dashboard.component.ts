import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { PetitionService } from '../../services/petition.service';
import { ToastService } from '../../services/toast.service';
import { Petition } from '../../models/petition.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, MatSelectModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private auth = inject(AuthService);
  private petitionService = inject(PetitionService);
  private toast = inject(ToastService);

  get user() { return this.auth.getUser(); }
  get firstName(): string { return this.user?.fullName?.split(' ')[0] ?? 'there'; }

  petitions: Petition[] = [];
  selectedCategory = 'All Categories';
  categories = ['All Categories', 'Environment', 'Infrastructure', 'Education', 'Public Safety', 'Transportation', 'Healthcare', 'Housing'];

  // Mock stats for citizen
  stats = { myPetitions: 12, addressed: 8, pollsJoined: 5, supporters: 240 };

  // Mock petition data shown when backend is offline
  mockPetitions: Petition[] = [
    { id: 1, title: 'Repair Main Road', description: 'The main road near the market has large potholes causing accidents.', category: 'Infrastructure', status: 'OPEN', location: 'Chennai', signatures: 410, goal: 500, createdBy: 'citizen1', createdAt: '2026-01-01', updatedAt: '2026-01-01' },
    { id: 2, title: 'Street Light Maintenance', description: 'Several street lights are broken in our area for over 3 months.', category: 'Infrastructure', status: 'ACTIVE', location: 'Chennai', signatures: 290, goal: 300, createdBy: 'citizen2', createdAt: '2026-02-01', updatedAt: '2026-02-01' },
    { id: 3, title: 'New Public Park', description: 'We need a new public park in the residential area for children.', category: 'Environment', status: 'OPEN', location: 'Chennai', signatures: 100, goal: 400, createdBy: 'citizen3', createdAt: '2026-03-01', updatedAt: '2026-03-01' }
  ];

  ngOnInit(): void { this.loadPetitions(); }

  loadPetitions(): void {
    const cat = this.selectedCategory !== 'All Categories' ? this.selectedCategory : undefined;
    this.petitionService.getAllPetitions(0, 10, cat).subscribe({
      next: (res) => { this.petitions = res.content; },
      error: () => { this.petitions = this.mockPetitions; }
    });
  }

  get displayPetitions(): Petition[] {
    if (this.petitions.length > 0) return this.petitions;
    if (this.selectedCategory === 'All Categories') return this.mockPetitions;
    return this.mockPetitions.filter(p => p.category === this.selectedCategory);
  }
}
