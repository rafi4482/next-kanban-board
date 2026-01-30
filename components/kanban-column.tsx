"use client"

import { TaskCard } from "@/components/task-card"
import type { Task } from "@/components/kanban-board"

type KanbanColumnProps = {
  title: string
  tasks: Task[]
  accentColor: string
  onAssigneeChange: (taskId: string, assignee: string) => void
}

export function KanbanColumn({ title, tasks, accentColor, onAssigneeChange }: KanbanColumnProps) {
  return (
    <div className="flex flex-col rounded-xl border bg-card shadow-sm">
      <div className="flex items-center gap-3 border-b px-4 py-3">
        <span
          className="inline-block size-2.5 rounded-full ring-2 ring-offset-2 ring-offset-card"
          style={{ backgroundColor: accentColor, boxShadow: `0 0 6px ${accentColor}40` }}
        />
        <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
        <span className="ml-auto flex size-5 items-center justify-center rounded-full bg-muted text-[11px] font-medium text-muted-foreground">
          {tasks.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            id={task.id}
            title={task.title}
            description={task.description}
            assignee={task.assignee}
            onAssigneeChange={onAssigneeChange}
          />
        ))}
      </div>
    </div>
  )
}
