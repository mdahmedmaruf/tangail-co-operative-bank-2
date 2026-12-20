import { FaChevronRight } from 'react-icons/fa6'
import { PiCalendarDots, PiFileText } from 'react-icons/pi'
import type { NoticeBoardProps } from '../../types'

export function NoticeBoard({ noticeBoard, newsTicker }: NoticeBoardProps) {
    return (
        <section className='space-y-3'>
            {/* Notice Board Box */}
            <div className='border border-gray-200 p-6 rounded-xl shadow-sm'>
                <div className='flex items-center gap-2 border-b border-gray-200 pb-2 mb-3'>
                    <PiFileText className='w-6 h-6 text-primary-bg' />
                    <h2 className='font-semibold text-[22px] text-[#222222]'>
                        {noticeBoard.title}
                    </h2>
                </div>

                <ul className='divide-y divide-gray-200'>
                    {noticeBoard.items.map((item) => (
                        <li key={item.id} className='py-4 first:pt-2'>
                            <a
                                href={item.href}
                                className='group flex items-start justify-between gap-3 text-sm text-[#404040] hover:text-primary-bg transition-colors'
                            >
                                <div className='space-y-1.5'>
                                    <p className='leading-snug group-hover:underline'>
                                        {item.title}
                                    </p>
                                    <div className='flex items-center gap-2 text-sm text-gray-500'>
                                        <span className='inline-flex items-center gap-1'>
                                            <PiCalendarDots className='w-4 h-4 text-[#404040]' />
                                            {item.date}
                                        </span>
                                        {item.tag && (
                                            <span className='bg-[#fff3cd] text-[#856404] border border-[#ffeeba] px-1.5 py-0.2 rounded-xs text-sm font-medium'>
                                                {item.tag}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <FaChevronRight className='w-3 h-3 text-gray-400 group-hover:text-[#007a3d] shrink-0 mt-0.5' />
                            </a>
                        </li>
                    ))}
                </ul>

                <div className='mt-3 text-center'>
                    <a
                        href='#all-notices'
                        className='inline-flex items-center gap-1 bg-linear-to-r from-primary-bg to-primary-dark text-white px-5 py-2 rounded-md cursor-pointer text-sm transition-colors'
                    >
                        <span>{noticeBoard.allNoticesLabel}</span>
                        <FaChevronRight className='w-3.5 h-3.5' />
                    </a>
                </div>
                {/* News Ticker Bar */}
                <div className='flex items-center justify-between gap-3 bg-[#fef2f2] rounded-lg px-3 py-2 mt-8 text-sm'>
                    <div className='flex items-center gap-2 min-w-0'>
                        <span className='text-primary-bg shrink-0'>
                            {newsTicker.label}
                        </span>
                        <p className='text-[#444444] leading-relaxed line-clamp-2'>
                            {newsTicker.text}
                        </p>
                    </div>
                    <a
                        href='#all-news'
                        className='bg-linear-to-r from-primary-bg to-primary-dark text-white font-medium px-3 py-1 rounded-md shrink-0 transition-colors'
                    >
                        {newsTicker.allLabel}
                    </a>
                </div>
            </div>
        </section>
    )
}
