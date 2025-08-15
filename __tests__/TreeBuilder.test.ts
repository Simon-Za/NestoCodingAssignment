
import { TreeBuilder } from "../src/TreeBuilder";
import { NodeHQ } from "../src/NodeHQ";
import { NodeArea } from "../src/NodeArea";
import { NodeStore } from "../src/NodeStore";

describe("TreeBuilder", () => {
    
    it("creates a HQNode as root", () => {
        const builder = new TreeBuilder();
        const hq = builder.createHQNode("hq1", "Headquarters");
        expect(hq).toBeInstanceOf(NodeHQ);
        expect(hq.id).toBe("hq1");
        expect(hq.name).toBe("Headquarters");
        expect(builder.getRoot()).toBe(hq);
    });

    it("creates an AreaNode and links it to the root", () => {
        const builder = new TreeBuilder();
        const hq = builder.createHQNode("hq1", "Headquarters");
        const area = builder.createAreaNode("area1", "Area 1", hq, "Manager 1");
        expect(area).toBeInstanceOf(NodeArea);
        expect(area.id).toBe("area1");
        expect(area.name).toBe("Area 1");
        expect(area.manager).toBe("Manager 1");
        expect(area.parent).toBe(hq);
        expect(hq.children).toContain(area);
    });

    it("creates an AreaNode as a child of another AreaNode", () => {
        const builder = new TreeBuilder();
        const hq = builder.createHQNode("hq1", "Headquarters");
        const area1 = builder.createAreaNode("area1", "Area 1", hq, "Manager 1");
        const subArea = builder.createAreaNode("area2", "Area 2", area1, "Manager 2");
        expect(subArea).toBeInstanceOf(NodeArea);
        expect(subArea.id).toBe("area2");
        expect(subArea.name).toBe("Area 2");
        expect(subArea.manager).toBe("Manager 2");
        expect(subArea.parent).toBe(area1);
        expect(area1.children).toContain(subArea);
        expect(area1.parent).toBe(hq);
    });

    it("creates a StoreNode and links it to an AreaNode", () => {
        const builder = new TreeBuilder();
        const hq = builder.createHQNode("hq1", "Headquarters");
        const area = builder.createAreaNode("area1", "Area 1", hq, "Manager 1");
        const store = builder.createStoreNode("store1", "Store 1", area);
        expect(store).toBeInstanceOf(NodeStore);
        expect(store.id).toBe("store1");
        expect(store.name).toBe("Store 1");
        expect(store.parent).toBe(area);
        expect(area.children).toContain(store);
        expect(area.parent).toBe(hq);
    });
});
