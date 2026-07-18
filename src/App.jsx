import Students from './components/Students'
import Favorite from './components/Favourite'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from "react";
import StudentContext from "./components/StudentContext";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Vetri', favourite: false },
    { id: 2, name: 'Shakthi', favourite: false },
    { id: 3, name: 'Ritheesh', favourite: false }
  ]);
  return (
    <>
      <StudentContext.Provider value={{students, setStudents}}>
        <div>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Students />} />
              <Route path="/Favorite" element={<Favorite />} />
            </Routes>
          </BrowserRouter>
        </div>
      </StudentContext.Provider>

    </>
  )
}

export default App
