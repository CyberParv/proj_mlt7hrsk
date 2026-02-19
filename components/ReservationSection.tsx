'use client'

import * as React from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'

const timeSlots = [
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
]

export function ReservationSection() {
  const [status, setStatus] = React.useState<'idle' | 'success'>('idle')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('success')
  }

  return (
    <section id="reservation-form" className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          title="Book Online"
          subtitle="Reservations recommended, especially for weekends"
          align="center"
        />
        <form onSubmit={handleSubmit} className="mt-10 grid gap-6 rounded-lg border border-border/60 bg-card p-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your full name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" name="email" placeholder="you@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" name="phone" placeholder="(555) 123-4567" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="party">Party Size</Label>
              <Select id="party" name="party" required defaultValue="2">
                {Array.from({ length: 12 }).map((_, index) => (
                  <option key={index + 1} value={index + 1}>
                    {index + 1} Guest{index === 0 ? '' : 's'}
                  </option>
                ))}
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" name="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Select id="time" name="time" required>
                <option value="">Select a time</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="requests">Special Requests</Label>
            <Textarea id="requests" name="requests" placeholder="Let us know about allergies or celebrations" />
          </div>
          <Button type="submit" size="lg" className="w-full">
            Reserve My Table
          </Button>
          {status === 'success' ? (
            <p className="text-center text-sm text-secondary">
              Thank you! We will confirm your reservation shortly.
            </p>
          ) : null}
          <p className="text-center text-xs text-muted-foreground">
            For parties larger than 12, please call us directly at (555) 234-5678.
          </p>
        </form>
      </div>
    </section>
  )
}
