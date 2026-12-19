import { useState } from 'react'
import { useSelector } from 'react-redux'
import { increment, decrement } from './redux/counterSlice'
import './App.css'
import { useDispatch } from 'react-redux'
import UserList from './UserList';

function App() {
  const dispatch = useDispatch();

  //object destructuring (nesne parçalama) ile const {value} şeklinde de yazabilirdik.

  const state = useSelector((store) => store.counter)
  console.log(state.value)
  return (
    <div className="app">
      <div>{state.value}</div>
      <div><button onClick={() => dispatch(increment())}>Arttır</button>
        <button onClick={() => dispatch(decrement())}>Azalt</button></div>

      <div>
        <UserList />
      </div>
    </div>


  )
}

export default App
