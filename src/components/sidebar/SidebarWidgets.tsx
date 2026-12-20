import { FaCheckCircle, FaChevronRight, FaFacebookF } from 'react-icons/fa'
import { TiArrowRight } from 'react-icons/ti'
import { PORTAL_ASSETS } from '../../data/assets'
import type { SidebarWidgetsProps } from '../../types'
import { EmergencyContactsWidget } from './EmergencyContactsWidget'

const CARD_CLASS =
    'bg-white border border-gray-100 rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-2.5'
const HEADER_CLASS =
    'bg-linear-to-r from-primary-bg to-primary-dark text-white text-sm font-medium px-3 py-1.5 rounded-sm leading-snug'

export function SidebarWidgets({ sidebar }: SidebarWidgetsProps) {
    return (
        <div className='space-y-4'>
            {/* Internal e-Services */}
            <div className={CARD_CLASS}>
                <div className={HEADER_CLASS}>
                    {sidebar.internalEServicesTitle}
                </div>
                <ul className='divide-y divide-gray-200 mt-1.5 px-1'>
                    {sidebar.internalEServices.map((item) => (
                        <li key={item.label} className='py-2'>
                            <a
                                href={item.href}
                                className='flex items-center justify-between text-sm text-[#333333] hover:text-[#007a3d] transition-colors'
                            >
                                <span>{item.label}</span>
                                <TiArrowRight className='w-5 h-5 text-gray-400 shrink-0' />
                            </a>
                        </li>
                    ))}
                </ul>
                <div className='pt-2 mt-1 border-t border-gray-200 text-center'>
                    <a
                        href='#all-eservices'
                        className='flex items-center justify-center gap-2 w-full bg-white hover:bg-[#f0fdf4] border border-[#009944] text-[#222222] text-sm font-medium py-2 rounded-md transition-colors'
                    >
                        <span>{sidebar.allButtonLabel}</span>
                        <FaChevronRight className='w-2.5 h-2.5 text-gray-500' />
                    </a>
                </div>
            </div>

            {/* myGov & e-Service Banners */}
            <div className='space-y-2'>
                <a
                    href='#mygov'
                    className='block border border-gray-200 rounded-sm overflow-hidden'
                >
                    <img
                        src={PORTAL_ASSETS.myGovBanner}
                        alt='myGov'
                        className='w-full h-auto object-cover'
                    />
                </a>
                <a
                    href='#ekseba'
                    className='block border border-gray-200 rounded-sm overflow-hidden'
                >
                    <img
                        src={PORTAL_ASSETS.ekSebaBanner}
                        alt='e-Service'
                        className='w-full h-auto object-cover'
                    />
                </a>
            </div>

            {/* Important Links */}
            <div className={CARD_CLASS}>
                <div className={HEADER_CLASS}>
                    {sidebar.importantLinksTitle}
                </div>
                <ul className='mt-2.5 px-1 space-y-2'>
                    {sidebar.importantLinks.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                className='flex items-start gap-1.5 text-sm text-[#333333] hover:text-[#007a3d] hover:underline leading-snug'
                            >
                                <span className='w-1.5 h-1.5 rounded-full bg-[#007a3d] mt-1.5 shrink-0' />
                                <span>{link.label}</span>
                            </a>
                        </li>
                    ))}
                </ul>
                <div className='pt-2 mt-2.5 border-t border-gray-200 text-center'>
                    <a
                        href='#all-links'
                        className='flex items-center justify-center gap-2 w-full bg-white hover:bg-[#f0fdf4] border border-[#009944] text-[#222222] text-sm font-medium py-2 rounded-md transition-colors'
                    >
                        <span>{sidebar.allButtonLabel}</span>
                        <FaChevronRight className='w-2.5 h-2.5 text-gray-500' />
                    </a>
                </div>
            </div>

            {/* Service Simplification */}
            <div className={CARD_CLASS}>
                <a
                    href='#service-simplification'
                    className={`${HEADER_CLASS} block hover:opacity-90 transition-opacity`}
                >
                    {sidebar.serviceSimplificationTitle}
                </a>
            </div>

            {/* Innovation Corner */}
            <div className={CARD_CLASS}>
                <div className={HEADER_CLASS}>
                    {sidebar.bangladeshEDirectory}
                </div>
                <div className='mt-2.5'>
                    <a
                        href='#innovation-corner'
                        className='block overflow-hidden rounded-xs'
                    >
                        <img
                            src={PORTAL_ASSETS.innovationBanner}
                            alt={sidebar.bangladeshEDirectory}
                            className='w-full h-auto object-cover'
                        />
                    </a>
                </div>
            </div>

            {/* National Anthem Audio Player */}
            <div className={CARD_CLASS}>
                <div className={HEADER_CLASS}>
                    {sidebar.nationalAnthemTitle}
                </div>
                <div className='mt-2.5'>
                    {/* <div className='flex items-center gap-2 bg-[#f1f3f4] rounded-full py-1.5 border border-gray-200'> */}
                    <span contentEditable='false'>
                        <audio
                            controls
                            preload='metadata'
                            className='w-full'
                            src={PORTAL_ASSETS.nationalAnthemAudio}
                        />
                    </span>
                    {/* </div> */}
                </div>
            </div>

            {/* Emergency Hotline Banner */}
            <a
                href='#hotline'
                className='block border border-gray-200 rounded-sm overflow-hidden'
            >
                <img
                    src={PORTAL_ASSETS.hotlineBanner}
                    alt={sidebar.hotlineTitle}
                    className='w-full h-auto object-cover'
                />
            </a>

            {/* Social Media */}
            <div className={CARD_CLASS}>
                <div className={HEADER_CLASS}>{sidebar.socialMediaTitle}</div>
                <div className='mt-2.5 flex items-center gap-2'>
                    <a
                        href='#facebook'
                        aria-label='Facebook'
                        className='w-7 h-7 rounded-xs bg-[#1877f2] hover:bg-[#145dbf] text-white flex items-center justify-center transition-colors'
                    >
                        <FaFacebookF className='w-3.5 h-3.5' />
                    </a>
                </div>
            </div>

            {/* Application for New Website of Government Office */}
            <a
                href='#new-website-application'
                className={`${HEADER_CLASS} block py-2.5 hover:opacity-90 transition-opacity`}
            >
                {sidebar.newWebsiteApplicationTitle}
            </a>

            {/* Emergency Contacts */}
            <EmergencyContactsWidget
                title={sidebar.emergencyContactTitle}
                contacts={sidebar.emergencyContacts}
                seeAllLabel={sidebar.seeAllServicesLabel}
                lessLabel={sidebar.lessLabel}
            />

            {/* Investment Education Program */}
            <div className={CARD_CLASS}>
                <div className={HEADER_CLASS}>
                    {sidebar.investmentEducationTitle}
                </div>

                <ul className='mt-3 pb-2 space-y-2.5 px-1'>
                    {sidebar.investmentEducationLinks.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                className='flex items-center gap-2.5 text-[15px] text-[#111111] hover:text-[#007a3d] transition-colors leading-snug'
                            >
                                <FaCheckCircle className='w-4 h-4 text-[#5cb811] shrink-0' />
                                <span>{link.label}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
