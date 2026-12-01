export default function TaskList({ task = [] }) {
  return (
    <div>
      <h1>Here is your activities list</h1>
      <ul>
        {task.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
