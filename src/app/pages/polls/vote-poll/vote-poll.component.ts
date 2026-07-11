import { Component, inject, OnInit } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { RouterModule, ActivatedRoute, Router } from '@angular/router';
    import { MatCardModule } from '@angular/material/card';
    import { MatButtonModule } from '@angular/material/button';
    import { MatIconModule } from '@angular/material/icon';
    import { MatRadioModule } from '@angular/material/radio';
    import { FormsModule } from '@angular/forms';
    import { PollService } from '../../../services/poll.service';
    import { ToastService } from '../../../services/toast.service';
    import { Poll } from '../../../models/poll.model';

    @Component({
    selector: 'app-vote-poll',
    standalone: true,
    imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule, MatRadioModule, FormsModule],
    templateUrl: './vote-poll.component.html',
    styleUrl: './vote-poll.component.css'
    })
    export class VotePollComponent implements OnInit {
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private pollService = inject(PollService);
    private toast = inject(ToastService);
    poll: Poll | null = null;
    selectedOption: number | null = null;
    submitting = false;

    ngOnInit(): void {
      const id = Number(this.route.snapshot.paramMap.get('id'));
      this.pollService.getPollById(id).subscribe({
        next: (p) => { this.poll = p; },
        error: () => this.toast.error('Failed to load poll.')
      });
    }

    vote(): void {
      if (!this.poll || this.selectedOption === null) return;
      this.submitting = true;
      this.pollService.votePoll(this.poll.id, { optionId: this.selectedOption }).subscribe({
        next: () => { this.toast.success('Vote submitted!'); this.router.navigate(['/polls', this.poll!.id, 'results']); },
        error: () => { this.submitting = false; this.toast.error('Failed to submit vote.'); }
      });
    }
    }
    