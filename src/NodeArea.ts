export class NodeArea implements NodeTree {

    children: NodeTree[] = [];

    constructor(
        public id: string,
        public name: string,
        public parent: NodeTree,
        public manager: string = "Unassigned",
    ) { }
}