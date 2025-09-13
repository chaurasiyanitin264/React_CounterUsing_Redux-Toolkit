import { useDispatch, useSelector } from "react-redux";
import { Decrement, IncreMent } from "./counterSlice";

const App=()=>{
  const mydata=useSelector((state)=>state.counter.cnt);
  const dispatch=useDispatch();
  return(
    <>
    <div>{mydata}</div>
    <button onClick={()=>{dispatch(IncreMent())}}>Increment</button>
   
    <button onClick={()=>{
dispatch(Decrement())
    }}>Decrement</button>
    </>
  )
}
export default App;