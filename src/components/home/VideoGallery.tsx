import type { VideoGalleryProps } from '../../types'

export function VideoGallery({ videoGallery }: VideoGalleryProps) {
    return (
        <section className='bg-white border border-[#e2e4e9] rounded-md p-4 sm:p-5 space-y-4'>
            {/* Section Header */}
            <h2 className='text-sm font-medium text-white bg-primary-dark rounded-sm px-3 py-2'>
                {videoGallery.videoTitle}
            </h2>

            {/* Responsive 16:9 YouTube Embed */}
            <div className='relative w-full aspect-video rounded-md overflow-hidden bg-black'>
                <iframe
                    src={videoGallery.embedUrl}
                    title={videoGallery.videoTitle}
                    className='w-full h-full border-0'
                    allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                    referrerPolicy='strict-origin-when-cross-origin'
                    allowFullScreen
                />
            </div>

            {/* Description Text */}
            <p className='text-sm text-[#222222] leading-relaxed whitespace-pre-line text-justify'>
                {videoGallery.description}
            </p>
        </section>
    )
}
