import { useEffect, useState } from 'react'
import { FaDownload, FaPrint, FaSearchPlus, FaTimes } from 'react-icons/fa'
import { useOutletContext } from 'react-router'
import type { PortalOutletContext } from '../types'

export function OrganogramPage() {
    const { content } = useOutletContext<PortalOutletContext>()
    const { organogramPage } = content
    const [isZoomed, setIsZoomed] = useState<boolean>(false)

    useEffect(() => {
        if (!isZoomed) return

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsZoomed(false)
        }

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isZoomed])

    const handlePrint = () => {
        if (typeof window !== 'undefined') {
            window.print()
        }
    }

    return (
        <article className='bg-white py-2 space-y-5'>
            {/* Header & Actions */}
            <div className='space-y-3 border-b border-gray-200 pb-4'>
                <div className='flex items-center justify-end gap-3'>
                    <a
                        href={organogramPage.imageSrc}
                        download
                        className='inline-flex items-center gap-1.5 text-xs font-medium text-primary-bg hover:underline'
                    >
                        <FaDownload className='w-3.5 h-3.5' />
                        <span>{organogramPage.downloadLabel}</span>
                    </a>
                    <button
                        type='button'
                        onClick={handlePrint}
                        aria-label='Print page'
                        className='text-gray-600 hover:text-primary-bg transition-colors cursor-pointer'
                    >
                        <FaPrint className='w-4 h-4' />
                    </button>
                </div>

                <h1 className='text-2xl sm:text-3xl font-bold text-[#111111]'>
                    {organogramPage.pageTitle}
                </h1>

                <div className='flex flex-wrap items-center gap-3'>
                    <span className='inline-block bg-[#f2f2f2] text-[#333333] text-xs font-medium px-3 py-1 rounded-md'>
                        {organogramPage.contentTypeBadge}
                    </span>
                    <p className='text-sm text-gray-600'>
                        {organogramPage.subtitle}
                    </p>
                </div>
            </div>

            {/* Organogram Image Container */}
            <div className='space-y-2'>
                <button
                    type='button'
                    onClick={() => setIsZoomed(true)}
                    className='group relative block w-full overflow-hidden rounded-lg border border-gray-200 bg-white p-2 sm:p-3 shadow-sm hover:border-primary-bg/50 transition-colors cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-primary-bg'
                >
                    <img
                        src={organogramPage.imageSrc}
                        alt={organogramPage.imageAlt}
                        className='w-full h-auto object-contain mx-auto'
                    />
                    <span className='absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-black/70 px-2.5 py-1 text-xs text-white opacity-90 group-hover:opacity-100 transition-opacity'>
                        <FaSearchPlus className='w-3 h-3' />
                        <span>{organogramPage.zoomHint}</span>
                    </span>
                </button>
            </div>

            {/* Full-Size Zoom Modal */}
            {isZoomed && (
                <div
                    role='dialog'
                    aria-modal='true'
                    aria-label={organogramPage.imageAlt}
                    onClick={() => setIsZoomed(false)}
                    className='fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6'
                >
                    <button
                        type='button'
                        onClick={() => setIsZoomed(false)}
                        aria-label={organogramPage.closeLabel}
                        className='absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer'
                    >
                        <FaTimes className='w-5 h-5' />
                    </button>

                    <div
                        onClick={(e) => e.stopPropagation()}
                        className='max-h-[90vh] max-w-5xl overflow-auto rounded-lg bg-white p-2 shadow-2xl'
                    >
                        <img
                            src={organogramPage.imageSrc}
                            alt={organogramPage.imageAlt}
                            className='w-full h-auto object-contain'
                        />
                    </div>
                </div>
            )}
        </article>
    )
}
