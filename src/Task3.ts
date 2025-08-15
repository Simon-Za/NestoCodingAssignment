//AUFGABE 3:
//Display shifts from each store

import { NodeStore } from "./NodeStore";
import { Shift } from "./Shift";


export function runTask3(task2Data) {

    console.log("\n --- Task 3 ---")


    const { hq, employee01, employee02, employee03, employee04, employee05, employee06 } = task2Data;

    //assigns shifts to employees and adds them to the store's plan
    const shifts: Shift[] = [
        { employee: employee01, start: "08:00", end: "16:00" },
        { employee: employee02, start: "10:00", end: "14:00" },
        { employee: employee03, start: "13:00", end: "23:00" },
        { employee: employee04, start: "12:00", end: "18:00" },
        { employee: employee05, start: "12:00", end: "20:00" },
        { employee: employee06, start: "11:00", end: "13:00" },
        { employee: employee06, start: "15:00", end: "21:00" },
    ];

    shifts.forEach(addShift);

    //traverses the tree, looks for shifts and prints them
    printStoreShift(hq);

}


function addShift(shift: Shift) {
    if (shift.employee.store) {
        shift.employee.store.shiftPlan.push(shift);
    }
    else {
        console.error("Employee is not assigned to a store");
    }
}


function printStoreShift(node: NodeTree): void {
    if (node instanceof NodeStore) {
        console.log(`\nTime table ${node.name}:`);
        if (node.shiftPlan.length === 0) {
            console.log("No shifts assigned");
        }
        else {
            node.shiftPlan.forEach(shift =>
                console.log(`* ${shift.employee.name}: ${shift.start} - ${shift.end}`),
            );
        }
    }
    for (const child of node.children) {
        printStoreShift(child);
    }
}