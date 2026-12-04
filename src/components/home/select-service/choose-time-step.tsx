import { useEffect, useRef } from 'react'

import { format, getDay } from 'date-fns'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { cn } from '@/lib/utils'

const MORNING_SLOTS = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM']

const AFTERNOON_SLOTS = [
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
  '5:30 PM'
]

const isBookableDate = (date: Date) => {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kuala_Lumpur', year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(new Date())
  const value = (type: string) => parts.find(part => part.type === type)?.value ?? ''
  const todayInMalaysia = `${value('year')}-${value('month')}-${value('day')}`
  const lastDay = new Date(`${todayInMalaysia}T00:00:00Z`)
  lastDay.setUTCDate(lastDay.getUTCDate() + 60)
  const day = format(date, 'yyyy-MM-dd')
  return day > todayInMalaysia && day <= lastDay.toISOString().slice(0, 10) && getDay(date) !== 0 && getDay(date) !== 6
}

type ChooseTimeStepProps = {
  selectedDate: Date | undefined
  onSelectDate: (date: Date | undefined) => void
  selectedTime: string | null
  onSelectTime: (time: string) => void
}

const ChooseTimeStep = ({ selectedDate, onSelectDate, selectedTime, onSelectTime }: ChooseTimeStepProps) => {
  const timeSlotsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (selectedDate) {
      timeSlotsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [selectedDate])

  return (
    <div className='space-y-4'>
      <p className='text-muted-foreground text-sm'>Select a preferred weekday in the next 60 days. Times shown in Malaysia time (MYT).</p>
      <Calendar
        mode='single'
        selected={selectedDate}
        onSelect={onSelectDate}
        disabled={date => !isBookableDate(date)}
        showOutsideDays={false}
        className='bg-card w-full p-0 [--cell-size:--spacing(10)]'
        classNames={{
          months: 'w-full [&>*:first-child]:max-w-70 [&>*:first-child]:mx-auto [&>*:first-child]:pb-4',
          month: 'w-full [&>*:last-child]:mx-auto',
          day: '*:hover:bg-accent/10 *:rounded-full *:data-[selected-single=true]:bg-accent dark:*:data-[selected-single=true]:hover:bg-accent *:data-[selected-single=true]:text-accent-foreground *:font-medium'
        }}
      />

      {selectedDate && (
        <div ref={timeSlotsRef} className='space-y-4'>
          <div className='space-y-2'>
            <p className='text-muted-foreground text-sm font-medium tracking-wide uppercase'>Morning</p>
            <div className='grid grid-cols-3 gap-2'>
              {MORNING_SLOTS.map(time => (
                <Button
                  key={time}
                  variant='outline'
                  className={cn(
                    'hover:bg-background rounded-full',
                    selectedTime === time &&
                      'bg-accent dark:bg-accent dark:hover:bg-accent text-accent-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                  onClick={() => onSelectTime(time)}
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>

          <div className='space-y-2'>
            <p className='text-muted-foreground text-sm font-medium tracking-wide uppercase'>Afternoon & Evening</p>
            <div className='grid grid-cols-3 gap-2 sm:grid-cols-4'>
              {AFTERNOON_SLOTS.map(time => (
                <Button
                  key={time}
                  variant='outline'
                  className={cn(
                    'hover:bg-background rounded-full',
                    selectedTime === time &&
                      'bg-accent dark:bg-accent dark:hover:bg-accent text-accent-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                  onClick={() => onSelectTime(time)}
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChooseTimeStep
