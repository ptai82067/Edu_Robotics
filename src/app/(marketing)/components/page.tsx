// src/app/components/page.tsx
import { AvatarDemo } from '@/components/demo/AvatarDemo'
import { ButtonDemo } from '@/components/demo/ButtonDemo'
import { CardDemo } from '@/components/demo/CardDemo'
import { DialogDemo } from '@/components/demo/DialogDemo'
import { DropdownMenuDemo } from '@/components/demo/DropdownMenuDemo'
import { SheetDemo } from '@/components/demo/SheetDemo'
import { SonnerDemo } from '@/components/demo/SonnerDemo'
import { NavigationMenuDemo } from '@/components/demo/NavigationMenuDemo'
import { SidebarDemo } from '@/components/demo/SidebarDemo'

export default function ComponentsPage() {
  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          Shadcn/UI Component Gallery
        </h1>
        <p className="text-center text-muted-foreground mb-16">
          Click, hover, thử dark mode thoải mái!
        </p>

        <div className="space-y-16">
          <AvatarDemo />
          <ButtonDemo />
          <CardDemo />
          <DialogDemo />
          <DropdownMenuDemo />
          <SheetDemo />
          <NavigationMenuDemo />
          <SidebarDemo />
          <SonnerDemo />
        </div>
      </div>
    </div>
  )
}