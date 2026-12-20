import { useOutletContext } from 'react-router'
import { DocumentarySection } from '../components/home/DocumentarySection'
import { LocationMap } from '../components/home/LocationMap'
import { NoticeBoard } from '../components/home/NoticeBoard'
import { ServiceCardsGrid } from '../components/home/ServiceCardsGrid'
import { VideoGallery } from '../components/home/VideoGallery'
import type { PortalOutletContext } from '../types'

export function HomePage() {
    const { content } = useOutletContext<PortalOutletContext>()

    return (
        <>
            <NoticeBoard
                noticeBoard={content.noticeBoard}
                newsTicker={content.newsTicker}
            />
            <ServiceCardsGrid
                cards={content.serviceCards}
                allServicesLabel={content.allServicesLabel}
                lessServicesLabel={content.lessServicesLabel}
            />
            <VideoGallery videoGallery={content.videoGallery} />
            <LocationMap data={content.locationMap} />
            <DocumentarySection data={content.documentary} />
        </>
    )
}
