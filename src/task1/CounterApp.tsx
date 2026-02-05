import React from 'react';
import StepCounter from './StepCounter';

const CounterApp: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Lab 3.1: Advanced Counter with State</h1>
      <p style={{ color: '#666' }}>
        This app demonstrates React props and state management using useState.
        Each counter maintains independent state (count, history, operations).
        Props (initialValue, step) configure each counter instance.
      </p>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {/* Counter 1: default values */}
        <StepCounter 
          initialValue={0}
          step={1}
        />
        
        {/* Counter 2: custom values */}
        <StepCounter 
          initialValue={10}
          step={5}
        />
        
        {/* Counter 3: another example */}
        <StepCounter 
          initialValue={-5}
          step={2}
        />
      </div>

      <div style={{ marginTop: '40px', borderTop: '1px solid #ccc', paddingTop: '20px' }}>
        <h3>Explanation: Props vs State</h3>
        <p>
          <strong>Props</strong> (initialValue, step) are passed from parent to child and are immutable within the child.
          They configure the initial behavior of the component.
        </p>
        <p>
          <strong>State</strong> (count, history, operationCount) is managed internally by the component.
          When state changes, the component re-renders. Each counter instance has its own independent state.
        </p>
        <p>
          In this example, props define the starting point and increment size, while state tracks the current count,
          history of changes, and number of operations performed.
        </p>
      </div>
    </div>
  );
};

export default CounterApp;