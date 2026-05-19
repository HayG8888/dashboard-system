const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let measures = [
  {
    id: "1",
    name: "Demo Measure",
    metrics: [
      { type: "TIME", factValue: 5, targetValue: 3, status: "red" },
      { type: "DOCUMENTS", factValue: 10, targetValue: 10, status: "green" }
    ]
  }
];

function calcStatus(fact, target) {
  const p = fact / target;
  if (p >= 1) return "green";
  if (p >= 0.7) return "yellow";
  return "red";
}

app.get('/measures', (req, res) => {
  res.json(measures);
});

app.post('/measures', (req, res) => {
  const m = req.body;
  m.id = String(Date.now());

  m.metrics = m.metrics.map(x => ({
    ...x,
    status: calcStatus(x.factValue, x.targetValue)
  }));

  measures.push(m);
  res.json(m);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Backend running on " + port));