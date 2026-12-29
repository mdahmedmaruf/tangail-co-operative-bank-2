import { createBrowserRouter } from 'react-router'
import { RootLayout } from '../layouts/RootLayout'
import { AboutPage } from '../pages/AboutPage'
import { ContactPage } from '../pages/ContactPage'
import { HomePage } from '../pages/HomePage'
import { ManagingCommitteePage } from '../pages/ManagingCommitteePage'
import { OfficersHeadOfficePage } from '../pages/OfficersHeadOfficePage'
import { OrganogramPage } from '../pages/OrganogramPage'
import { PhotoGalleryPage } from '../pages/PhotoGalleryPage'
import { PortalSectionPage } from '../pages/PortalSectionPage'

export const router = createBrowserRouter([
    {
        path: '/',
        Component: RootLayout,
        children: [
            { index: true, Component: HomePage },

            // About Us
            {
                path: 'about-us/overview',
                Component: AboutPage,
                handle: { hideSidebar: true },
            },
            { path: 'about-us/organogram', Component: OrganogramPage },
            { path: 'about-us/by-laws', Component: PortalSectionPage },
            { path: 'about-us/citizen-charter', Component: PortalSectionPage },

            // Managing Committee (Full-width, no sidebar)
            {
                path: 'managing-committee/list',
                Component: ManagingCommitteePage,
                handle: { hideSidebar: true },
            },

            // Officers List
            { path: 'officers/head-office', Component: OfficersHeadOfficePage },
            { path: 'officers/field-level', Component: PortalSectionPage },
            { path: 'officers/focal-points', Component: PortalSectionPage },

            // Working System
            { path: 'working-system/divisional', Component: PortalSectionPage },
            { path: 'working-system/district', Component: PortalSectionPage },

            // Share Holders
            { path: 'share-holders/district', Component: PortalSectionPage },

            // Annual Report
            { path: 'annual-report/all', Component: PortalSectionPage },

            // Contact Us
            {
                path: 'contact-us/head-office',
                Component: ContactPage,
                handle: { hideSidebar: true },
            },

            // Video Documentary
            { path: 'video-documentary', Component: PortalSectionPage },

            // Photo Gallery (Full-width, no sidebar)
            {
                path: 'photo-gallery',
                Component: PhotoGalleryPage,
                handle: { hideSidebar: true },
            },
        ],
    },
])
