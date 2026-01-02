export type Category = {
    id: number;
    name: string;
}

export type Activity = {
    id: string; // Unique identifier for the activity
    category: number; // Category ID
    name: string;
    calories: number;
}