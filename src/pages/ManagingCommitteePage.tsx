import { FaPrint, FaUserCircle } from 'react-icons/fa'
import { useOutletContext } from 'react-router'
import { PORTAL_ASSETS } from '../data/assets'
import type { PortalOutletContext } from '../types'

export function ManagingCommitteePage() {
    const { content } = useOutletContext<PortalOutletContext>()
    const { managingCommitteePage } = content
    const { officerInCharge } = managingCommitteePage

    const officerPhoto = officerInCharge.photoKey
        ? PORTAL_ASSETS.officials[officerInCharge.photoKey]
        : undefined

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
                    {managingCommitteePage.pageTitle}
                </h1>

                <div className='flex flex-wrap items-center gap-3'>
                    <span className='inline-block bg-[#f2f2f2] text-[#333333] text-xs font-medium px-3 py-1 rounded-md'>
                        {managingCommitteePage.contentTypeBadge}
                    </span>
                    <p className='text-sm font-medium text-primary-bg'>
                        {managingCommitteePage.committeeSubtitle}
                    </p>
                </div>
            </div>

            {/* Managing Committee Table */}
            <div className='overflow-x-auto'>
                <table className='w-full border-collapse border border-gray-300 text-sm text-[#222222]'>
                    <thead>
                        <tr className='bg-[#f4f8f5] text-left'>
                            <th className='border border-gray-300 px-4 py-3 font-semibold text-center w-16'>
                                {managingCommitteePage.tableHeaders.sl}
                            </th>
                            <th className='border border-gray-300 px-4 py-3 font-semibold'>
                                {managingCommitteePage.tableHeaders.name}
                            </th>
                            <th className='border border-gray-300 px-4 py-3 font-semibold'>
                                {managingCommitteePage.tableHeaders.designation}
                            </th>
                            <th className='border border-gray-300 px-4 py-3 font-semibold text-center w-36'>
                                {managingCommitteePage.tableHeaders.photo}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {managingCommitteePage.members.map((member) => {
                            const photoUrl = member.photoKey
                                ? PORTAL_ASSETS.officials[member.photoKey]
                                : undefined

                            return (
                                <tr
                                    key={`${member.sl}-${member.name}`}
                                    className='odd:bg-white even:bg-gray-50 hover:bg-[#f0fdf4]/60 transition-colors'
                                >
                                    <td className='border border-gray-300 px-4 py-3 text-center font-medium'>
                                        {member.sl}
                                    </td>
                                    <td className='border border-gray-300 px-4 py-3 font-medium text-[#111111]'>
                                        {member.name}
                                    </td>
                                    <td className='border border-gray-300 px-4 py-3'>
                                        {member.designation}
                                    </td>
                                    <td className='border border-gray-300 px-4 py-2.5 text-center'>
                                        {photoUrl ? (
                                            <img
                                                src={photoUrl}
                                                alt={member.name}
                                                className='w-14 h-16 object-cover object-top rounded border border-gray-200 mx-auto'
                                            />
                                        ) : (
                                            <div className='inline-flex flex-col items-center justify-center gap-0.5 text-gray-400'>
                                                <FaUserCircle className='w-7 h-7' />
                                                <span className='text-[11px]'>
                                                    {
                                                        managingCommitteePage.photoPendingLabel
                                                    }
                                                </span>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>

            {/* Officer-in-Charge Section */}
            <section className='space-y-3 pt-2'>
                <h2 className='text-lg font-bold text-[#111111] border-b border-gray-200 pb-1.5'>
                    {officerInCharge.sectionTitle}
                </h2>

                <div className='flex flex-col sm:flex-row items-start gap-5'>
                    {officerPhoto && (
                        <div className='shrink-0 border border-gray-300 rounded-md p-1.5 bg-white'>
                            <img
                                src={officerPhoto}
                                alt={officerInCharge.name}
                                className='w-32 h-36 object-cover object-top rounded'
                            />
                        </div>
                    )}

                    <div className='overflow-x-auto flex-1 w-full'>
                        <table className='w-full max-w-2xl border-collapse border border-gray-300 text-sm text-[#222222]'>
                            <tbody>
                                <tr className='odd:bg-white even:bg-gray-50'>
                                    <th className='border border-gray-300 bg-[#f4f8f5] px-4 py-2.5 text-left font-semibold w-48'>
                                        {officerInCharge.nameLabel}
                                    </th>
                                    <td className='border border-gray-300 px-4 py-2.5 font-medium text-[#111111]'>
                                        {officerInCharge.name}
                                    </td>
                                </tr>
                                <tr className='odd:bg-white even:bg-gray-50'>
                                    <th className='border border-gray-300 bg-[#f4f8f5] px-4 py-2.5 text-left font-semibold'>
                                        {officerInCharge.designationLabel}
                                    </th>
                                    <td className='border border-gray-300 px-4 py-2.5'>
                                        {officerInCharge.designation}
                                    </td>
                                </tr>
                                <tr className='odd:bg-white even:bg-gray-50'>
                                    <th className='border border-gray-300 bg-[#f4f8f5] px-4 py-2.5 text-left font-semibold'>
                                        {
                                            officerInCharge.appointingAuthorityLabel
                                        }
                                    </th>
                                    <td className='border border-gray-300 px-4 py-2.5'>
                                        {officerInCharge.appointingAuthority}
                                    </td>
                                </tr>
                                <tr className='odd:bg-white even:bg-gray-50'>
                                    <th className='border border-gray-300 bg-[#f4f8f5] px-4 py-2.5 text-left font-semibold'>
                                        {officerInCharge.tenureLabel}
                                    </th>
                                    <td className='border border-gray-300 px-4 py-2.5'>
                                        {officerInCharge.tenure}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </article>
    )
}
