import React, { useState, useEffect } from "react";

// Bài 1: Đếm số
function Counter() {
  const [count, setCount] = useState(0);
                                      
  const DisplayNumber = ({ number }) => <h2>{number}</h2>;

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 20 }}>
      <h3>Ứng dụng Đếm số</h3>
      <DisplayNumber number={count} />
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

// Bài 2: Danh sách công việc
function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const Task = ({ task }) => <li>{task}</li>;

  const addTask = () => {
    if (input.trim()) {
      setTasks([...tasks, input.trim()]);
      setInput("");
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 20 }}>
      <h3>Danh sách công việc</h3>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nhập công việc"
      />
      <button onClick={addTask}>Thêm</button>
      <ul>
        {tasks.map((task, i) => (
          <Task key={i} task={task} />
        ))}
      </ul>
    </div>
  );
}

function ColorBox() {
  const colors = ["red", "green", "blue", "yellow"];
  const [color, setColor] = useState("red");

  // Box component con nhận màu từ props
  const Box = ({ bgColor }) => (
    <div
      style={{
        width: 200,
        height: 100,
        backgroundColor: bgColor,
        marginTop: 10,
        borderRadius: 6,
      }}
    ></div>
  );

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 20 }}>
      <h3>Ứng dụng đổi màu nền</h3>
      {colors.map((c) => (
        <button
          key={c}
          onClick={() => setColor(c)}
          style={{ marginRight: 8, marginBottom: 8 }}
        >
          {c}
        </button>
      ))}
      <Box bgColor={color} />
    </div>
  );
}

// Bài 4: Thẻ thông tin sinh viên
function StudentCards() {
  const students = [
    { name: "Nguyễn Văn A", age: 20, className: "12A1" },
    { name: "Trần Thị B", age: 19, className: "12B2" },
    { name: "Lê Văn C", age: 21, className: "12C3" },
  ];

  const StudentCard = ({ name, age, className }) => {
    const [showDetails, setShowDetails] = useState(false);

    return (
      <div
        style={{
          border: "1px solid #888",
          padding: 10,
          marginBottom: 10,
          borderRadius: 6,
          maxWidth: 300,
        }}
      >
        <h4>{name}</h4>
        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? "Ẩn chi tiết" : "Xem chi tiết"}
        </button>
        {showDetails && (
          <div style={{ marginTop: 10 }}>
            <p>Tuổi: {age}</p>
            <p>Lớp: {className}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 20 }}>
      <h3>Thẻ thông tin sinh viên</h3>
      {students.map((stu, i) => (
        <StudentCard
          key={i}
          name={stu.name}
          age={stu.age}
          className={stu.className}
        />
      ))}
    </div>
  );
}

// Bài 5: Đồng hồ
function Clock() {
  const [time, setTime] = useState(new Date());

  const TimeDisplay = ({ date }) => (
    <h2>{date.toLocaleTimeString()}</h2>
  );

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ border: "1px solid #ccc", padding: 10 }}>
      <h3>Đồng hồ</h3>
      <TimeDisplay date={time} />
    </div>
  );
}

export default function App() {
  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <Counter />
      <TodoList />
      <ColorBox />
      <StudentCards />
      <Clock />
    </div>
  );
}
