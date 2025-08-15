import { NodeArea } from "./NodeArea";
import { NodeHQ } from "./NodeHQ";
import { NodeStore } from "./NodeStore";

// --- not very useful at this project scope but facilitates potential scalability

// defines the methods the builder has to implement
// ensures the Builder builds consistently

export interface TreeBuilderContract {
    createHQNode(id: string, name: string): NodeHQ;
    createAreaNode(id: string, name: string, parent: NodeTree, manager?: string): NodeArea;
    createStoreNode(id: string, name: string, parent: NodeTree): NodeStore;
    getRoot(): NodeHQ | null;
}

