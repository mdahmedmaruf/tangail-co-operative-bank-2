import { useState } from 'react'
import {
    FaCommentDots,
    FaFacebookF,
    FaFacebookMessenger,
    FaLink,
    FaLinkedinIn,
    FaPrint,
    FaViber,
    FaWhatsapp,
} from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { useOutletContext } from 'react-router'
import type { PortalOutletContext } from '../types'

export function AboutPage() {
    const { content } = useOutletContext<PortalOutletContext>()
    const { aboutPage } = content
    const [copied, setCopied] = useState<boolean>(false)

    const currentUrl =
        typeof window !== 'undefined'
            ? encodeURIComponent(window.location.href)
            : ''
    const shareTitle = encodeURIComponent(aboutPage.pageTitle)

    const handleCopyLink = async () => {
        if (typeof window === 'undefined') return
        await navigator.clipboard.writeText(window.location.href)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const handlePrint = () => {
        if (typeof window !== 'undefined') {
            window.print()
        }
    }

    return (
        <article className='bg-white py-2 space-y-5'>
            {/* Share & Feedback Bar */}
            <div className='space-y-3'>
                <p className='text-sm font-medium text-[#d9232d]'>
                    {aboutPage.shareLabel}
                </p>

                <div className='flex flex-wrap items-center justify-between gap-3'>
                    {/* Social Share Icons */}
                    <div className='flex flex-wrap items-center gap-2'>
                        <a
                            href={`https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='Share on Facebook'
                            className='w-8 h-8 rounded-full bg-[#3b5998] text-white flex items-center justify-center hover:opacity-90 transition-opacity'
                        >
                            <FaFacebookF className='w-3.5 h-3.5' />
                        </a>
                        <a
                            href={`https://twitter.com/intent/tweet?url=${currentUrl}&text=${shareTitle}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='Share on X'
                            className='w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center hover:opacity-90 transition-opacity'
                        >
                            <FaXTwitter className='w-3.5 h-3.5' />
                        </a>
                        <a
                            href={`https://wa.me/?text=${shareTitle}%20${currentUrl}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='Share on WhatsApp'
                            className='w-8 h-8 rounded-full bg-[#25d366] text-white flex items-center justify-center hover:opacity-90 transition-opacity'
                        >
                            <FaWhatsapp className='w-4 h-4' />
                        </a>
                        <a
                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${currentUrl}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='Share on LinkedIn'
                            className='w-8 h-8 rounded-full bg-[#0a66c2] text-white flex items-center justify-center hover:opacity-90 transition-opacity'
                        >
                            <FaLinkedinIn className='w-3.5 h-3.5' />
                        </a>
                        <a
                            href={`viber://forward?text=${shareTitle}%20${currentUrl}`}
                            aria-label='Share on Viber'
                            className='w-8 h-8 rounded-full bg-[#7360f2] text-white flex items-center justify-center hover:opacity-90 transition-opacity'
                        >
                            <FaViber className='w-4 h-4' />
                        </a>
                        <button
                            type='button'
                            onClick={handleCopyLink}
                            aria-label='Copy link'
                            title={copied ? 'Copied!' : 'Copy link'}
                            className='w-8 h-8 rounded-full bg-[#38bdf8] text-white flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer'
                        >
                            <FaLink className='w-3.5 h-3.5' />
                        </button>
                        <a
                            href={`fb-messenger://share/?link=${currentUrl}`}
                            aria-label='Share on Messenger'
                            className='w-8 h-8 rounded-full bg-[#0084ff] text-white flex items-center justify-center hover:opacity-90 transition-opacity'
                        >
                            <FaFacebookMessenger className='w-4 h-4' />
                        </a>
                    </div>

                    {/* Feedback Button */}
                    <button
                        type='button'
                        className='inline-flex items-center gap-2 bg-primary-bg hover:bg-primary-dark text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-colors cursor-pointer'
                    >
                        <span>{aboutPage.feedbackButtonLabel}</span>
                        <FaCommentDots className='w-4 h-4' />
                    </button>
                </div>

                {/* Last Updated */}
                <div className='text-right border-b border-gray-300 pb-2'>
                    <p className='text-xs italic text-gray-500'>
                        {aboutPage.lastUpdatedText}
                    </p>
                </div>
            </div>

            {/* Print Action + Page Heading */}
            <div className='space-y-3'>
                <div className='flex justify-end'>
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
                    {aboutPage.pageTitle}
                </h1>

                <div>
                    <span className='inline-block bg-[#f2f2f2] text-[#333333] text-xs font-medium px-3 py-1 rounded-md'>
                        {aboutPage.contentTypeBadge}
                    </span>
                </div>
            </div>

            {/* Section 4.1: Introduction */}
            <section className='space-y-3 pt-2'>
                <h2 className='text-lg font-bold text-[#111111] border-b border-gray-200 pb-1.5'>
                    {aboutPage.introTitle}
                </h2>
                {aboutPage.introParagraphs.map((paragraph, idx) => (
                    <p
                        key={idx}
                        className='text-sm sm:text-[15px] text-[#222222] leading-7 text-justify'
                    >
                        {paragraph}
                    </p>
                ))}
            </section>

            {/* Section 4.2: Background of Establishment */}
            <section className='space-y-3 pt-2'>
                <div className='text-center'>
                    <h2 className='inline-block text-lg font-bold text-primary-bg border-b-2 border-primary-bg pb-0.5'>
                        {aboutPage.backgroundTitle}
                    </h2>
                </div>
                {aboutPage.backgroundParagraphs.map((paragraph, idx) => (
                    <p
                        key={idx}
                        className='text-sm sm:text-[15px] text-[#222222] leading-7 text-justify'
                    >
                        {paragraph}
                    </p>
                ))}
            </section>

            {/* Section 4.3: Registration Timeline */}
            <section className='space-y-3 pt-2'>
                <h2 className='text-lg font-bold text-[#111111] border-b border-gray-200 pb-1.5'>
                    {aboutPage.timelineTitle}
                </h2>

                <div className='overflow-x-auto'>
                    <table className='w-full border-collapse border border-gray-300 text-sm text-[#222222]'>
                        <thead>
                            <tr className='bg-[#f4f8f5] text-left'>
                                <th className='border border-gray-300 px-4 py-2.5 font-semibold'>
                                    {aboutPage.timelineHeaders.date}
                                </th>
                                <th className='border border-gray-300 px-4 py-2.5 font-semibold'>
                                    {aboutPage.timelineHeaders.event}
                                </th>
                                <th className='border border-gray-300 px-4 py-2.5 font-semibold'>
                                    {aboutPage.timelineHeaders.registrationNo}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {aboutPage.timelineRows.map((row) => (
                                <tr
                                    key={`${row.date}-${row.registrationNo}`}
                                    className='odd:bg-white even:bg-gray-50'
                                >
                                    <td className='border border-gray-300 px-4 py-2.5'>
                                        {row.date}
                                    </td>
                                    <td className='border border-gray-300 px-4 py-2.5'>
                                        {row.event}
                                    </td>
                                    <td className='border border-gray-300 px-4 py-2.5 font-medium'>
                                        {row.registrationNo}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className='text-sm sm:text-[15px] text-[#222222] leading-7 text-justify'>
                    {aboutPage.timelineNote}
                </p>
            </section>

            {/* Section 4.4: Current Position */}
            <section className='space-y-3 pt-2'>
                <h2 className='text-lg font-bold text-[#111111] border-b border-gray-200 pb-1.5'>
                    {aboutPage.currentPositionTitle}
                </h2>
                <p className='text-sm sm:text-[15px] text-[#222222] leading-7 text-justify'>
                    {aboutPage.currentPositionParagraph}
                </p>
            </section>
        </article>
    )
}
