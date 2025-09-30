import { useState } from "react";
function StudentInput({onCreateStudent}) {
    const[name,setname] = useState("");
    const[math,setmath] = useState("");
    const[eng,seteng] = useState("");
    const[sci,setsci] = useState("");

    function onChangeName(e){
        setname(e.target.value)
    }
    function onChangeMath(e){
        setmath(e.target.value)
    }
    function onChangeEng(e){
        seteng(e.target.value)
    }
    function onChangeSci(e){
        setsci(e.target.value)
    }
    function addStudent() {
        onCreateStudent(name,math,eng,sci); //부모 app에서 받아온 함수호출
        //다시 입력란 초기화
        setname("");
        setmath("");
        seteng("");
        setsci("");
    
    }

    return(
        <div className="StudentInput">
            <input type="text" value={name} placeholder="이름" onChange={onChangeName} />
            <input type="number" value={math} placeholder="수학" onChange={onChangeMath} />
            <input type="number" value={eng} placeholder="영어" onChange={onChangeEng}/>
            <input type="number" value={sci} placeholder="과학" onChange={onChangeSci} />
            <button onClick={addStudent}>추가</button>
        </div>
    );
}
export default StudentInput;