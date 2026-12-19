function App() {
    let num = 8;

    return (
        <div>
            <h2>Even or Odd</h2>
            <p>Number: {num}</p>
            <h3>
                {num % 2 === 0 ? "Even Number" : "Odd Number"}
            </h3>
        </div>
    );
}

export default App;