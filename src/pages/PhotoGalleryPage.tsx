import { useCallback, useState } from 'react'
import { useOutletContext } from 'react-router'
import { PhotoLightboxModal } from '../components/gallery/PhotoLightboxModal'
import { GALLERY_PHOTOS } from '../data/galleryPhotos'
import type { PortalOutletContext } from '../types'

export function PhotoGalleryPage() {
    const { content, language } = useOutletContext<PortalOutletContext>()
    const { photoGalleryPage } = content
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

    const handleClose = useCallback(() => {
        setSelectedIndex(null)
    }, [])

    const handleNext = useCallback(() => {
        setSelectedIndex((prev) =>
            prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length,
        )
    }, [])

    const handlePrev = useCallback(() => {
        setSelectedIndex((prev) =>
            prev === null
                ? null
                : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
        )
    }, [])

    return (
        <section className='bg-white py-2 space-y-6'>
            {/* Header */}
            <div className='border-b border-gray-200 pb-4 space-y-2'>
                <div className='flex flex-wrap items-center justify-between gap-2'>
                    <h1 className='text-2xl sm:text-3xl font-bold text-[#111111]'>
                        {photoGalleryPage.pageTitle}
                    </h1>
                    <span className='inline-block bg-[#f2f2f2] text-[#333333] text-xs font-medium px-3 py-1 rounded-md'>
                        {photoGalleryPage.totalPhotosLabel}:{' '}
                        {GALLERY_PHOTOS.length}
                    </span>
                </div>
                <p className='text-sm text-gray-600'>
                    {photoGalleryPage.subtitle}
                </p>
            </div>

            {/* Responsive Photo Grid */}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                {GALLERY_PHOTOS.map((photo, index) => (
                    <button
                        key={photo.id}
                        type='button'
                        onClick={() => setSelectedIndex(index)}
                        className='group relative overflow-hidden rounded-lg border border-gray-200 bg-gray-100 text-left shadow-sm hover:shadow-md transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-bg'
                    >
                        <div className='aspect-4/3 w-full overflow-hidden'>
                            <img
                                src={photo.src}
                                alt={photo.caption[language]}
                                loading='lazy'
                                className='h-full w-full object-cover group-hover:scale-105 transition-transform duration-300'
                            />
                        </div>
                        <div className='p-2.5 bg-white'>
                            <p className='text-xs sm:text-sm text-[#222222] line-clamp-2 group-hover:text-primary-bg transition-colors'>
                                {photo.caption[language]}
                            </p>
                        </div>
                    </button>
                ))}
            </div>

            {/* Lightbox Modal */}
            {selectedIndex !== null && (
                <PhotoLightboxModal
                    photos={GALLERY_PHOTOS}
                    currentIndex={selectedIndex}
                    language={language}
                    labels={photoGalleryPage}
                    onClose={handleClose}
                    onPrev={handlePrev}
                    onNext={handleNext}
                />
            )}
        </section>
    )
}
