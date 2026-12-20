import { useLocation, useOutletContext } from 'react-router'
import type { PortalOutletContext } from '../types'

export function PortalSectionPage() {
    const { pathname } = useLocation()
    const { content, language } = useOutletContext<PortalOutletContext>()

    const matchedItem =
        content.navItems.find((item) => item.path === pathname) ??
        content.navItems
            .flatMap((item) => item.children ?? [])
            .find((sub) => sub.path === pathname)

    const pageTitle =
        matchedItem?.label ??
        (language === 'bn' ? 'তথ্য পাতা' : 'Information Page')

    return (
        <section className='bg-white border border-gray-200 rounded-xl shadow-[0_1px_3px_#cdcdcd] p-6 space-y-4'>
            <h1 className='text-2xl font-semibold text-[#222222] border-b border-gray-200 pb-3'>
                {pageTitle}
            </h1>
            <p className='text-sm text-[#444444] leading-relaxed'>
                {language === 'bn'
                    ? `${pageTitle} সম্পর্কিত বিস্তারিত তথ্য শীঘ্রই এখানে যুক্ত করা হবে।`
                    : `Detailed information for ${pageTitle} will be published here soon.`}
            </p>
        </section>
    )
}
