"use client"

import { useState } from "react"
import { KanbanColumn } from "@/components/kanban-column"

export type Task = {
  id: string
  title: string
  description?: string
  assignee?: string
}

export const TEAM_MEMBERS = [
  "Alice Martin",
  "Bob Chen",
  "Carol Davis",
  "Dan Wilson",
  "Eve Rodriguez",
]

type Column = {
  id: string
  title: string
  accentColor: string
  tasks: Task[]
}

const initialColumns: Column[] = [
  {
    id: "todo",
    title: "Todo",
    accentColor: "#3b82f6",
    tasks: [
      {
        id: "1",
        title: "Set up project repository",
        description: "Initialize the repo with Next.js and configure linting.",
        assignee: "Alice Martin",
      },
      {
        id: "2",
        title: "Design database schema",
        description: "Define tables for users, tasks, and boards.",
        assignee: "Bob Chen",
      },
      {
        id: "3",
        title: "Create wireframes",
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    accentColor: "#f59e0b",
    tasks: [
      {
        id: "4",
        title: "Build kanban board UI",
        description: "Implement the three-column layout with task cards.",
        assignee: "Carol Davis",
      },
      {
        id: "5",
        title: "Add authentication",
        description: "Integrate NextAuth with GitHub provider.",
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    accentColor: "#22c55e",
    tasks: [
      {
        id: "6",
        title: "Project kickoff meeting",
        description: "Align on goals and timelines with the team.",
        assignee: "Dan Wilson",
      },
      {
        id: "7",
        title: "Install dependencies",
      },
    ],
  },
]

export function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>(initialColumns)

  function handleAssigneeChange(taskId: string, assignee: string) {
    setColumns((prev) =>
      prev.map((column) => ({
        ...column,
        tasks: column.tasks.map((task) =>
          task.id === taskId ? { ...task, assignee } : task
        ),
      }))
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {columns.map((column) => (
        <KanbanColumn
          key={column.id}
          title={column.title}
          tasks={column.tasks}
          accentColor={column.accentColor}
          onAssigneeChange={handleAssigneeChange}
        />
      ))}
    </div>
  )
}
