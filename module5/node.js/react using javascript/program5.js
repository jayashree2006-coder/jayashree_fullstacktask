function App() {
    const students = ["Rahul", "Priya", "Arun", "Kavi"];

    return (
        <div>
            <h2>Student Names</h2>

            <ul>
                {students.map((name, index) => (
                    <li key={index}>{name}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;