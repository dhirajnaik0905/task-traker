

export default function TaskList({ tasks = [], onPatch }: any) {
  if (!tasks.length) return <div style={{marginTop:16}}>No tasks found.</div>;

  return (
    <div style={{ marginTop: 16 }}>
      <h3>Tasks</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left' }}>Title</th>
            <th>Priority</th>
            <th>Due</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t: any) => (
            <tr key={t.id} style={{ borderTop: '1px solid #eee' }}>
              <td>{t.title}<div style={{fontSize:12,color:'#666'}}>{t.description}</div></td>
              <td>{t.priority}</td>
              <td>{new Date(t.due_date).toLocaleDateString()}</td>
              <td>{t.status}</td>
              <td>
                {t.status !== 'Done' && (
                  <button onClick={() => onPatch(t.id, { status: 'Done' })}>Mark Done</button>
                )}
                &nbsp;
                <button onClick={() => {
                  const next = t.status === 'Open' ? 'In Progress' : (t.status === 'In Progress' ? 'Done' : 'Open');
                  onPatch(t.id, { status: next });
                }}>Toggle Status</button>
                &nbsp;
                <select defaultValue={t.priority} onChange={(e) => onPatch(t.id, { priority: e.target.value })}>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
