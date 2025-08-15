import { Employee } from "./Employee";

export interface Shift {
    employee: Employee;
    start: string;
    end: string;
}