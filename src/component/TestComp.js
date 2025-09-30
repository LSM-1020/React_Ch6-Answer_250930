import { useReducer } from "react";
function reducer(state,action) {
    //(state,action) -> (현재변수값,촉발함수dispatch에서 보내준 action type객체)
    switch (action.type) {
        case "INCREASE":
            return state + action.data;
        case "DECREASE":
            return state - action.data;
        case "INIT":
            return state = action.data;
        default:
            return state;
    }

}

function TestComp() {


    const [count, dispatch] = useReducer(reducer,0);
    // const [count,setCount] = useState(0);

    // const onIncrease=() => { //상태 변화 코드
    //     setCount(count+1);
    // }
    // const onDecrease = ()=> {
    //     setCount(count-1);
    // }

    return(
    <div>
        <h2>테스트 컴포넌트</h2>
        <h2>{count}</h2>
        <div>
            <button onClick={()=>dispatch({type:"INCREASE",data:1})} >증가</button>
            <button onClick={()=>dispatch({type:"DECREASE",data:1})} >감소</button>
            <button onClick={()=>dispatch({type:"INIT",data:0})} >초기화</button>
        </div>
    </div>
    );
}
export default TestComp;