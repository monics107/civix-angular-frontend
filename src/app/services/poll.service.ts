import { Injectable, inject } from '@angular/core';
    import { HttpClient, HttpParams } from '@angular/common/http';
    import { Observable } from 'rxjs';
    import { environment } from '../../environments/environment';
    import { Poll, PageResponse, CreatePollRequest, VotePollRequest } from '../models/poll.model';

    type PollPage = PageResponse<Poll>;

    @Injectable({ providedIn: 'root' })
    export class PollService {
    private http = inject(HttpClient);
    private baseUrl = `${environment.apiUrl}/polls`;

    getAllPolls(page = 0, size = 10): Observable<PollPage> {
      const params = new HttpParams().set('page', page).set('size', size);
      return this.http.get<PollPage>(this.baseUrl, { params });
    }

    getPollById(id: number): Observable<Poll> {
      return this.http.get<Poll>(`${this.baseUrl}/${id}`);
    }

    createPoll(data: CreatePollRequest): Observable<Poll> {
      return this.http.post<Poll>(this.baseUrl, data);
    }

    votePoll(pollId: number, data: VotePollRequest): Observable<Poll> {
      return this.http.post<Poll>(`${this.baseUrl}/${pollId}/vote`, data);
    }

    getPollResults(pollId: number): Observable<Poll> {
      return this.http.get<Poll>(`${this.baseUrl}/${pollId}/results`);
    }
    }
    