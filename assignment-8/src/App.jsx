import { useState } from "react";
import StudentCard from "./StudentCard.jsx";

const INITIAL_STUDENTS = [
  { id: 1, name: "Rahul", age: 22, course: "Java" },
  { id: 2, name: "Priya", age: 21, course: "React" },
];

function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("Java");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const parsedAge = Number(age);

    if (!trimmedName) {
      setError("Please enter a student name.");
      return;
    }

    if (!Number.isInteger(parsedAge) || parsedAge < 1 || parsedAge > 120) {
      setError("Please enter a valid age between 1 and 120.");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: trimmedName,
      age: parsedAge,
      course,
    };

    setStudents((prevStudents) => [...prevStudents, newStudent]);
    setName("");
    setAge("");
    setCourse("Java");
    setError("");
  }

  return (
    <main className="app-shell">
      <section className="panel">
        <header className="panel-header">
          <span className="badge">Assignment 8 • React Components &amp; State</span>
          <h1>Student Management System</h1>
          <p className="subtitle">
            Add student records using controlled form inputs and render them with reusable student cards.
          </p>
        </header>

        <section className="form-section">
          <h2>Add New Student</h2>
          <form className="student-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter student name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <input
              type="number"
              placeholder="Enter age"
              min="1"
              max="120"
              value={age}
              onChange={(event) => setAge(event.target.value)}
            />

            <select
              value={course}
              onChange={(event) => setCourse(event.target.value)}
            >
              <option value="Java">Java</option>
              <option value="React">React</option>
              <option value="Python">Python</option>
            </select>

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="submit-btn">
              Add Student
            </button>
          </form>
        </section>

        <section className="list-section">
          <h2>Student List ({students.length})</h2>
          <div className="student-list">
            {students.map((student) => (
              <StudentCard
                key={student.id}
                name={student.name}
                age={student.age}
                course={student.course}
              />
            ))}
          </div>
          <p className="footer-hint">
            Try adding a student to see how the list updates dynamically.
          </p>
        </section>
      </section>
    </main>
  );
}

export default App;
