// src/components/demo/CardDemo.tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import { Section } from '@/components/Section'
export function CardDemo() {
  return (
    <Section title="Card">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Card description goes here</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Content của card ở đây. Có thể rất dài...</p>
          </CardContent>
          <CardFooter>
            <Button>Action</Button>
          </CardFooter>
        </Card>
        {/* Thêm 2 card nữa nếu thích */}
      </div>
    </Section>
  )
}