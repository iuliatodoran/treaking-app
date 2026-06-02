export interface TrailDto {
    id: number;
    name: string;
    description?: string;
    difficulty: "easy" | "moderate" | "hard";
    length?: number;
    elevation?: number;
    timeEstimated?: string; // ISO format
    location?: string;
    createdAt?: string;
    updatedAt?: string;
    geomJson?: string;
}
