import { Link } from 'react-router'

export function PortalLogo() {
    return (
        <Link to='/' aria-label='Home page'>
            <div
                className='h-16 w-16 sm:h-20 sm:w-20 relative flex shrink-0 items-center justify-center rounded-full border-2 border-amber-300/90 bg-white/95 shadow-md'
                title='Logo (Pending — placeholder crest)'
            >
                <svg
                    viewBox='0 0 64 64'
                    className='h-4/5 w-4/5'
                    aria-hidden='true'
                >
                    <circle
                        cx='32'
                        cy='32'
                        r='29'
                        fill='#ecfdf5'
                        stroke='#006a4e'
                        strokeWidth='2.5'
                    />
                    <circle
                        cx='32'
                        cy='32'
                        r='23'
                        fill='none'
                        stroke='#683091'
                        strokeWidth='1.2'
                        strokeDasharray='3 2'
                    />
                    <path d='M16 28 L32 16 L48 28 Z' fill='#006a4e' />
                    <rect
                        x='20'
                        y='30'
                        width='4'
                        height='14'
                        rx='1'
                        fill='#006a4e'
                    />
                    <rect
                        x='30'
                        y='30'
                        width='4'
                        height='14'
                        rx='1'
                        fill='#006a4e'
                    />
                    <rect
                        x='40'
                        y='30'
                        width='4'
                        height='14'
                        rx='1'
                        fill='#006a4e'
                    />
                    <rect
                        x='16'
                        y='45'
                        width='32'
                        height='3.5'
                        rx='1.5'
                        fill='#dc2626'
                    />
                    <circle cx='32' cy='23' r='2.2' fill='#fbbf24' />
                </svg>
            </div>
        </Link>
    )
}
