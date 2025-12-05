// src/components/demo/SheetDemo.tsx
'use client'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Section } from '@/components/Section'
export function SheetDemo() {
  return (
    <Section title="Sheet (Drawer)">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline">Open Sheet</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>
              Make changes to your profile here.
            </SheetDescription>
          </SheetHeader>
          <div className="py-8">Nội dung sheet ở đây...</div>
        </SheetContent>
      </Sheet>
    </Section>
  )
}