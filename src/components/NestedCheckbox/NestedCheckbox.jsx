import React, { useState } from 'react';
import { nestedData } from './nestedData';

function CheckBoxItem({ nodes, checkedState, setChecked }) {
  const updateChildren = (node, value, newState) => {
    newState[node.id] = value;
    node.children?.forEach((child) => updateChildren(child, value, newState));
  };

  const updateParent = (nodesList, newState) => {
    nodesList.forEach((node) => {
      if (node.children) {
        updateParent(node.children, newState);
        const allChecked = node.children.every((c) => newState[c.id]);
        newState[node.id] = allChecked;
      }
    });
  };

  const handleChange = (node, checked) => {
    const newState = { ...checkedState };
    updateChildren(node, checked, newState);
    updateParent(nestedData, newState);
    setChecked(newState);
  };

  return (
    <ul>
      {nodes.map((node) => (
        <li key={node.id}>
          <label>
            <input
              type="checkbox"
              checked={!!checkedState[node.id]}
              onChange={(e) => handleChange(node, e.target.checked)}
            />
            {node.label}
          </label>
          {node.children && (
            <CheckBoxItem nodes={node.children} checkedState={checkedState} setChecked={setChecked} />
          )}
        </li>
      ))}
    </ul>
  );
}

export default function NestedCheckboxTree() {
  const [checkedState, setCheckedState] = useState({});

  const allIds = (nodes) =>
    nodes.reduce((acc, node) => {
      acc.push(node.id);
      if (node.children) acc.push(...allIds(node.children));
      return acc;
    }, []);

  const allNodeIds = allIds(nestedData);

  const allChecked = allNodeIds.every((id) => checkedState[id]);
  const someChecked = allNodeIds.some((id) => checkedState[id]);

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    const newState = {};
    allNodeIds.forEach((id) => (newState[id] = checked));
    setCheckedState(newState);
  };

  return (
    <div>
      <label>
        <input type="checkbox" checked={allChecked} onChange={handleSelectAll} />
        Select All
      </label>
      <CheckBoxItem nodes={nestedData} checkedState={checkedState} setChecked={setCheckedState} />
      <pre>{JSON.stringify(checkedState, null, 2)}</pre>
    </div>
  );
}
