import * as fs from "fs";

//Converts the task1Data object to json outpout
export function exportJson(task1Data) {

    const treeData = treeToPlain(task1Data.hq);
    
    fs.writeFileSync("tree.json", JSON.stringify(treeData, null, 2), "utf-8");
}



// converts tree nodes to plain objects
function treeToPlain(node: NodeTree): any {
    return {
        id: node.id,
        name: node.name,
        manager: (node as any).manager, // if present
        employees: (node as any).employees?.map(e => ({ id: e.id, name: e.name })),
        shiftPlan: (node as any).shiftPlan?.map((s: any) => ({
            employeeId: s.employee.id,
            start: s.start,
            end: s.end
        })),
        children: node.children.map(child => treeToPlain(child))
    };
}