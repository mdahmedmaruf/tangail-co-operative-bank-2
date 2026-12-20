import { useState } from 'react'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa6'
import type { EmergencyContactsWidgetProps } from '../../types'

const INITIAL_VISIBLE_COUNT = 3

export function EmergencyContactsWidget({
    title,
    contacts,
    seeAllLabel,
    lessLabel,
}: EmergencyContactsWidgetProps) {
    const [showAll, setShowAll] = useState<boolean>(false)

    const visibleContacts = showAll
        ? contacts
        : contacts.slice(0, INITIAL_VISIBLE_COUNT)
    const hasMore = contacts.length > INITIAL_VISIBLE_COUNT

    return (
        <div className='bg-white border border-gray-100 rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-2.5'>
            <div className='bg-linear-to-r from-primary-bg to-primary-dark text-white text-sm font-medium px-3 py-1.5 rounded-sm leading-snug'>
                {title}
            </div>

            <ul className='mt-2.5 space-y-2.5'>
                {visibleContacts.map((item) => (
                    <li
                        key={`${item.label}-${item.number}`}
                        className='flex flex-wrap items-start justify-between gap-2 bg-[#f7faf8] border border-gray-100 rounded-md px-3.5 py-3'
                    >
                        <span className='text-[13px] text-[#1f2937] leading-snug max-w-[68%]'>
                            {item.label}
                        </span>
                        <a
                            href={`tel:${item.number}`}
                            className='ml-auto text-lg font-medium text-[#ff0000] hover:underline leading-none shrink-0'
                        >
                            {item.number}
                        </a>
                    </li>
                ))}
            </ul>

            {hasMore && (
                <div className='mt-3'>
                    <button
                        type='button'
                        onClick={() => setShowAll((prev) => !prev)}
                        aria-expanded={showAll}
                        className='flex items-center justify-center gap-2 w-full bg-white hover:bg-[#f0fdf4] border border-[#009944] text-[#111111] text-sm font-medium py-2 rounded-md transition-colors cursor-pointer'
                    >
                        <span>{showAll ? lessLabel : seeAllLabel}</span>
                        {showAll ? (
                            <FaChevronUp className='w-3 h-3 text-[#222222]' />
                        ) : (
                            <FaChevronDown className='w-3 h-3 text-[#222222]' />
                        )}
                    </button>
                </div>
            )}
        </div>
    )
}
