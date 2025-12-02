import {
  ReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useState, useCallback } from "react";
import { TriggerSheet } from "./TriggerSheet";
import {
  PriceTrigger,
  type PriceTriggerMetadata,
} from "@/nodes/triggers/PriceTrigger";
import { Timer, type TimerNodeMetadata } from "@/nodes/triggers/Timer";
import type { TradingMetadata } from "@/nodes/actions/Lighter";
import { ActionSheet } from "./ActionSheet";

export type NodeKind =
  | "price-trigger"
  | "timer"
  | "hyperliquid"
  | "backpack"
  | "lighter";

const nodeTypes = {
  "price-trigger": PriceTrigger,
  timer: Timer,
  // lighter: Lighter,
  // hyperliquid: Lighter,
  // backpack: Lighter,
};

export type NodeMetadata =
  | TradingMetadata
  | PriceTriggerMetadata
  | TimerNodeMetadata;
interface NodeType {
  type: NodeKind;
  data: {
    kind: "action" | "trigger";
    metadata: NodeMetadata;
  };
  id: string;
  position: { x: number; y: number };
}

interface Edge {
  id: string;
  source: string;
  target: string;
}

function CreateWorkflow() {
  const [nodes, setNodes] = useState<NodeType[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectAction, setSelectedAction] = useState<{
    position: { x: number; y: number };
    startingNodeId: string;
  } | null>(null);

  const onNodesChange = useCallback(
    (changes) => setNodes((ns) => applyNodeChanges(changes, ns)),
    []
  );

  const onEdgesChange = useCallback(
    (changes) => setEdges((es) => applyEdgeChanges(changes, es)),
    []
  );

  const onConnect = useCallback(
    (params) => setEdges((es) => addEdge(params, es)),
    []
  );

  const onConnectEnd = useCallback((_, info) => {
    if (!info.isValid && info.fromNode) {
      setSelectedAction({
        startingNodeId: info.fromNode.id,
        position: info.fromNode.positionAbsolute,
      });
    }
  }, []);

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <TriggerSheet
        onSelect={(type, metadata) => {
          const id = crypto.randomUUID();
          setNodes((ns) => [
            ...ns,
            {
              id,
              type,
              data: { kind: "trigger", metadata },
              position: { x: 0, y: 0 },
            },
          ]);
        }}
      />

      {selectAction && (
        <ActionSheet
          onSelect={(type, metadata) => {
            const id = crypto.randomUUID();

            setNodes((ns) => [
              ...ns,
              {
                id,
                type,
                data: { kind: "action", metadata },
                position: selectAction.position,
              },
            ]);

            setEdges((es) => [
              ...es,
              {
                id: `${selectAction.startingNodeId}-${id}`,
                source: selectAction.startingNodeId,
                target: id,
              },
            ]);

            setSelectedAction(null);
          }}
        />
      )}

      <ReactFlow
        nodeTypes={nodeTypes}
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onConnectEnd={onConnectEnd}
        fitView
      />
    </div>
  );
}

export default CreateWorkflow;
