import { Button } from '@/components/ui/button'
import { ExternalLink } from 'lucide-react'
import React from 'react'

const ActionSection = () => {
    return (
        <div className='w-full flex items-center justify-center'>
            <Button className='rounded-md w-96 py-6'>
                <ExternalLink />
                Visit Google Workspace Pricing
            </Button>
        </div>
    )
}

export default ActionSection