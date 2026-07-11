import { Component, inject, OnInit } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { RouterModule, ActivatedRoute } from '@angular/router';
    import { MatCardModule } from '@angular/material/card';
    import { MatButtonModule } from '@angular/material/button';
    import { MatIconModule } from '@angular/material/icon';
    import { MatProgressBarModule } from '@angular/material/progress-bar';
    import { MatDividerModule } from '@angular/material/divider';
    import { PetitionService } from '../../../services/petition.service';
    import { ToastService } from '../../../services/toast.service';
    import { Petition } from '../../../models/petition.model';

    @Component({
    selector: 'app-petition-detail',
    standalone: true,
    imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule, MatProgressBarModule, MatDividerModule],
    templateUrl: './petition-detail.component.html',
    styleUrl: './petition-detail.component.css'
    })
    export class PetitionDetailComponent implements OnInit {
    private route = inject(ActivatedRoute);
    private petitionService = inject(PetitionService);
    private toast = inject(ToastService);
    petition: Petition | null = null;
    signing = false;

    ngOnInit(): void {
      const id = Number(this.route.snapshot.paramMap.get('id'));
      this.petitionService.getPetitionById(id).subscribe({
        next: (p) => { this.petition = p; },
        error: () => this.toast.error('Failed to load petition.')
      });
    }

    sign(): void {
      if (!this.petition) return;
      this.signing = true;
      this.petitionService.signPetition(this.petition.id).subscribe({
        next: () => { this.toast.success('You have signed this petition!'); this.petition!.signatures++; this.signing = false; },
        error: () => { this.toast.error('Failed to sign petition.'); this.signing = false; }
      });
    }

    get progress(): number {
      if (!this.petition) return 0;
      return Math.min((this.petition.signatures / this.petition.goal) * 100, 100);
    }
    }
    