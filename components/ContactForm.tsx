'use client'

import * as React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'

const subjects = ['General Inquiry', 'Catering Request', 'Private Event', 'Feedback', 'Press/Media']

export function ContactForm() {
  const [status, setStatus] = React.useState<'idle' | 'success'>('idle')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('success')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-lg border border-border/60 bg-card p-8">
      <div className="space-y-2">
        <Label htmlFor="contact-name">Name</Label>
        <Input id="contact-name" name="name" placeholder="Your full name" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-email">Email</Label>
        <Input id="contact-email" type="email" name="email" placeholder="you@example.com" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-phone">Phone</Label>
        <Input id="contact-phone" name="phone" placeholder="(555) 234-5678" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-subject">Subject</Label>
        <Select id="contact-subject" name="subject" required>
          <option value="">Select a subject</option>
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="contact-message">Message</Label>
        <Textarea id="contact-message" name="message" placeholder="How can we help?" required />
      </div>
      <Button type="submit" size="lg" className="w-full">
        Send Message
      </Button>
      {status === 'success' ? (
        <p className="text-center text-sm text-secondary">Your message has been sent. We will be in touch soon.</p>
      ) : null}
    </form>
  )
}
