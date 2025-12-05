// src/components/demo/SonnerDemo.tsx
'use client'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { Section } from '@/components/Section'
export function SonnerDemo() {
  return (
    <Section title="Sonner Toast">
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => toast('Default toast')}>Default</Button>
        <Button onClick={() => toast.success('Thành công!')}>Success</Button>
        <Button onClick={() => toast.error('Có lỗi xảy ra')}>Error</Button>
        <Button onClick={() => toast.info('Thông tin')}>Info</Button>
        <Button onClick={() => toast.warning('Cảnh báo')}>Warning</Button>
        <Button onClick={() => {
          toast('Promise example', {
            description: 'Đang xử lý...',
            action: { label: 'Undo', onClick: () => console.log('Undo') }
          })
        }}>
          With Action
        </Button>
      </div>
    </Section>
  )
}