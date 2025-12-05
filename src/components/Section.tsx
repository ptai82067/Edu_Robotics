// src/components/demo/Section.tsx
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

interface SectionProps {
  title: string
  children: React.ReactNode
}

export function Section({ title, children }: SectionProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="bg-muted/30">   {/* ← mở thẻ */}
        <div className="border-t px-6 py-8">
          <div className="flex flex-wrap items-center gap-8">
            {children}
          </div>
        </div>
      </CardContent>   {/* ← đóng thẻ CardContent đúng chỗ */}
    </Card>
  )
}