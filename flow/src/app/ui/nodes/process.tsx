import { useCallback } from "react";

import { Handle, NodeResizer } from "@xyflow/react";

import '@xyflow/react/dist/style.css';

export default function ProcessNode(props) {
  const onChange = useCallback((evt) => {
    console.log(evt.target.value);
  }, []);
 
  return (
    <>
    <div className='rounded-md bg-white shadow-xl'>
    <NodeResizer />
      <p
        className={'rounded-t-md px-2 py-1 bg-blue-500 text-white text-sm'}
      >
        Process
      </p>
      <div>
        <label htmlFor="text" className={'rounded-t-md px-2 py-1 text-sm'}>type:</label>
      </div>
      <Handle type="source" position="bottom" />
      <Handle type="target" position="top" />

    </div>
    </>
  );
}   