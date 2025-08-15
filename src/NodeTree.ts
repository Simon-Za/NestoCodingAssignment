interface NodeTree {
    id: string;
    name: string;
    parent?: NodeTree; //useless for now, but enables us to traverse the tree backwards; supports scalability
    children: NodeTree[];
}
