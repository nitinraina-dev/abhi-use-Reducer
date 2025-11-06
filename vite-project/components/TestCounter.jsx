import { useReducer } from "react"
 function nitin (state,action){
    if(action.type==="increment"){
        return state+action.howMuchToIncrease;
    }else if (action.type==="valueChanging"){
        return action.payload
    }

 }
function TestCounter() {

    const [number, abhi] = useReducer(nitin, 0)

    return (<>

        {number}
        <button onClick={()=>{
            abhi({type:"increment" , howMuchToIncrease : 2})
        }}>INCREMENT</button>

        <input type="text" onChange={(e)=>{
            abhi ({type:"valueChanging" , payload : e.target.value})
        }} />



    </>)
}

export default TestCounter