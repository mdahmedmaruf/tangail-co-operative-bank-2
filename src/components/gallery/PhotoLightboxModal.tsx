import { useEffect } from 'react'
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa'
import type { PhotoLightboxModalProps } from '../../types'

export function PhotoLightboxModal({
    photos,
    currentIndex,
    language,
    labels,
    onClose,
    onPrev,
    onNext,
}: PhotoLightboxModalProps) {
    const activePhoto = photos[currentIndex]

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowRight') onNext()
            if (e.key === 'ArrowLeft') onPrev()
        }

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [onClose, onNext, onPrev])

    if (!activePhoto) return null

    return (
        <div
            role='dialog'
            aria-modal='true'
            aria-label={activePhoto.caption[language]}
            onClick={onClose}
            className='fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6'
        >
            {/* Close Button */}
            <button
                type='button'
                onClick={onClose}
                aria-label={labels.closeLabel}
                className='absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer'
            >
                <FaTimes className='w-5 h-5' />
            </button>

            {/* Previous Button */}
            <button
                type='button'
                onClick={(e) => {
                    e.stopPropagation()
                    onPrev()
                }}
                aria-label={labels.previousLabel}
                className='absolute left-3 sm:left-6 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer'
            >
                <FaChevronLeft className='w-5 h-5' />
            </button>

            {/* Image + Caption Container */}
            <div
                onClick={(e) => e.stopPropagation()}
                className='relative max-w-5xl w-full flex flex-col items-center space-y-3'
            >
                <img
                    src={activePhoto.src}
                    alt={activePhoto.caption[language]}
                    onClick={onNext}
                    title={labels.clickNextHint}
                    className='max-h-[78vh] w-auto max-w-full rounded-lg object-contain shadow-2xl cursor-pointer select-none'
                />

                <div className='text-center text-white space-y-1 px-4'>
                    <p className='text-sm sm:text-base font-medium'>
                        {activePhoto.caption[language]}
                    </p>
                    <p className='text-xs text-white/75'>
                        {currentIndex + 1} / {photos.length} &middot;{' '}
                        {labels.clickNextHint}
                    </p>
                </div>
            </div>

            {/* Next Button */}
            <button
                type='button'
                onClick={(e) => {
                    e.stopPropagation()
                    onNext()
                }}
                aria-label={labels.nextLabel}
                className='absolute right-3 sm:right-6 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer'
            >
                <FaChevronRight className='w-5 h-5' />
            </button>
        </div>
    )
}
