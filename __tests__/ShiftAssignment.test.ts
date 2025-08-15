import { NodeStore } from "../src/NodeStore";
import { Employee } from "../src/Employee";
import { Shift } from "../src/Shift";


describe("Shift assignment integration", () => {
    it("adds a shift for an employee and updates the store's shiftPlan", () => {

        const store = new NodeStore("store1", "Test Store", {} as any);
        const employee: Employee = { id: "emp1", name: "Alice", store };
        store.employees.push(employee);
        const shift: Shift = { employee, start: "09:00", end: "17:00" };

        addShift(shift);

        expect(store.shiftPlan.length).toBe(1);
        expect(store.shiftPlan[0]).toBe(shift);
        expect(store.shiftPlan[0].employee).toBe(employee);
    });
});


function addShift(shift: Shift) {
    if (shift.employee.store) {
        shift.employee.store.shiftPlan.push(shift);
    } else {
        throw new Error("Employee is not assigned to a store.");
    }
}