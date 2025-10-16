import { useState } from 'react'
import './App.css'

function Welcome({ name }) {
  return (
    <div className="welcome-card">
      <h1>Welcome, {name}!</h1>
    </div>
  )
}

function App() {
  const [students] = useState(['Deepak', 'Teja', 'goutham'])

  return (
    <>
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
      </div>
      <div className="student-list">
        {students.map((student, index) => (
          <Welcome key={index} name={student} />
        ))}
      </div>
    </>
  )
}

export default App
