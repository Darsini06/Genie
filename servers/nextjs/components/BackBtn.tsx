import { ArrowLeftIcon } from '@radix-ui/react-icons'
import React from 'react'

const BackBtn = () => {
    return (
        <button onClick={() => window.history.back()} className='bg-white-900 border border-white/20 hover:border-white/60 transition-all duration-200 rounded-full p-2'>
            <ArrowLeftIcon className="w-5 h-5 text-white" />
        </button>
    )
}

export default BackBtn
