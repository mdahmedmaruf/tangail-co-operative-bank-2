import { useState } from 'react'
import {
    FaBars,
    FaChevronDown,
    FaChevronUp,
    FaHome,
    FaTimes,
} from 'react-icons/fa'
import { Link, NavLink } from 'react-router'
import type { NavItem, NavbarProps } from '../../types'

export function Navbar({
    navItems,
    moreLabel,
    lessLabel,
    initialVisibleCount,
}: NavbarProps) {
    const [showMoreDesktop, setShowMoreDesktop] = useState<boolean>(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false)
    const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(
        null,
    )

    const primaryItems = navItems.slice(0, initialVisibleCount)
    const extraItems = navItems.slice(initialVisibleCount)
    const hasExtraItems = extraItems.length > 0

    const closeMobileMenu = () => {
        setMobileMenuOpen(false)
        setOpenMobileDropdown(null)
    }

    const renderDesktopItem = (item: NavItem) => {
        const hasChildren = Boolean(item.children && item.children.length > 0)

        return (
            <li key={item.id} className='relative group'>
                {hasChildren ? (
                    <button
                        type='button'
                        className='flex items-center gap-1.5 px-3.5 py-2 rounded-md text-[15px] font-medium hover:bg-[#44BE71] transition-colors whitespace-nowrap cursor-pointer'
                    >
                        <span>{item.label}</span>
                        <FaChevronDown className='w-3 h-3 opacity-85' />
                    </button>
                ) : (
                    <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-1.5 px-3.5 py-2 rounded-md text-[15px] font-medium transition-colors whitespace-nowrap ${
                                isActive ? 'bg-[#44BE71]' : 'hover:bg-[#44BE71]'
                            }`
                        }
                    >
                        <span>{item.label}</span>
                    </NavLink>
                )}

                {hasChildren && item.children && (
                    <ul className='invisible opacity-0 group-hover:visible group-hover:opacity-100 absolute left-0 top-full z-50 min-w-52 bg-white text-[#222222] rounded-md shadow-lg border border-gray-200 py-1 transition-all duration-150'>
                        {item.children.map((sub, idx) => (
                            <li
                                key={sub.id}
                                className={
                                    idx !== 0
                                        ? 'border-t border-dotted border-gray-300 mx-3'
                                        : 'mx-3'
                                }
                            >
                                <NavLink
                                    to={sub.path}
                                    className={({ isActive }) =>
                                        `block py-2.5 text-sm transition-colors ${
                                            isActive
                                                ? 'text-primary-bg font-semibold'
                                                : 'text-[#222222] hover:text-primary-bg'
                                        }`
                                    }
                                >
                                    {sub.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                )}
            </li>
        )
    }

    return (
        <nav className='bg-primary-bg text-white relative'>
            {/* Top Bar */}
            <div className='flex items-center justify-between px-3 py-2.5'>
                {/* Left: Home + Desktop Primary Row */}
                <div className='flex items-center gap-1'>
                    <Link
                        to='/'
                        aria-label='Home'
                        onClick={closeMobileMenu}
                        className='flex items-center px-3 py-2 rounded-md hover:bg-[#44BE71] transition-colors'
                    >
                        <FaHome className='w-5 h-5' />
                    </Link>

                    <ul className='hidden lg:flex items-center gap-1'>
                        {primaryItems.map(renderDesktopItem)}
                    </ul>
                </div>

                {/* Right: Desktop More/Less Button */}
                {hasExtraItems && (
                    <button
                        type='button'
                        onClick={() => setShowMoreDesktop((prev) => !prev)}
                        aria-expanded={showMoreDesktop}
                        className='hidden lg:inline-flex items-center gap-2 bg-[#44BE71]/80 hover:bg-[#44BE71] text-white text-sm font-medium px-4 py-2 rounded-md transition-colors cursor-pointer shrink-0'
                    >
                        {showMoreDesktop ? (
                            <FaChevronUp className='w-3.5 h-3.5' />
                        ) : (
                            <FaBars className='w-3.5 h-3.5' />
                        )}
                        <span>{showMoreDesktop ? lessLabel : moreLabel}</span>
                    </button>
                )}

                {/* Right: Mobile Hamburger Toggle */}
                <button
                    type='button'
                    onClick={() => setMobileMenuOpen((prev) => !prev)}
                    aria-label='Toggle navigation menu'
                    aria-expanded={mobileMenuOpen}
                    className='lg:hidden inline-flex items-center justify-center p-2 rounded-md bg-[#44BE71]/80 hover:bg-[#44BE71] transition-colors cursor-pointer'
                >
                    {mobileMenuOpen ? (
                        <FaTimes className='w-5 h-5' />
                    ) : (
                        <FaBars className='w-5 h-5' />
                    )}
                </button>
            </div>

            {/* Desktop Second Row (Expanded via More / আরও) */}
            {showMoreDesktop && hasExtraItems && (
                <div className='hidden lg:block px-3 pb-3 pt-1'>
                    <ul className='flex flex-wrap items-center gap-1'>
                        {extraItems.map(renderDesktopItem)}
                    </ul>
                </div>
            )}

            {/* Mobile Responsive Drawer */}
            {mobileMenuOpen && (
                <div className='lg:hidden border-t border-white/20 px-3 py-2 space-y-1'>
                    {navItems.map((item) => {
                        const hasChildren = Boolean(
                            item.children && item.children.length > 0,
                        )
                        const isOpen = openMobileDropdown === item.id

                        if (!hasChildren) {
                            return (
                                <NavLink
                                    key={item.id}
                                    to={item.path}
                                    onClick={closeMobileMenu}
                                    className={({ isActive }) =>
                                        `block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                                            isActive
                                                ? 'bg-[#44BE71]'
                                                : 'hover:bg-[#44BE71]'
                                        }`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            )
                        }

                        return (
                            <div key={item.id}>
                                <button
                                    type='button'
                                    onClick={() =>
                                        setOpenMobileDropdown((prev) =>
                                            prev === item.id ? null : item.id,
                                        )
                                    }
                                    aria-expanded={isOpen}
                                    className='w-full flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium hover:bg-[#44BE71] transition-colors cursor-pointer'
                                >
                                    <span>{item.label}</span>
                                    {isOpen ? (
                                        <FaChevronUp className='w-3.5 h-3.5' />
                                    ) : (
                                        <FaChevronDown className='w-3.5 h-3.5' />
                                    )}
                                </button>

                                {isOpen && item.children && (
                                    <ul className='mt-1 ml-3 pl-3 border-l border-white/30 space-y-1'>
                                        {item.children.map((sub) => (
                                            <li key={sub.id}>
                                                <NavLink
                                                    to={sub.path}
                                                    onClick={closeMobileMenu}
                                                    className={({ isActive }) =>
                                                        `block px-3 py-2 rounded-md text-sm transition-colors ${
                                                            isActive
                                                                ? 'bg-white text-primary-bg font-semibold'
                                                                : 'text-white/90 hover:bg-[#44BE71]'
                                                        }`
                                                    }
                                                >
                                                    {sub.label}
                                                </NavLink>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        )
                    })}
                </div>
            )}
        </nav>
    )
}
