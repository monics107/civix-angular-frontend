export interface PageResponse<T> { content: T[]; totalElements: number; totalPages: number; number: number; size: number; }
export interface PollOption { id: number; text: string; votes: number; }

    export interface Poll {
    id: number;
    title: string;
    description: string;
    options: PollOption[];
    status: 'OPEN' | 'CLOSED';
    createdBy: string;
    createdAt: string;
    endDate: string;
    totalVotes: number;
    userVoted?: boolean;
    userVoteOptionId?: number;
    }

    export interface CreatePollRequest { title: string; description: string; options: string[]; endDate: string; }
    export interface VotePollRequest { optionId: number; }
    