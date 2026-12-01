export interface Room {
    id: number;
    name: string;
    notes: [string];
    capacity: number;
    science_lab: boolean;
    computer_lab: boolean;
}