function StudentCard({ name, age, course }) {
  return (
    <article className="student-card">
      <h3 className="student-name">{name}</h3>
      <p className="student-meta">
        Age: {age} | Course: {course}
      </p>
    </article>
  );
}

export default StudentCard;
