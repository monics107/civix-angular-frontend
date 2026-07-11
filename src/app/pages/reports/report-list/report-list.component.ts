import { Component, inject, OnInit } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { RouterModule } from '@angular/router';
    import { MatCardModule } from '@angular/material/card';
    import { MatButtonModule } from '@angular/material/button';
    import { MatIconModule } from '@angular/material/icon';
    import { MatSelectModule } from '@angular/material/select';
    import { FormsModule } from '@angular/forms';
    import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
    import { ReportService } from '../../../services/report.service';
    import { ToastService } from '../../../services/toast.service';
    import { Report } from '../../../models/report.model';

    @Component({
    selector: 'app-report-list',
    standalone: true,
    imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule, MatIconModule, MatSelectModule, FormsModule, MatPaginatorModule],
    templateUrl: './report-list.component.html',
    styleUrl: './report-list.component.css'
    })
    export class ReportListComponent implements OnInit {
    private reportService = inject(ReportService);
    private toast = inject(ToastService);
    reports: Report[] = [];
    totalElements = 0;
    page = 0;
    pageSize = 10;
    selectedStatus = '';
    statuses = ['', 'PENDING', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];

    ngOnInit(): void { this.load(); }

    load(): void {
      this.reportService.getReports(this.page, this.pageSize, this.selectedStatus || undefined).subscribe({
        next: (res) => { this.reports = res.content; this.totalElements = res.totalElements; },
        error: () => this.toast.error('Failed to load reports.')
      });
    }

    onPage(e: PageEvent): void { this.page = e.pageIndex; this.pageSize = e.pageSize; this.load(); }
    }
    