import { NodeStore } from "./NodeStore";

export interface Employee {
    id: string;
    name: string;
    store?: NodeStore;
}