import type { TreeNode, TreeProps } from "./type";


// 深度克隆一份节点（树节点）
export const deepClone = (n:TreeNode):TreeNode => (
  {
    ...n,
    children: n.children?.map(deepClone)!
  }
)

// 自上而下：改当前节点 + 所有子孙
export const checkDown = (node:TreeNode, checked:boolean):TreeNode =>{
  const cur = {...node, selected: checked}
  if(cur.children){
    cur.children = cur.children.map(child => checkDown(child, checked))
  }
  return cur
}

// 自下而上：根据孩子重新计算父节点 selected
export const checkUp = (treeNode:TreeNode[]):TreeNode[] => {
  return treeNode.map((node) => {
    if (!node.children || node.children.length === 0) return node; // 叶子节点，无需修正
    const children = checkUp(node.children);
    const allTrue = children.every((c) => c.selected);
    const allFalse = children.every((c) => !c.selected);
    return { ...node, selected: allTrue, children };
  });
}