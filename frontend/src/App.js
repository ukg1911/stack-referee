import { useState } from "react";

function App() {
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [priority, setPriority] = useState("");
  const [result, setResult] = useState(null);

  const compare = async () => {
    const res = await fetch("http://localhost:5000/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ optionA, optionB, priority })
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>StackReferee ⚖️</h1>

      <input
        placeholder="Option A (e.g. AWS Lambda)"
        onChange={(e) => setOptionA(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Option B (e.g. AWS EC2)"
        onChange={(e) => setOptionB(e.target.value)}
      />
      <br /><br />

      <select onChange={(e) => setPriority(e.target.value)}>
        <option>Select Priority</option>
        <option value="low cost">Low Cost</option>
        <option value="flexibility">Flexibility</option>
      </select>

      <br /><br />
      <button onClick={compare}>Compare</button>

      {result && (
        <div>
          <h2>Comparison</h2>
          {result.comparison.map((c, i) => (
            <p key={i}>
              <b>{c.factor}</b>: {c.optionA} vs {c.optionB}
            </p>
          ))}

          <h3>Trade-off</h3>
          <p>{result.tradeOff}</p>

          <h3>Recommendation</h3>
          <p>{result.recommendation}</p>
        </div>
      )}
    </div>
  );
}

export default App;
