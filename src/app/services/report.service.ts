import { Injectable, inject } from '@angular/core';
    import { HttpClient, HttpParams } from '@angular/common/http';
    import { Observable } from 'rxjs';
    import { environment } from '../../environments/environment';
    import { Report, PageResponse, CreateReportRequest } from '../models/report.model';

    type ReportPage = PageResponse<Report>;

    @Injectable({ providedIn: 'root' })
    export class ReportService {
    private http = inject(HttpClient);
    private baseUrl = `${environment.apiUrl}/reports`;

    getReports(page = 0, size = 10, status?: string): Observable<ReportPage> {
      let params = new HttpParams().set('page', page).set('size', size);
      if (status) params = params.set('status', status);
      return this.http.get<ReportPage>(this.baseUrl, { params });
    }

    getReportById(id: number): Observable<Report> {
      return this.http.get<Report>(`${this.baseUrl}/${id}`);
    }

    createReport(data: CreateReportRequest): Observable<Report> {
      return this.http.post<Report>(this.baseUrl, data);
    }
    }
    