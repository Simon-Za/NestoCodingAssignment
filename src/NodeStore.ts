import { Employee } from "./Employee";
import { Shift } from "./Shift";

export class NodeStore implements NodeTree {

    children: NodeTree[] = [];
    employees: Employee[] = [];
    shiftPlan: Shift[] = [];

    constructor(
        public id: string,
        public name: string,
        public parent: NodeTree
    ) { }
}