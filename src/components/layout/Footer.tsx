import { PORTAL_ASSETS } from '../../data/assets'
import type { FooterProps } from '../../types'
import { formatLastUpdated } from '../../utils/formatDate'

export function Footer({ language, footer }: FooterProps) {
    const formattedDate = formatLastUpdated(__BUILD_TIME__, language)

    return (
        <footer className='mt-6'>
            {/* Footer Top Artwork */}
            <div className='w-full bg-white leading-none'>
                <img
                    src={PORTAL_ASSETS.footerTopBg}
                    alt=''
                    aria-hidden='true'
                    className='w-full h-auto block select-none'
                />
            </div>

            {/* Main Gray Footer Bar */}
            <div className='bg-[#e6e6e6] px-4 pt-3 pb-4 text-[#111111]'>
                {/* Top Centered Disclaimer */}
                <p className='text-center text-[12px] leading-relaxed text-[#555555] max-w-230 mx-auto'>
                    {footer.disclaimer}
                </p>

                {/* Bottom Row: Last Updated (Left) & Attribution + Logos (Right) */}
                <div className='mt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4'>
                    {/* Bottom Left */}
                    <p className='text-[12px] text-[#111111] pb-1'>
                        {footer.lastUpdatedPrefix} {formattedDate}
                    </p>

                    {/* Bottom Right */}
                    <div className='flex flex-col md:items-end gap-1.5'>
                        <p className='text-[11px] text-[#111111] md:text-right'>
                            {footer.plannedBy}
                        </p>
                        <div className='flex items-center gap-3'>
                            <span className='text-[11px] text-[#111111] whitespace-nowrap'>
                                {footer.technicalSupportLabel}
                            </span>
                            <img
                                src={PORTAL_ASSETS.technicalSupportLogo}
                                alt={footer.technicalSupportLabel}
                                className='h-10 w-auto object-contain'
                            />
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
