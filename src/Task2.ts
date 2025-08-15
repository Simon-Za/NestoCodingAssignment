//AUFGABE 2:
//Display all employees from each store

import { Employee } from "./Employee";
import { NodeArea } from "./NodeArea";
import { NodeStore } from "./NodeStore";
import { sortAlphabetically } from "./SortAlphabetically";


export function runTask2(task1Data) {

    console.log("\n --- Task 2 ---")


    //create new Managers and assign them to areas
    const managerAssignments = [
        { area: task1Data.areaGermany, manager: "Alice" },
        { area: task1Data.areaSouth, manager: "Bob" },
        { area: task1Data.areaNorth, manager: "Klaus" },
        { area: task1Data.areaDiözeseRottenburgStuttgart, manager: "Bischof Klaus Krämer" },
    ];
    managerAssignments.forEach(({ area, manager }) => addManager(area, manager));


    // create new Employees, assign them to a store and put them into the employees List
    const employeeData = [
        { name: "Claus", store: task1Data.storeHamburg },
        { name: "Claire", store: task1Data.storeHamburg },
        { name: "Emil", store: task1Data.storeStuttgart },
        { name: "Fred", store: task1Data.storeMünchen },
        { name: "Daisy", store: task1Data.storeKarlsruhe },
        { name: "Daniel", store: task1Data.storeKarlsruhe },
    ];

    const employees: Employee[] = employeeData.map(data => {
        const employee: Employee = { id: crypto.randomUUID(), name: data.name };
        addEmployee(data.store, employee);
        return employee;
    });

    const [employee01, employee02, employee03, employee04, employee05, employee06] = employees;


    console.log(`\nEmployees of ${task1Data.hq.name}:`);
    printStoreEmployees(task1Data.hq);


    return {
        ...task1Data,
        employee01,
        employee02,
        employee03,
        employee04,
        employee05,
        employee06
    }
}


function addManager(area: NodeArea, manager: string) {
    area.manager = manager;
}


function addEmployee(store: NodeStore, employee: Employee) {
    store.employees.push(employee);
    employee.store = store;
}


function printStoreEmployees(root: NodeTree): void {

    const employees = collectEmployees(root);
    //output will be alphabetically sorted !!BUT!! doesnt fit the required output => might be a mistake in the Task?
    sortAlphabetically(employees);
    if (employees.length === 0) {
        console.log("No employees assigned to any store.");
    } else {
        for (const emp of employees) {
            console.log(`* ${emp.name}`);
        }
    }
}


function collectEmployees(node: NodeTree, employees: Employee[] = []): Employee[] {
    if (node instanceof NodeStore) {
        employees.push(...node.employees);
    }
    for (const child of node.children) {
        collectEmployees(child, employees);
    }
    return employees;
}
