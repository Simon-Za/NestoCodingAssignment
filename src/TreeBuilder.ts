import { NodeArea } from "./NodeArea";
import { NodeHQ } from "./NodeHQ";
import { NodeStore } from "./NodeStore";
import { TreeBuilderContract } from "./TreeBuilderContract";


//BUILDER DESIGN PATTERN
// Builder lets us build the company organisation step by step
// ensures validity of states after construction
export class TreeBuilder implements TreeBuilderContract {

    // enforces that only one root node can be created by Builder
    private root: NodeHQ | null = null;

    //FACTORY (LIKE) DESIGN PATTERN
    // handles setup and linking of new nodes
    createHQNode(id: string, name: string): NodeHQ {
        if (this.root) throw new Error("HQNode already exists for this builder");
        this.root = new NodeHQ(id, name);
        return this.root;
    }

    createAreaNode(id: string, name: string, parent: NodeTree, manager?: string): NodeArea {
        const area = new NodeArea(id, name, parent, manager);
        parent.children.push(area);
        return area;
    }

    createStoreNode(id: string, name: string, parent: NodeTree): NodeStore {
        const store = new NodeStore(id, name, parent);
        parent.children.push(store);
        return store;
    }

    getRoot(): NodeHQ | null {
        return this.root;
    }
}
