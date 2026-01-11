const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/compare", (req, res) => {
  const { optionA, optionB, priority } = req.body;

  const response = {
    optionA,
    optionB,
    comparison: [
      {
        factor: "Cost",
        optionA: "Lower initial cost",
        optionB: "Higher operational cost"
      },
      {
        factor: "Scalability",
        optionA: "Good for small scale",
        optionB: "Better for large scale"
      },
      {
        factor: "Maintenance",
        optionA: "Less maintenance",
        optionB: "Requires more management"
      }
    ],
    tradeOff:
      `${optionA} is easier to start with, but ${optionB} offers more control in the long run.`,
    recommendation:
      priority === "low cost"
        ? `Choose ${optionA} if your priority is saving money.`
        : `Choose ${optionB} if you want flexibility and control.`
  };

  res.json(response);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
