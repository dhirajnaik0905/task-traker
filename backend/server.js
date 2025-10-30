const express = require('express');
const cors = require('cors');
const tasksRouter = require('./src/routes/tasks.router');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// mount tasks router
app.use('/tasks', tasksRouter);

// insights endpoint is provided by router at /tasks/insights or separate route below
const insightsRouter = require('./src/routes/insights.router');
app.use('/insights', insightsRouter);

app.listen(PORT, () => {
  console.log(`Task-tracker backend listening on http://localhost:${PORT}`);
});
