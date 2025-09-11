"use client"


import { useState, useCallback } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge , Controls,
  Background,} from '@xyflow/react';
import InputNode from '@/app/ui/nodes/input';  
import ProcessNode from '@/app/ui/nodes/process';
import OutputNode from '@/app/ui/nodes/output';
import {HeroUIProvider} from "@heroui/react";

import '@xyflow/react/dist/style.css';

const initialNodes = [
  { id: 'n1', position: { x: 0, y: 0 }, data: { label: 'Node 1' }, type: 'inputNode'},
  { id: 'n2', position: { x: 0, y: 100 }, data: { label: 'Node 2' }, type: 'processNode'},
  { id: 'n3', position: { x: 100, y: 100 }, data: { label: 'Node 3' }, type: 'processNode'},
  { id: 'n4', position: { x: 100, y: 200 }, data: { label: 'Node 4' }, type: 'outputNode'},  
];

const initialEdges = [{ id: 'n1-n2', source: 'n1', target: 'n2' }];

const nodeTypes = {
  inputNode: InputNode,
  processNode: ProcessNode,
  outputNode: OutputNode,
};


export default function Home() {
    const [nodes, setNodes] = useState(initialNodes);
    const [edges, setEdges] = useState(initialEdges);

    const onNodesChange = useCallback(
        (changes) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
        [],
    );
    const onEdgesChange = useCallback(
        (changes) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
        [],
    );
    const onConnect = useCallback(
        (params) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
        [],
    );  

    return (
        <HeroUIProvider>
            <div className='w-xl'>
      <div style={{ width: '200vh', height: '100vh' }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}            
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            fitView>
        <Controls />
        <Background />
        </ReactFlow>
      </div>
      </div>
    </HeroUIProvider>      
    )

}