export interface Petition {
    id: number;
    title: string;
    description: string;
    category: string;
    location: string;
    status: 'OPEN' | 'ACTIVE' | 'CLOSED' | 'PENDING';
    signatures: number;
    goal: number;
    createdBy: string;
    createdAt: string;
    updatedAt: string;
    }

    export interface CreatePetitionRequest { title: string; description: string; category: string; location: string; goal: number; }
    export interface UpdatePetitionRequest { title?: string; description?: string; category?: string; status?: string; goal?: number; }

    export interface PageResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
    }
    