export interface WorkingDay {
    open: string;
    close: string;
}

export interface WorkingHours {
    monday: WorkingDay | null;
    tuesday: WorkingDay | null;
    wednesday: WorkingDay | null;
    thursday: WorkingDay | null;
    friday: WorkingDay | null;
    saturday: WorkingDay | null;
    sunday: WorkingDay | null;
}

export interface Store {
    _id: string;
    name: string;
    address: string;
    city: string;
    phone: string;
    rating: number;
    workingHours: WorkingHours;
    status: "OPEN" | "CLOSE" | null;
}