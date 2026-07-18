import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import StudentContext from './StudentContext'




function Students() {
    const { students, setStudents } = useContext(StudentContext);
    const[newstudent,setNewStudent] = useState('');

    //var favouriteStudents = students.filter(student => student.favourite);

    function addFavourite(studentId) {
        setStudents(students.map(student => {
            if (student.id === studentId) {
                return { ...student, favourite: true };
            }
            return student;
        }));
    }

    function handleInputChange(event) {
        setNewStudent(event.target.value);
    }
    function addStudent(name) {
        setStudents([...students, { id: students.length + 1, name: name, favourite: false }]);
    }

    return (
        <div>
            <div className="bg-[#cff4f7] text-black text-xl p-4 flex flex-col items-center height-screen">
                <div className="mb-4">
                    <Link to="/" className="underline mr-5 text-blue-500">Students</Link>
                    <Link to="/Favorite" className="underline text-blue-500">Favourite Students</Link>
                </div>
                <div>
                    <table className="border-separate border-spacing-y-4">
                        <tbody>
                            {students.map(student => (
                                <tr key={student.id}>
                                    <td className="pr-5">{student.id}. {student.name} </td>
                                    <td className="pl-5"><button
                                        disabled={student.favourite}
                                        className={`text-white p-2 rounded ${student.favourite
                                            ? "bg-gray-400 cursor-not-allowed"
                                            : "bg-[#2f8389]"
                                            }`}
                                        onClick={() => addFavourite(student.id)}
                                    >
                                        Add Favourite
                                    </button></td>
                                </tr>))}
                        </tbody>
                    </table>
                    <div className="flex gap-5">
                        <input type="text" placeholder="Student Name" className="p-2 border border-black rounded-md bg-transparent" value={newstudent} onChange={handleInputChange}></input>
                        <button className="bg-black text-white p-2 rounded" onClick={() => addStudent(newstudent)}>Add</button>
                    </div>
                </div>               
            </div>
        </div>
    )
}
export default Students

