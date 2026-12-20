import { FaGlobe, FaSearch } from 'react-icons/fa'
import type { TopUtilityBarProps } from '../../types'

export function TopUtilityBar({
    content,
    onToggleLanguage,
}: TopUtilityBarProps) {
    return (
        <div className='bg-primary-dark text-white text-xs px-4 py-3'>
            <div className='flex flex-wrap items-center justify-between gap-2'>
                {/* Left: Portal Title + Office Type Selector */}
                <div className='flex flex-wrap items-center gap-2'>
                    {/* <span className='font-medium tracking-wide whitespace-nowrap'>
                        {content.portalTitle}
                    </span> */}

                    {/* <div className='hidden sm:flex items-center gap-1 ml-2'>
                        <select
                            aria-label={content.officeTypeLabel}
                            className='bg-[#00522b] text-white text-[11px] px-2 py-0.5 rounded-sm border border-[#1a7f4e] focus:outline-none'
                            defaultValue=''
                        >
                            <option value=''>{content.officeTypeLabel}</option>
                            <option value='ministry'>
                                Ministry / Division
                            </option>
                            <option value='directorate'>Directorate</option>
                            <option value='district'>District</option>
                        </select>
                        <button
                            type='button'
                            className='bg-[#d9232d] hover:bg-[#b81c25] text-white text-[11px] font-medium px-2.5 py-0.5 rounded-sm transition-colors cursor-pointer'
                        >
                            {content.goButton}
                        </button>
                    </div> */}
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
