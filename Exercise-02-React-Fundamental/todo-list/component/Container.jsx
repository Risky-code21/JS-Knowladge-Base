import Form from "./Form";
import TaskList from "./TaskList";
import { useImmer } from "use-immer";

export default function Container() {
  const [activities, setActivities] = useImmer([]);

  // Perlu menggunakan eksplisit return untuk immer, karena immer sudah melakukan return mandiri, dan untuk menghindari return dari properti bawaan array yang bisa mengubah sumber state dari immer
  function handleSubmit(item) {
    // {......} implicit return
    setActivities((draft) => {
      draft.push(item);
    });
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
        padding: "20px",
      }}
    >
      {/* Sharing state dari container ke komponen yang membutuhkannya, yaitu form component */}
      <Form onSubmit={handleSubmit} />
      <TaskList task={activities} />
    </div>
  );
}
