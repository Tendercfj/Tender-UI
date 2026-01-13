import { useCallback, useState } from "react";
import type { TreeNode, TreeProps } from "./type";
import "./style.css";
import { checkDown, deepClone } from "./utils";

const Tree: React.FC<TreeProps> = ({ data, onChecked }) => {
  const [treeData, setTreeData] = useState(data);

  // 仅向下级联：命中节点后，选中/取消其所有子孙；不影响祖先节点
  const cascadeDown = useCallback(
    (
      list: TreeNode[],
      targetId: TreeNode["id"],
      checked: boolean
    ): { nodes: TreeNode[]; target?: TreeNode } => {
      let targetNode: TreeNode | undefined;
      const nodes = list.map((item) => {
        if (item.id === targetId) {
          const next = checkDown(item, checked);
          targetNode = next;
          return next;
        }
        if (!item.children) return item;
        const childResult = cascadeDown(item.children, targetId, checked);
        if (childResult.target) targetNode = childResult.target;
        return { ...item, children: childResult.nodes };
      });
      return { nodes, target: targetNode } as {
        nodes: TreeNode[];
        target?: TreeNode;
      };
    },
    []
  );

  const handleChangeChecked = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, node: TreeNode) => {
      const checked = e.target.checked;
      const cloned = treeData.map(deepClone);
      const { nodes, target } = cascadeDown(cloned, node.id, checked);
      setTreeData(nodes);
      onChecked?.(target ?? { ...node, selected: checked });
    },
    [cascadeDown, onChecked, treeData]
  );

  const renderTree = useCallback(
    (list: TreeNode[]) => (
      <div>
        {list.map((n) => (
          <div key={n.id} className="tree-node">
            <label>
              <input
                type="checkbox"
                checked={n.selected}
                onChange={(e) => handleChangeChecked(e, n)}
              />
              <span>{n.name}</span>
            </label>
            {n.children && renderTree(n.children)}
          </div>
        ))}
      </div>
    ),
    [handleChangeChecked]
  );
  return <div>{renderTree(treeData)}</div>;
};

export default Tree;
