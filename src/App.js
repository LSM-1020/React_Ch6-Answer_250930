import { useRef, useState } from 'react';
import './App.css';
import StudentList from './component/StudentList';
import StudentInput from './component/StudentInput';
import TestComp from './component/TestComp';
function App() {

  const [students, setStudents] = useState([]);
  const idRef = useRef(0);
  function onCreateStudent(name,math,eng,sci){
    if(!name || !math || !eng || !sci) { //공백 발생시
      alert("빈칸을 입력해주세요")
      return;
    }
    if (/\d/.test(name)) { //숫자 한글자 정규표현식
    alert("이름에 숫자는 기입불가입니다");
    return;
    }
    const avg = ((Number(math)+Number(eng)+Number(sci))/3).toFixed(2);
    const newStudent = {
      id: idRef.current,
      name,
      math: math,
      eng: eng,
      sci: sci,
      avg: avg
    };
    setStudents([...students,newStudent]); //최신학생 뒤에 추가
    idRef.current += 1;
  };

  function deleteStudent(id) {
    setStudents(
      students.filter((student)=>(student.id !== id))
    );
  }

  return (
    <div className="App">
      <h2>학생 성적 관리</h2>
     <StudentInput onCreateStudent={onCreateStudent}/>
     <StudentList students={students} onDelete={deleteStudent}/>       
     <hr></hr>
     <TestComp />
    </div>
  );
}

export default App;
