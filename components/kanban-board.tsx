"use client"

import { KanbanColumn } from "@/components/kanban-column"

type Task = {
  id: string
  title: string
  description?: string
}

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
      },
      {
        id: "2",
        title: "Design database schema",
        description: "Define tables for users, tasks, and boards.",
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
      },
      {
        id: "7",
        title: "Install dependencies",
      },
    ],
  },
]

export function KanbanBoard() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {initialColumns.map((column) => (
        <KanbanColumn
          key={column.id}
          title={column.title}
          tasks={column.tasks}
          accentColor={column.accentColor}
        />
      ))}
    </div>
  )
}
