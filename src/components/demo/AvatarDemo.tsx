// src/components/demo/AvatarDemo.tsx
'use client'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Section } from '@/components/Section'
export function AvatarDemo() {
  return (
    <Section title="Avatar">
      <div className="flex gap-4 items-center">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar className="h-16 w-16">
          <AvatarImage src="https://github.com/vercel.png" />
          <AvatarFallback>VC</AvatarFallback>
        </Avatar>
        <Avatar className="h-24 w-24">
          <AvatarFallback>XL</AvatarFallback>
        </Avatar>
      </div>
    </Section>
  )
}