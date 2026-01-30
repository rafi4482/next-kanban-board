"use client"

import { TaskCard } from "@/components/task-card"

type Task = {
  id: string
  title: string
  description?: string
}

type KanbanColumnProps = {
  title: string
  tasks: Task[]
  accentColor: string
}

export function KanbanColumn({ title, tasks, accentColor }: KanbanColumnProps) {
  return (
    <div className="flex flex-col rounded-lg bg-muted/50 p-3">
      <div className="mb-3 flex items-center gap-2">
        <span
          className="inline-block h-3 w-3 rounded-full"
          style={{ backgroundColor: accentColor }}
        />
        <h2 className="text-sm font-semibold">{title}</h2>
        <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
          {tasks.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            title={task.title}
            description={task.description}
          />
        ))}
      </div>
    </div>
  )
}
