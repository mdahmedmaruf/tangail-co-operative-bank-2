import { useState } from 'react'
import { FaChevronDown, FaChevronUp } from 'react-icons/fa6'
import { Link } from 'react-router'
import { PORTAL_ASSETS } from '../../data/assets'
import type { ServiceCardsGridProps } from '../../types'

const INITIAL_VISIBLE_COUNT = 8

export function ServiceCardsGrid({
    cards,
    allServicesLabel,
    lessServicesLabel,
}: ServiceCardsGridProps) {
    const [showAll, setShowAll] = useState<boolean>(false)

    const visibleCards = showAll ? cards : cards.slice(0, INITIAL_VISIBLE_COUNT)
    const hasMoreCards = cards.length > INITIAL_VISIBLE_COUNT

    const handleToggle = () => {
        setShowAll((prev) => !prev)
    }

    return (
        <section className='space-y-4'>
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                {visibleCards.map((card) => (
                    <div
                        key={card.id}
                        className='bg-white p-6 rounded-xl shadow-[0_1px_3px_#cdcdcd]'
                    >
                        <div className='flex items-center gap-3.5 mb-4'>
                            <div className='w-14 h-14 rounded-full bg-white border border-gray-100 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex items-center justify-center shrink-0'>
                                <img
                                    src={
                                        PORTAL_ASSETS.serviceIcons[
                                            card.iconName
                                        ]
                                    }
                                    alt={card.title}
                                    className='w-8 h-8 object-contain'
                                />
                            </div>
                            <h3 className='font-medium text-xl text-[#222222] leading-snug'>
                                {card.title}
                            </h3>
                        </div>

                        <ul className='space-y-1.5 pl-1'>
                            {card.links.map((link) => (
                                <li key={link.label}>
                                    {link.href.startsWith('/') ? (
                                        <Link
                                            to={link.href}
                                            className='group flex items-start gap-2.5 text-sm text-[#333333] hover:text-primary-bg hover:underline transition-colors'
                                        >
                                            <span className='w-2 h-2 rounded-full bg-[#5c6873] group-hover:bg-primary-bg shrink-0 mt-1.5' />
                                            <span>{link.label}</span>
                                        </Link>
                                    ) : (
                                        <a
                                            href={link.href}
                                            className='group flex items-start gap-2.5 text-sm text-[#333333] hover:text-primary-bg hover:underline transition-colors'
                                        >
                                            <span className='w-2 h-2 rounded-full bg-[#5c6873] group-hover:bg-primary-bg shrink-0 mt-1.5' />
                                            <span>{link.label}</span>
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {hasMoreCards && (
                <div className='text-center pt-1'>
                    <button
                        type='button'
                        onClick={handleToggle}
                        aria-expanded={showAll}
                        className='inline-flex items-center gap-2 bg-linear-to-r from-primary-bg to-primary-dark hover:opacity-90 text-white text-sm font-medium px-5 py-2 rounded-md transition-opacity cursor-pointer'
                    >
                        <span>
                            {showAll ? lessServicesLabel : allServicesLabel}
                        </span>
                        {showAll ? (
                            <FaChevronUp className='w-3.5 h-3.5' />
                        ) : (
                            <FaChevronDown className='w-3.5 h-3.5' />
                        )}
                    </button>
                </div>
            )}
        </section>
    )
}
