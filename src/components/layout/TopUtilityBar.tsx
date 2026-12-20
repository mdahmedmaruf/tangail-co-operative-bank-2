import { FaGlobe, FaPhoneAlt, FaSearch } from 'react-icons/fa'
import type { TopUtilityBarProps } from '../../types'

export function TopUtilityBar({
    content,
    onToggleLanguage,
}: TopUtilityBarProps) {
    return (
        <div className='bg-primary-dark text-white text-xs px-4 py-3'>
            <div className='flex flex-wrap items-center justify-between gap-2'>
                {/* Left: Phone Number */}
                <div className='flex items-center gap-2'>
                    <a
                        href={content.phoneHref}
                        className='inline-flex items-center gap-1.5 font-medium tracking-wide text-white hover:text-white/85 transition-colors whitespace-nowrap'
                    >
                        <FaPhoneAlt className='w-3 h-3 shrink-0' />
                        <span>
                            {content.phoneLabel} {content.phoneDisplay}
                        </span>
                    </a>
                </div>

                {/* Right: Search Input + Language Toggle */}
                <div className='flex items-center gap-5'>
                    <div className='relative flex items-center'>
                        <input
                            type='text'
                            placeholder={content.searchPlaceholder}
                            className='bg-white text-[#333333] text-[11px] pl-2.5 pr-7 py-1.5 rounded-full w-32 sm:w-40 focus:outline-none'
                        />
                        <FaSearch className='w-3.5 h-3.5 text-[#404040] absolute right-2 pointer-events-none' />
                    </div>

                    <div className='flex items-center gap-1'>
                        <FaGlobe />
                        <button
                            type='button'
                            onClick={onToggleLanguage}
                            className='text-white text-xs font-medium py-0.5 rounded-sm transition-colors cursor-pointer'
                        >
                            {content.langToggleLabel}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
