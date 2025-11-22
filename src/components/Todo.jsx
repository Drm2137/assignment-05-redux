// src/components/Todo.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo } from "../redux/actions/todoActions";
import { useTheme } from "../context/ThemeContext";

export default function Todo() {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todo.todos);
  const [task, setTask] = useState("");

  const wrapperStyle = {
    maxWidth: "780px",
    margin: "2.25rem auto",
    padding: "0 1.5rem 2rem",
  };

  const panel = {
    background: colors.card,
    borderRadius: "22px",
    border: `1px solid ${colors.border}`,
    boxShadow: colors.softShadow,
    padding: "1.7rem 1.6rem",
  };

  const primaryButton = {
    border: "none",
    borderRadius: "999px",
    padding: "0.55rem 1.3rem",
    backgroundImage: colors.gradient,
    color: "#ffffff",
    fontSize: "0.85rem",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: colors.glowShadow,
    letterSpacing: "0.03em",
    whiteSpace: "nowrap",
  };

  const deleteButton = {
    border: "none",
    borderRadius: "999px",
    padding: "0.3rem 0.9rem",
    backgroundImage: "linear-gradient(135deg, #ff5c7a, #ff2f5c)",
    color: "#ffffff",
    fontSize: "0.8rem",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 0 16px rgba(255, 95, 129, 0.65)",
  };

  return (
    <main style={wrapperStyle}>
      <section style={{ marginBottom: "1.5rem" }}>
        <h1
          style={{
            fontSize: "1.9rem",
            margin: 0,
          }}
        >
          To-Do Application
        </h1>
        <p
          style={{
            marginTop: "0.45rem",
            color: colors.textSecondary,
            fontSize: "0.9rem",
          }}
        >
          Capture tasks you need to complete. Items are managed entirely in the
          Redux store.
        </p>
      </section>

      <section style={panel}>
        {/* Input row */}
        <div
          style={{
            display: "flex",
            gap: "0.85rem",
            marginBottom: "1.25rem",
          }}
        >
          <input
            type="text"
            placeholder="Type a new task and press Add…"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            style={{
              flex: 1,
              padding: "0.6rem 0.85rem",
              borderRadius: "999px",
              border: `1px solid ${colors.border}`,
              background: colors.surface,
              color: colors.textPrimary,
              fontSize: "0.9rem",
              outline: "none",
            }}
          />
          <button
            style={primaryButton}
            onClick={() => {
              if (task.trim() === "") return;
              dispatch(addTodo(task));
              setTask("");
            }}
          >
            Add Task
          </button>
        </div>

        {/* Task list */}
        {todos.length === 0 && (
          <p
            style={{
              color: colors.textSecondary,
              fontSize: "0.9rem",
              marginTop: 0,
            }}
          >
            No tasks yet. Add your first to-do item above.
          </p>
        )}

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
          }}
        >
          {todos.map((t) => (
            <li
              key={t.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.75rem 0.8rem",
                marginBottom: "0.5rem",
                borderRadius: "14px",
                background: colors.surface,
                border: `1px solid ${colors.border}`,
              }}
            >
              <span
                style={{
                  fontSize: "0.9rem",
                }}
              >
                {t.text}
              </span>

              <button
                style={deleteButton}
                onClick={() => dispatch(deleteTodo(t.id))}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
