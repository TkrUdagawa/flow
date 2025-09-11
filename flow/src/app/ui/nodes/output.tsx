import { useCallback } from "react";

import { Handle } from "@xyflow/react";

import '@xyflow/react/dist/style.css';

export default function OutputNode(props) {
  const onChange = useCallback((evt) => {
    console.log(evt.target.value);
  }, []);
 
  return (
    <div className='rounded-md bg-white shadow-xl'>
      <p
        className={'rounded-t-md px-2 py-1 bg-green-500 text-white text-sm'}
      >
        Output
      </p>
      <div>
        <label htmlFor="text" className={'rounded-t-md px-2 py-1 text-sm'}>Target:</label>
        <input id="text" name="text" onChange={onChange} className="nodrag" />
      </div>
      <Handle type="source" position="bottom" />
      <Handle type="target" position="top" />
    </div>
  );
}   