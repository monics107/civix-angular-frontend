import { Component, inject, OnInit } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { RouterModule, ActivatedRoute } from '@angular/router';
    import { MatCardModule } from '@angular/material/card';
    import { MatButtonModule } from '@angular/material/button';
    import { MatIconModule } from '@angular/material/icon';
    import { MatProgressBarModule } from '@angular/material/progress-bar';
    import { PollService } from '../../../services/poll.service';
    import { ToastService } from '../../../services/toast.service';
    import { Poll, PollOption } from '../../../models/poll.model';

    @Component({
    selector: 'app-poll-results',
    standalone: true,
    imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule, MatProgressBarModule],
    templateUrl: './poll-results.component.html',
    styleUrl: './poll-results.component.css'
    })
    export class PollResultsComponent implements OnInit {
    private route = inject(ActivatedRoute);
    private pollService = inject(PollService);
    private toast = inject(ToastService);
    poll: Poll | null = null;

    ngOnInit(): void {
      const id = Number(this.route.snapshot.paramMap.get('id'));
      this.pollService.getPollResults(id).subscribe({
        next: (p) => { this.poll = p; },
        error: () => this.toast.error('Failed to load results.')
      });
    }

    pct(opt: PollOption): number {
      if (!this.poll || this.poll.totalVotes === 0) return 0;
      return Math.round((opt.votes / this.poll.totalVotes) * 100);
    }
    }
    