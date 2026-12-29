import { FaPrint } from 'react-icons/fa'
import { useOutletContext } from 'react-router'
import type { PortalOutletContext } from '../types'

export function OfficersHeadOfficePage() {
    const { content } = useOutletContext<PortalOutletContext>()
    const { officersHeadOfficePage } = content

    const handlePrint = () => {
        if (typeof window !== 'undefined') {
            window.print()
        }
    }

    return (
        <article className='bg-white py-2 space-y-6'>
            {/* Print Action + Page Heading + Badge */}
            <div className='space-y-3 border-b border-gray-200 pb-4'>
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
                    {officersHeadOfficePage.pageTitle}
                </h1>

                <div className='flex flex-wrap items-center gap-3'>
                    <span className='inline-block bg-[#f2f2f2] text-[#333333] text-xs font-medium px-3 py-1 rounded-md'>
                        {officersHeadOfficePage.contentTypeBadge}
                    </span>
                    <p className='text-sm font-medium text-primary-bg'>
                        {officersHeadOfficePage.subtitle}
                    </p>
                </div>
            </div>

            {/* Officers & Staff Table (No Photos) */}
            <div className='overflow-x-auto'>
                <table className='w-full border-collapse border border-gray-300 text-sm text-[#222222]'>
                    <thead>
                        <tr className='bg-[#f4f8f5] text-left'>
                            <th className='border border-gray-300 px-4 py-3 font-semibold text-center w-16'>
                                {officersHeadOfficePage.tableHeaders.sl}
                            </th>
                            <th className='border border-gray-300 px-4 py-3 font-semibold'>
                                {officersHeadOfficePage.tableHeaders.name}
                            </th>
                            <th className='border border-gray-300 px-4 py-3 font-semibold'>
                                {
                                    officersHeadOfficePage.tableHeaders
                                        .designation
                                }
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {officersHeadOfficePage.rows.map((row) => {
                            if (row.isGroupHeader) {
                                return (
                                    <tr
                                        key={`group-${row.sl}-${row.name}`}
                                        className='bg-primary-bg/10'
                                    >
                                        <td className='border border-gray-300 px-4 py-2.5 text-center font-bold text-primary-bg'>
                                            {row.sl}
                                        </td>
                                        <td
                                            colSpan={2}
                                            className='border border-gray-300 px-4 py-2.5 font-bold text-primary-bg'
                                        >
                                            {row.name}
                                        </td>
                                    </tr>
                                )
                            }

                            return (
                                <tr
                                    key={`${row.sl}-${row.designation}-${row.name}`}
                                    className='odd:bg-white even:bg-gray-50 hover:bg-[#f0fdf4]/60 transition-colors'
                                >
                                    <td
                                        className={`border border-gray-300 py-3 font-medium ${
                                            row.isSubItem
                                                ? 'pl-7 pr-3 text-right text-gray-600'
                                                : 'px-4 text-center'
                                        }`}
                                    >
                                        {row.sl}
                                    </td>
                                    <td
                                        className={`border border-gray-300 py-3 font-medium text-[#111111] ${
                                            row.isSubItem ? 'pl-8 pr-4' : 'px-4'
                                        }`}
                                    >
                                        {row.isVacant ? (
                                            <span className='inline-block rounded bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-500'>
                                                {
                                                    officersHeadOfficePage.vacantBadgeLabel
                                                }
                                            </span>
                                        ) : (
                                            row.name
                                        )}
                                    </td>
                                    <td className='border border-gray-300 px-4 py-3'>
                                        {row.designation}
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </article>
    )
}
