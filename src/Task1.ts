//AUFGABE 1:
//Display all Stores of the Company


import { NodeStore } from "./NodeStore";
import { sortAlphabetically } from "./SortAlphabetically";
import { TreeBuilder } from "./TreeBuilder";


export function runTask1() {

    console.log("\n --- Task 1 ---")

    // Creating the Tree using a Builder
    const builder = new TreeBuilder();
    const hq = builder.createHQNode("hq", "BestFood Company");
    const areaGermany = builder.createAreaNode("DE", "Deutschland", hq);
    const areaSouth = builder.createAreaNode("süd", "Süd", areaGermany);
    const areaNorth = builder.createAreaNode("nord", "Nord", areaGermany);
    const areaDiözeseRottenburgStuttgart = builder.createAreaNode("dRB", "Diözese Rottenburg-Stuttgart", areaSouth);
    const storeHamburg = builder.createStoreNode("storeHh", "Hamburg", areaGermany);
    const storeKarlsruhe = builder.createStoreNode("storeKa", "Karlsruhe", areaSouth);
    const storeFreiburg = builder.createStoreNode("storeFr", "Freiburg", areaDiözeseRottenburgStuttgart);
    const storeKiel = builder.createStoreNode("storeKi", "Kiel", areaNorth);
    const storeStuttgart = builder.createStoreNode("storeS", "Stuttgart", areaDiözeseRottenburgStuttgart);
    const storeMünchen = builder.createStoreNode("storeMn", "München", areaSouth);


    printStores(hq);


    return {
        hq,
        areaGermany,
        areaSouth,
        areaNorth,
        areaDiözeseRottenburgStuttgart,
        storeFreiburg,
        storeHamburg,
        storeKarlsruhe,
        storeKiel,
        storeMünchen,
        storeStuttgart
    }
}


function printStores(node: NodeTree): void {
    console.log(`\nStores of ${node.name}:`);

    //stores are accumulated in colelctStores bc recursion makes for unreliable sorting
    const stores = collectStores(node);

    // stores are sorted alphabetically; better usability
    sortAlphabetically(stores);

    for (const store of stores) {
        console.log(`* ${store.name} (${store.id})`);
    }
}


function collectStores(node: NodeTree, stores: NodeStore[] = []): NodeStore[] {
    if (node instanceof NodeStore) {
        stores.push(node);
    }
    for (const child of node.children) {
        collectStores(child, stores);
    }
    return stores;
}
