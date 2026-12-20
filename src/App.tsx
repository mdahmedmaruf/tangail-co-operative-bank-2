import { useState } from 'react'
import { DocumentarySection } from './components/home/DocumentarySection'
import { LocationMap } from './components/home/LocationMap'
import { NoticeBoard } from './components/home/NoticeBoard'
import { ServiceCardsGrid } from './components/home/ServiceCardsGrid'
import { VideoGallery } from './components/home/VideoGallery'
import { AccessibilityButton } from './components/layout/AccessibilityButton'
import { Footer } from './components/layout/Footer'
import { HeroBanner } from './components/layout/HeroBanner'
import { Navbar } from './components/layout/Navbar'
import { TopUtilityBar } from './components/layout/TopUtilityBar'
import { RightSidebar } from './components/sidebar/RightSidebar'
import { PORTAL_CONTENT } from './data/portalContent'
import type { Language } from './types'

export default function App() {
    const [language, setLanguage] = useState<Language>('bn')
    const content = PORTAL_CONTENT[language]

    const handleToggleLanguage = (): void => {
        setLanguage((prev) => (prev === 'bn' ? 'en' : 'bn'))
    }

    return (
        <div className='min-h-screen portal-bg-pattern'>
            <div className='max-w-255 mx-auto bg-white '>
                <AccessibilityButton />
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

                {/* 73% / 27% National Portal Two-Column Layout */}
                <main className='grid grid-cols-1 lg:grid-cols-12 gap-5 p-7'>
                    {/* Left Main Column (~73%) */}
                    <div className='lg:col-span-9 space-y-5'>
                        <NoticeBoard
                            noticeBoard={content.noticeBoard}
                            newsTicker={content.newsTicker}
                        />
                        <ServiceCardsGrid
                            cards={content.serviceCards}
                            allServicesLabel={content.allServicesLabel}
                            lessServicesLabel={content.lessServicesLabel}
                        />
                        {content.videoGallery && (
                            <VideoGallery videoGallery={content.videoGallery} />
                        )}
                        <LocationMap data={content.locationMap} />
                        <DocumentarySection data={content.documentary} />
                    </div>

                    {/* Right Sidebar (~27%) — Step 5 */}
                    <aside className='lg:col-span-3'>
                        <div className='lg:col-span-3'>
                            <RightSidebar
                                officials={content.officials}
                                sidebar={content.sidebar}
                            />
                        </div>
                    </aside>
                </main>
                <Footer language={language} footer={content.footer} />
            </div>
        </div>
    )
}
