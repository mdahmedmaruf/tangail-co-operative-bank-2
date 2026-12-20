import { HiOutlineCube } from 'react-icons/hi'
import type { DocumentarySectionProps } from '../../types'

export function DocumentarySection({ data }: DocumentarySectionProps) {
    return (
        <section className='pt-2'>
            <a
                href={data.href}
                className='inline-flex items-center gap-2.5 text-sm sm:text-[15px] text-[#111111] hover:text-primary-bg transition-colors'
            >
                <HiOutlineCube className='w-4 h-4 text-[#00a651] shrink-0' />
                <span>{data.title}</span>
            </a>

            <hr className='my-3 border-gray-300' />

            <div className='flex justify-end'>
                <a
                    href={data.showAllHref}
                    className='text-sm text-[#222222] hover:text-primary-bg hover:underline transition-colors'
                >
                    {data.showAllLabel}
                </a>
            </div>
        </section>
    )
}
