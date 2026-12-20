import { FaExternalLinkAlt, FaMapMarkerAlt } from 'react-icons/fa'
import type { LocationMapProps } from '../../types'

export function LocationMap({ data }: LocationMapProps) {
    return (
        <section className='bg-white border border-[#e2e4e9] rounded-md p-4 sm:p-5 space-y-3'>
            {/* Header */}
            <div className='flex items-center justify-between gap-2'>
                <div className='flex items-center gap-2'>
                    <FaMapMarkerAlt className='w-4 h-4 text-primary-bg shrink-0' />
                    <h2 className='text-lg sm:text-xl font-semibold text-[#222222]'>
                        {data.title}
                    </h2>
                </div>

                <a
                    href={data.mapUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center gap-1.5 text-xs font-medium text-primary-bg hover:underline shrink-0'
                >
                    <span>{data.fullMapLabel}</span>
                    <FaExternalLinkAlt className='w-3 h-3' />
                </a>
            </div>

            {/* Embedded Google Map */}
            <div className='relative w-full h-72 sm:h-80 rounded-md overflow-hidden border border-gray-200'>
                <iframe
                    src={data.embedUrl}
                    title={data.title}
                    className='w-full h-full border-0'
                    loading='lazy'
                    referrerPolicy='no-referrer-when-downgrade'
                    allowFullScreen
                />
            </div>
        </section>
    )
}
