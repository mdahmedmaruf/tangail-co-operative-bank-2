import { useEffect, useState } from 'react'
import {
    Outlet,
    ScrollRestoration,
    useLocation,
    useMatches,
} from 'react-router'
import { Footer } from '../components/layout/Footer'
import { HeroBanner } from '../components/layout/HeroBanner'
import { Navbar } from '../components/layout/Navbar'
import { TopUtilityBar } from '../components/layout/TopUtilityBar'
import { RightSidebar } from '../components/sidebar/RightSidebar'
import { PORTAL_CONTENT } from '../data/portalContent'
import type { Language, PortalOutletContext, RouteHandle } from '../types'

export function RootLayout() {
    const [language, setLanguage] = useState<Language>('bn')
    const content = PORTAL_CONTENT[language]
    const matches = useMatches()
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }, [pathname])

    const hideSidebar = matches.some(
        (match) => (match.handle as RouteHandle | undefined)?.hideSidebar,
    )

    const handleToggleLanguage = () => {
        setLanguage((prev) => (prev === 'bn' ? 'en' : 'bn'))
    }

    const outletContext: PortalOutletContext = { language, content }

    return (
        <div className='min-h-screen'>
            <div className='max-w-255 mx-auto bg-white'>
                <TopUtilityBar
                    language={language}
                    content={content.topBar}
                    onToggleLanguage={handleToggleLanguage}
                />
                <HeroBanner language={language} content={content.hero} />
                <Navbar
                    navItems={content.navItems}
                    moreLabel={content.navMoreLabel}
                    lessLabel={content.navLessLabel}
                    initialVisibleCount={content.navInitialVisibleCount}
                />

                <main className='grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6'>
                    <div
                        className={
                            hideSidebar
                                ? 'lg:col-span-12 space-y-6'
                                : 'lg:col-span-9 space-y-6'
                        }
                    >
                        <Outlet context={outletContext} />
                    </div>

                    {!hideSidebar && (
                        <aside className='lg:col-span-3'>
                            <RightSidebar
                                officials={content.officials}
                                sidebar={content.sidebar}
                            />
                        </aside>
                    )}
                </main>

                <Footer language={language} footer={content.footer} />
                <ScrollRestoration />
            </div>
        </div>
    )
}
