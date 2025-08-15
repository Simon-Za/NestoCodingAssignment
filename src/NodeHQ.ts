export class NodeHQ implements NodeTree {

   children: NodeTree[] = [];

   constructor(
      public id: string,
      public name: string
   ) { }
}