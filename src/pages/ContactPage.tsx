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

export function ContactPage() {
    const { content } = useOutletContext<PortalOutletContext>()
    const { contactPage } = content
    const [copied, setCopied] = useState<boolean>(false)

    const currentUrl =
        typeof window !== 'undefined'
            ? encodeURIComponent(window.location.href)
            : ''
    const shareTitle = encodeURIComponent(contactPage.pageTitle)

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
                <div className='flex flex-wrap items-center justify-between gap-3'>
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

                    <button
                        type='button'
                        className='inline-flex items-center gap-2 bg-primary-bg hover:bg-primary-dark text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full transition-colors cursor-pointer'
                    >
                        <span>{contactPage.feedbackButtonLabel}</span>
                        <FaCommentDots className='w-4 h-4' />
                    </button>
                </div>

                <div className='text-right border-b border-gray-300 pb-2'>
                    <p className='text-xs italic text-gray-500'>
                        {contactPage.lastUpdatedText}
                    </p>
                </div>
            </div>

            {/* Print Action + Page Heading + Badge */}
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
                    {contactPage.pageTitle}
                </h1>

                <div>
                    <span className='inline-block bg-[#f2f2f2] text-[#333333] text-xs font-medium px-3 py-1 rounded-md'>
                        {contactPage.contentTypeBadge}
                    </span>
                </div>
            </div>

            {/* Contact Table */}
            <div className='space-y-2 pt-2'>
                <p className='text-sm font-semibold text-[#111111]'>
                    {contactPage.tableCaption}
                </p>

                <div className='overflow-x-auto'>
                    <table className='w-full max-w-2xl border-collapse border border-gray-300 text-sm text-[#111111]'>
                        <thead>
                            <tr className='bg-white text-center'>
                                <th className='border border-gray-300 px-3 py-2.5 font-semibold'>
                                    {contactPage.tableHeaders.officeName}
                                </th>
                                <th className='border border-gray-300 px-3 py-2.5 font-semibold'>
                                    {contactPage.tableHeaders.address}
                                </th>
                                <th className='border border-gray-300 px-3 py-2.5 font-semibold'>
                                    {contactPage.tableHeaders.phoneAndHours}
                                </th>
                                <th className='border border-gray-300 px-3 py-2.5 font-semibold'>
                                    {contactPage.tableHeaders.email}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className='align-top'>
                                <td className='border border-gray-300 px-3 py-3 font-medium'>
                                    {contactPage.row.officeName}
                                </td>
                                <td className='border border-gray-300 px-3 py-3'>
                                    {contactPage.row.address}
                                </td>
                                <td className='border border-gray-300 px-3 py-3 whitespace-pre-line'>
                                    {contactPage.row.phoneAndHours}
                                </td>
                                <td className='border border-gray-300 px-3 py-3'>
                                    <a
                                        href={`mailto:${contactPage.row.email}`}
                                        className='text-[#111111] hover:text-primary-bg hover:underline break-all'
                                    >
                                        {contactPage.row.email}
                                    </a>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Full-Width Embedded Google Map */}
            <div className='w-full h-[480px] sm:h-[560px] border border-gray-300 overflow-hidden'>
                <iframe
                    src={contactPage.embedUrl}
                    title={contactPage.pageTitle}
                    className='w-full h-full border-0'
                    loading='lazy'
                    referrerPolicy='no-referrer-when-downgrade'
                    allowFullScreen
                />
            </div>
        </article>
    )
}
