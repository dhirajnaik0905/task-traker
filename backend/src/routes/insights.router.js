const express = require('express');
const router = express.Router();
const service = require('../services/tasks.service');

router.get('/', (req, res) => {
  try {
    const openCount = service.countOpenTasks();
    const byPriority = service.countByPriority(); // array of {priority, count}
    const dueSoonTasks = service.tasksDueWithinDays(3); // tasks within next 3 days
    const dueSoonCount = dueSoonTasks.length;

    // build rule-based summary
    const totalByPriority = byPriority.reduce((s, p) => s + p.count, 0);
    // find if majority of open tasks are High
    const highObj = byPriority.find(p => p.priority === 'High');
    const highCount = highObj ? highObj.count : 0;
    let summaryParts = [];
    summaryParts.push(`You have ${openCount} open task${openCount === 1 ? '' : 's'}.`);

    if (totalByPriority > 0) {
      const highPct = Math.round((highCount / totalByPriority) * 100);
      if (highPct >= 70) summaryParts.push(`Most (${highPct}%) of your tasks are High priority — consider focusing on those first.`);
      else if (highPct >= 40) summaryParts.push(`${highPct}% of tasks are High priority.`);
    }

    if (dueSoonCount > 0) {
      summaryParts.push(`There ${dueSoonCount === 1 ? 'is' : 'are'} ${dueSoonCount} task${dueSoonCount === 1 ? '' : 's'} due within 3 days.`);
      if (dueSoonCount >= 5) summaryParts.push('A lot are due soon — consider rescheduling or prioritizing.');
    } else {
      summaryParts.push('No tasks due within the next 3 days. Good!');
    }

    const summary = summaryParts.join(' ');

    res.json({
      openCount,
      byPriority,
      dueSoonCount,
      dueSoonTasks,
      summary
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to compute insights' });
  }
});

module.exports = router;
