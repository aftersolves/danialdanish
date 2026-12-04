import { useState } from 'react'
import type { FormEvent } from 'react'
import { format } from 'date-fns'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type Props = { topic: string; date: Date | undefined; time: string | null }

const DetailsStep = ({ topic, date, time }: Props) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!date || !time) return
    const subject = `Conversation request: ${topic}`
    const body = `Hello Aftersolves,\n\nI'd like to discuss ${topic}.\n\nPreferred time: ${format(date, 'EEEE, d MMMM yyyy')} at ${time} MYT (subject to confirmation)\nName: ${name}\nEmail: ${email}\n\nProject details:\n${notes || 'I can share more in our conversation.'}\n\nPlease confirm a suitable time.\n`
    window.location.href = `mailto:hello@aftersolves.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }
  return <div className='space-y-4'>
    <div className='bg-(--background-darker) rounded-xl p-4 text-sm'><p className='font-semibold'>{topic}</p><p className='text-muted-foreground mt-1'>{date && format(date, 'EEE, d MMM yyyy')} · {time} MYT</p><p className='text-muted-foreground mt-2'>This request opens your email app. Aftersolves will confirm the time after receiving it.</p></div>
    <form id='conversation-request' onSubmit={handleSubmit} className='space-y-4'>
      <div className='space-y-2'><Label htmlFor='request-name'>Your name *</Label><Input id='request-name' value={name} onChange={event => setName(event.target.value)} required autoComplete='name' className='h-12 rounded-xl' /></div>
      <div className='space-y-2'><Label htmlFor='request-email'>Email address *</Label><Input id='request-email' type='email' value={email} onChange={event => setEmail(event.target.value)} required autoComplete='email' className='h-12 rounded-xl' /></div>
      <div className='space-y-2'><Label htmlFor='request-notes'>What are you building?</Label><Textarea id='request-notes' value={notes} onChange={event => setNotes(event.target.value)} placeholder='A few details about your project…' className='min-h-24 rounded-xl' /></div>
    </form>
  </div>
}
export default DetailsStep
