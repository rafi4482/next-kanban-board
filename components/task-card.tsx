"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

type TaskCardProps = {
  title: string
  description?: string
}

export function TaskCard({ title, description }: TaskCardProps) {
  return (
    <Card className="cursor-pointer transition-colors hover:bg-accent/50">
      <CardHeader className="py-0">
        <CardTitle className="text-sm">{title}</CardTitle>
      </CardHeader>
      {description && (
        <CardContent className="pt-0">
          <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
      )}
    </Card>
  )
}
