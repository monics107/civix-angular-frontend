import { Component, inject } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { FormBuilder, Validators, ReactiveFormsModule, FormArray } from '@angular/forms';
    import { Router, RouterModule } from '@angular/router';
    import { MatFormFieldModule } from '@angular/material/form-field';
    import { MatInputModule } from '@angular/material/input';
    import { MatButtonModule } from '@angular/material/button';
    import { MatIconModule } from '@angular/material/icon';
    import { MatDatepickerModule } from '@angular/material/datepicker';
    import { MatNativeDateModule } from '@angular/material/core';
    import { PollService } from '../../../services/poll.service';
    import { ToastService } from '../../../services/toast.service';

    @Component({
    selector: 'app-create-poll',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatDatepickerModule, MatNativeDateModule],
    templateUrl: './create-poll.component.html',
    styleUrl: './create-poll.component.css'
    })
    export class CreatePollComponent {
    private fb = inject(FormBuilder);
    private pollService = inject(PollService);
    private router = inject(Router);
    private toast = inject(ToastService);

    loading = false;
    minDate = new Date();

    form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', Validators.required],
      endDate: ['', Validators.required],
      options: this.fb.array([this.fb.control('', Validators.required), this.fb.control('', Validators.required)])
    });

    get options() { return this.form.get('options') as FormArray; }

    addOption(): void { this.options.push(this.fb.control('', Validators.required)); }
    removeOption(i: number): void { if (this.options.length > 2) this.options.removeAt(i); }

    onSubmit(): void {
      if (this.form.invalid) return;
      this.loading = true;
      const v = this.form.value;
      this.pollService.createPoll({
        title: v.title!, description: v.description!,
        options: v.options as string[],
        endDate: new Date(v.endDate!).toISOString()
      }).subscribe({
        next: () => { this.toast.success('Poll created!'); this.router.navigate(['/polls']); },
        error: () => { this.loading = false; this.toast.error('Failed to create poll.'); }
      });
    }
    }
    