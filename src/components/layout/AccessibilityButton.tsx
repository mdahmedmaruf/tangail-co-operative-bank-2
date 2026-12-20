import { useState } from 'react'
import { FaUniversalAccess } from 'react-icons/fa6'

export function AccessibilityButton() {
    const [largeText, setLargeText] = useState<boolean>(false)

    const handleToggleTextSize = (): void => {
        const nextState = !largeText
        setLargeText(nextState)
        document.documentElement.style.fontSize = nextState ? '18px' : '16px'
    }

    return (
        <button
            type='button'
            onClick={handleToggleTextSize}
            aria-label='Toggle accessibility text size'
            title='Toggle larger text'
            className='fixed right-3 top-44 z-50 w-9 h-9 rounded-full bg-[#008c45] hover:bg-[#006a34] text-white shadow-lg flex items-center justify-center transition-colors cursor-pointer'
        >
            <FaUniversalAccess className='w-5 h-5' />
        </button>
    )
}
