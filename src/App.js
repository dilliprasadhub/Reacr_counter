import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function Counter(){
  const [count ,setCount ]=  useState(23)
  return (
    <div>
     
      <h1>Simple Cunter App</h1>
      <h2>{count}</h2>
      <button onClick={() => setCount(count+1)}>Increment</button>
      <button onClick={() => setCount(count-1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );

}

function App() {

  return<>
  <Counter/>
  <Counter/>
  <Counter/>
  
  </>
   
}

export default App;
