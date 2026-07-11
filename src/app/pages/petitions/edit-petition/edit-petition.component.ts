import { Component, inject, OnInit } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
    import { Router, ActivatedRoute, RouterModule } from '@angular/router';
    import { MatFormFieldModule } from '@angular/material/form-field';
    import { MatInputModule } from '@angular/material/input';
    import { MatButtonModule } from '@angular/material/button';
    import { MatIconModule } from '@angular/material/icon';
    import { MatSelectModule } from '@angular/material/select';
    import { PetitionService } from '../../../services/petition.service';
    import { ToastService } from '../../../services/toast.service';

    @Component({
    selector: 'app-edit-petition',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSelectModule],
    templateUrl: './edit-petition.component.html',
    styleUrl: './edit-petition.component.css'
    })
    export class EditPetitionComponent implements OnInit {
    private fb = inject(FormBuilder);
    private petitionService = inject(PetitionService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);
    private toast = inject(ToastService);

    petitionId = 0;
    loading = false;
    categories = ['Environment', 'Infrastructure', 'Education', 'Public Safety', 'Transportation', 'Healthcare', 'Housing', 'Other'];
    statuses = ['OPEN', 'ACTIVE', 'CLOSED', 'PENDING'];

    form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(10)]],
      description: ['', [Validators.required, Validators.minLength(50)]],
      category: ['', Validators.required],
      status: ['OPEN', Validators.required],
      goal: [1000, [Validators.required, Validators.min(10)]]
    });

    ngOnInit(): void {
      this.petitionId = Number(this.route.snapshot.paramMap.get('id'));
      this.petitionService.getPetitionById(this.petitionId).subscribe({
        next: (p) => this.form.patchValue({ title: p.title, description: p.description, category: p.category, status: p.status, goal: p.goal }),
        error: () => this.toast.error('Failed to load petition.')
      });
    }

    onSubmit(): void {
      if (this.form.invalid) return;
      this.loading = true;
      const raw = this.form.getRawValue();
      const payload = {
        title: raw.title ?? undefined,
        description: raw.description ?? undefined,
        category: raw.category ?? undefined,
        status: raw.status ?? undefined,
        goal: raw.goal ?? undefined,
      };
      this.petitionService.updatePetition(this.petitionId, payload).subscribe({
        next: () => { this.toast.success('Petition updated!'); this.router.navigate(['/petitions', this.petitionId]); },
        error: () => { this.loading = false; this.toast.error('Failed to update.'); }
      });
    }
    }
    