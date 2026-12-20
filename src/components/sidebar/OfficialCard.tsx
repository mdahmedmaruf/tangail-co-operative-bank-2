import { PORTAL_ASSETS } from '../../data/assets'
import type { OfficialCardProps } from '../../types'

export function OfficialCard({ official }: OfficialCardProps) {
    return (
        <div className='bg-white border border-gray-100 rounded-sm shadow-[0_1px_4px_rgba(0,0,0,0.06)] p-2.5 pb-6'>
            {/* Rounded Gradient Role Header */}
            <div className='bg-linear-to-r from-primary-bg to-primary-dark text-white text-sm font-medium px-3 py-1.5 rounded-sm leading-snug'>
                {official.roleHeader}
            </div>

            {/* Portrait Image */}
            <div className='mt-3 mb-2.5 flex justify-center'>
                <img
                    src={PORTAL_ASSETS.officials[official.photoKey]}
                    alt={official.name}
                    className='w-full max-w-47.5 aspect-[4/4.3] object-cover object-top'
                />
            </div>

            {/* Centered Name, Designation & Organization */}
            <div className='text-center px-1 space-y-0.5 text-xs leading-[1.45] text-[#222222]'>
                <p className='font-semibold text-xs'>{official.name}</p>
                <p className='text-[#333333] whitespace-pre-line'>
                    {official.designation}
                </p>
                <p className='text-[#333333] whitespace-pre-line'>
                    {official.organization}
                </p>
                {official.subOrganization && (
                    <p className='text-[#333333]'>{official.subOrganization}</p>
                )}
            </div>
        </div>
    )
}
