import { useEffect, useState } from 'react'
import { PORTAL_ASSETS } from '../../data/assets'
import type { HeroBannerProps } from '../../types'

export function HeroBanner({ content }: HeroBannerProps) {
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const slides = PORTAL_ASSETS.heroSlides

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % slides.length)
        }, 4500)

        return () => window.clearInterval(timer)
    }, [slides.length])

    return (
        <header className='relative w-full h-45 sm:h-55 overflow-hidden bg-[#144d29]'>
            {/* Auto-Playing Crossfade Slides */}
            {slides.map((src, index) => (
                <img
                    key={src}
                    src={src}
                    alt={`${content.title} banner ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                        index === activeIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                />
            ))}

            {/* Subtle Dark Gradient Overlay for Text Readability */}
            <div className='absolute inset-0 bg-linear-to-r from-black/60 via-black/30 to-transparent' />

            {/* Logo & Bank Title */}
            <div className='relative z-10 h-full flex items-center px-5 sm:px-8'>
                <div className='flex items-center gap-4'>
                    <img
                        src={PORTAL_ASSETS.govLogo}
                        alt='Government of Bangladesh Logo'
                        className='w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 p-0.5 shadow-md shrink-0 object-contain'
                    />
                    <div className='text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]'>
                        <h1 className='text-lg sm:text-3xl font-bold leading-tight mb-4'>
                            {content.title}
                        </h1>
                        <p className='text-sm sm:text-xl text-white/95 mt-0.5'>
                            {content.subtitle}
                        </p>
                    </div>
                </div>
            </div>

            {/* Slide Indicator Dots */}
            <div className='absolute bottom-2.5 right-4 z-10 flex items-center gap-1.5'>
                {slides.map((src, index) => (
                    <button
                        key={src}
                        type='button'
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                            index === activeIndex
                                ? 'bg-white scale-110'
                                : 'bg-white/50 hover:bg-white/80'
                        }`}
                    />
                ))}
            </div>
        </header>
    )
}
