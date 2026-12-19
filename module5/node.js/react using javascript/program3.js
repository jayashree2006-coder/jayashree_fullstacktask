function App() {
    let num = 8;

    return (
        <div>
            <h2>Even or Odd</h2>
            <p>
                {num % 2 === 0 ? "Even Number" : "Odd Number"}
            </p>
        </div>
    );
}

export default App;