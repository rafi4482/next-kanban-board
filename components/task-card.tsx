"use client"

import { useState } from "react"
import { User } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { TEAM_MEMBERS } from "@/components/kanban-board"

type TaskCardProps = {
  id: string
  title: string
  description?: string
  assignee?: string
  onAssigneeChange: (taskId: string, assignee: string) => void
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export function TaskCard({ id, title, description, assignee, onAssigneeChange }: TaskCardProps) {
  const [open, setOpen] = useState(false)

  return (
    <Card className="transition-colors hover:bg-accent/50">
      <CardHeader className="py-0">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-sm">{title}</CardTitle>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon-xs"
                className="shrink-0"
                aria-label="Change assignee"
              >
                <User className="size-3.5" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-48 p-1" align="end">
              <div className="flex flex-col">
                {TEAM_MEMBERS.map((member) => (
                  <button
                    key={member}
                    className="flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent text-left"
                    onClick={() => {
                      onAssigneeChange(id, member)
                      setOpen(false)
                    }}
                  >
                    <Avatar size="sm">
                      <AvatarFallback className="text-[10px]">
                        {getInitials(member)}
                      </AvatarFallback>
                    </Avatar>
                    <span>{member}</span>
                  </button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </CardHeader>
      {(description || assignee) && (
        <CardContent className="pt-0">
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
          {assignee ? (
            <div className="mt-2 flex items-center gap-1.5">
              <Avatar size="sm">
                <AvatarFallback className="text-[10px]">
                  {getInitials(assignee)}
                </AvatarFallback>
              </Avatar>
              <span className="text-xs text-muted-foreground">{assignee}</span>
            </div>
          ) : (
            <p className="mt-2 text-xs text-muted-foreground italic">Unassigned</p>
          )}
        </CardContent>
      )}
    </Card>
  )
}
