"use client"

import { User, Check } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { TEAM_MEMBERS, getMemberColor } from "@/components/kanban-board"
import { cn } from "@/lib/utils"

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
  return (
    <div className="group rounded-lg border bg-background p-3 shadow-sm transition-all hover:shadow-md hover:border-border/80">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-[13px] font-medium leading-snug">{title}</h3>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon-xs"
              className="shrink-0"
              aria-label="Change assignee"
            >
              <User className="size-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel className="text-xs text-muted-foreground font-medium">
              Assign to
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {TEAM_MEMBERS.map((member) => (
              <DropdownMenuItem
                key={member}
                onClick={() => onAssigneeChange(id, member)}
              >
                <Avatar size="sm">
                  <AvatarFallback className={cn("text-[10px] font-medium", getMemberColor(member))}>
                    {getInitials(member)}
                  </AvatarFallback>
                </Avatar>
                <span className="flex-1 truncate">{member}</span>
                {assignee === member && (
                  <Check className="size-3.5 text-primary" />
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {description && (
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground line-clamp-2">
          {description}
        </p>
      )}

      <div className="mt-3 flex items-center gap-1.5">
        {assignee ? (
          <>
            <Avatar size="sm">
              <AvatarFallback className={cn("text-[10px] font-medium", getMemberColor(assignee))}>
                {getInitials(assignee)}
              </AvatarFallback>
            </Avatar>
            <span className="text-xs text-muted-foreground">{assignee}</span>
          </>
        ) : (
          <span className="text-xs text-muted-foreground/60 italic">Unassigned</span>
        )}
      </div>
    </div>
  )
}
