// src/components/demo/ButtonDemo.tsx
'use client'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'
import { Section } from '@/components/Section'
export function ButtonDemo() {
  return (
    <Section title="Button">
      <div className="flex flex-wrap gap-3">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button size="lg">Large</Button>
        <Button size="sm">Small</Button>
        <Button disabled>Disabled</Button>
        <Button>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Loading
        </Button>
      </div>
    </Section>
  )
}