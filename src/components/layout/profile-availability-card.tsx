import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const ProfileAvailabilityCard = () => {
  return (
    <div className='flex items-center gap-3 py-2 pr-4 pl-2'>
      <Avatar size='lg'>
        <AvatarImage src='/images/danial-danish.jpg' alt='Danial Danish' />
        <AvatarFallback>DD</AvatarFallback>
      </Avatar>

      <div className='text-left'>
        <p className='text-sm font-medium'>Danial Danish</p>
        <p className='text-muted-foreground text-xs'>Founder · Aftersolves</p>
      </div>

    </div>
  )
}

export default ProfileAvailabilityCard
