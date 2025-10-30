

export default function InsightsPanel({ insights }: any) {
  if (!insights) return <div>Loading insights...</div>;
  return (
    <div style={{ border: '1px solid #ddd', padding: 12, borderRadius: 6 }}>
      <h3>Smart Insights</h3>
      <p><strong>Summary:</strong> {insights.summary}</p>
      <p><strong>Open tasks:</strong> {insights.openCount}</p>
      <div>
        <strong>By priority:</strong>
        <ul>
          {insights.byPriority.map((p: any) => <li key={p.priority}>{p.priority}: {p.count}</li>)}
        </ul>
      </div>
      <p><strong>Due within 3 days:</strong> {insights.dueSoonCount}</p>
    </div>
  );
}
