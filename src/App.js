import React from 'react';
import { useSelector } from 'react-redux';
import RoutingComponent from './Routing';
import FloatingChatbot from './components/FloatingChatbot';

function App() {
  // Example of using Redux state
  const counter = useSelector(state => state.counter.value);
  
  return (
    <>
      <RoutingComponent />
      <FloatingChatbot />
    </>
  );
}

export default App;