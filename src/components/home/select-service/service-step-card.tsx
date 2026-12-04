import { useState } from 'react'
import { format } from 'date-fns'
import { ArrowLeftIcon, ChevronRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import ChooseTimeStep from '@/components/home/select-service/choose-time-step'
import DetailsStep from '@/components/home/select-service/details-step'

const TOPICS = [
  { id: 'software', title: 'Custom software', description: 'Web applications, business systems, or SaaS products' },
  { id: 'ai', title: 'AI & automation', description: 'Practical AI integrations and workflow automation' },
  { id: 'website', title: 'Website & digital experience', description: 'A new website or a better customer experience' },
  { id: 'other', title: 'Something else', description: 'Tell us what you have in mind' }
]
const TITLES = ['Choose a topic', 'Choose time', 'Your details']

const ServiceStepCard = () => {
  const [step, setStep] = useState(0)
  const [topicId, setTopicId] = useState<string | null>(null)
  const [date, setDate] = useState<Date | undefined>()
  const [time, setTime] = useState<string | null>(null)
  const topic = TOPICS.find(item => item.id === topicId)?.title ?? ''
  const canAdvance = step === 0 ? Boolean(topicId) : Boolean(date && time)
  const handleDate = (nextDate: Date | undefined) => { setDate(nextDate); setTime(null) }

  return (
    <div className='bg-card relative overflow-hidden rounded-[28px] border shadow-sm'>
      <div className='from-accent to-red-600 bg-linear-to-br px-6 pt-7 pb-13 text-white sm:px-8'>
        <div className='flex items-start justify-between gap-4'>
          <div><h3 className='text-2xl font-semibold'>{TITLES[step]}</h3><p className='mt-1 text-base'>Step {step + 1} of 3</p></div>
          <div className='flex gap-1.5 pt-1' aria-label={`Step ${step + 1} of 3`}>
            {TITLES.map((title, index) => <span key={title} className={cn('h-1.5 rounded-full bg-white', index === step ? 'w-6' : 'w-1.5 opacity-40')} />)}
          </div>
        </div>
      </div>
      <div className='bg-card relative -mt-6 space-y-4 rounded-t-[28px] p-6 sm:p-8'>
        <Button variant='ghost' size='sm' onClick={() => setStep(value => Math.max(0, value - 1))} className={cn('-ml-2 gap-2', step === 0 && 'invisible')}><ArrowLeftIcon className='size-4' />Back</Button>
        <ScrollArea className='h-89'>
          {step === 0 && <div className='space-y-3'>{TOPICS.map(item => (
            <button key={item.id} type='button' onClick={() => setTopicId(item.id)} aria-pressed={topicId === item.id} className={cn('hover:bg-accent/5 flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors', topicId === item.id && 'border-accent bg-accent/5')}>
              <span className={cn('mt-1.5 size-3 shrink-0 rounded-full border-2', topicId === item.id ? 'border-accent bg-accent' : 'border-muted-foreground')} />
              <span><span className='block text-base font-semibold'>{item.title}</span><span className='text-muted-foreground mt-1 block text-sm'>{item.description}</span></span>
            </button>
          ))}</div>}
          {step === 1 && <ChooseTimeStep selectedDate={date} onSelectDate={handleDate} selectedTime={time} onSelectTime={setTime} />}
          {step === 2 && <DetailsStep topic={topic} date={date} time={time} />}
        </ScrollArea>
        <div className='flex min-h-20 flex-col items-center justify-center gap-2'>
          {step < 2 ? <Button key='advance' type='button' variant='secondary' size='icon' aria-label='Next step' disabled={!canAdvance} onClick={() => setStep(value => value + 1)} className='bg-accent hover:bg-accent/90 size-14 rounded-full text-white disabled:opacity-40'><ChevronRightIcon className='size-6' /></Button> : <Button key='request' type='submit' form='conversation-request' className='bg-accent hover:bg-accent/90 h-13 w-full rounded-full text-base text-white'>Prepare email request</Button>}
          <p className='text-muted-foreground text-center text-xs'>{step === 1 && date && time ? `${format(date, 'EEE, d MMM yyyy')} at ${time} MYT · subject to confirmation` : 'Times are preferences, subject to confirmation by email.'}</p>
        </div>
      </div>
    </div>
  )
}
export default ServiceStepCard
