import { Component, inject, OnInit } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { RouterModule } from '@angular/router';
    import { MatCardModule } from '@angular/material/card';
    import { MatButtonModule } from '@angular/material/button';
    import { MatIconModule } from '@angular/material/icon';
    import { MatChipsModule } from '@angular/material/chips';
    import { PollService } from '../../../services/poll.service';
    import { ToastService } from '../../../services/toast.service';
    import { Poll } from '../../../models/poll.model';

    @Component({
    selector: 'app-poll-list',
    standalone: true,
    imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule],
    templateUrl: './poll-list.component.html',
    styleUrl: './poll-list.component.css'
    })
    export class PollListComponent implements OnInit {
    private pollService = inject(PollService);
    private toast = inject(ToastService);
    polls: Poll[] = [];

    ngOnInit(): void {
      this.pollService.getAllPolls().subscribe({
        next: (res) => { this.polls = res.content; },
        error: () => this.toast.error('Failed to load polls.')
      });
    }
    }
    