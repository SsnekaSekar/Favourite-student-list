import { useContext } from 'react'
import StudentContext from './StudentContext'
import { Link } from 'react-router-dom'
function Favorite() {
   
        const { students, setStudents } = useContext(StudentContext);

        const favouriteStudents = students.filter(
            student => student.favourite
        )

        function removeFavourite(studentId) {
            setStudents(students.map(student => {
                if (student.id === studentId) {
                    return { ...student, favourite: false };
                }
                return student;
            }));
        }

        return (
            <div>
                <div className="bg-[#cff4f7] text-black text-xl p-4 flex flex-col items-center">
                    <div className="mb-4">
                        <Link to="/" className="underline mr-5 text-blue-500">Students</Link>
                        <Link to="/Favorite" className="underline text-blue-500">Favourite Students</Link>
                    </div>
                    <div>
                        <table className="border-separate border-spacing-y-4">
                            <tbody>
                                {favouriteStudents.map(student => (
                                    <tr key={student.id}>
                                        <td className="pr-5">{student.id}. {student.name} </td>
                                        <td className="pl-5"><button className="text-white p-2 rounded bg-red-500" onClick={() => removeFavourite(student.id)}>
                                            Remove
                                        </button></td>
                                    </tr>))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        )
    }
    export default Favorite
