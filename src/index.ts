import { runTask1 } from "./Task1";
import { runTask2 } from "./Task2";
import { runTask3 } from "./Task3";
import { exportJson } from "./ExportJson";


//creates the organisation tree and prints all stores
const task1Data = runTask1();

//adds managers to areas and employees to stores and prints all employees
const task2Data = runTask2(task1Data);

//assigns shifts to employees in a store and prints out the shift plans of all stores
runTask3(task2Data);

//exports the whole tree to json, so it can be used elsewhere
exportJson(task1Data);