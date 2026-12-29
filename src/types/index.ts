export type Language = 'en' | 'bn'

export interface NavSubItem {
    id: string
    label: string
    path: string
}

export interface NavItem {
    id: string
    label: string
    path: string
    hasDropdown?: boolean
    children?: NavSubItem[]
}

export interface NoticeItem {
    id: string
    title: string
    date: string
    tag?: string
    href: string
}

export interface ServiceCardItem {
    id: string
    title: string
    iconName:
        | 'about'
        | 'policy'
        | 'services'
        | 'forms'
        | 'apa'
        | 'rti'
        | 'innovation'
        | 'grs'
        | 'nis'
        | 'citizenCharter'
        | 'budget'
        | 'miscellaneous'
    links: {
        label: string
        href: string
    }[]
}

export interface OfficialProfile {
    id: string
    roleHeader: string
    name: string
    designation: string
    organization: string
    subOrganization?: string
    photoKey:
        | 'advisor'
        | 'minister'
        | 'stateMinister'
        | 'secretary'
        | 'registrar'
        | 'jointRegistrar'
        | 'coOperativeOfficer'
        | 'chairman'
        | 'viceChairman'
        | 'officerInCharge'
}

export interface SidebarLink {
    label: string
    href: string
}

export interface VideoGalleryData {
    sectionTitle: string
    videoTitle: string
    description: string
    embedUrl: string
}

export interface EmergencyContactItem {
    label: string
    number: string
}

export interface PortalContent {
    topBar: {
        officeTypeLabel: string
        goButton: string
        searchPlaceholder: string
        langToggleLabel: string
        phoneLabel: string
        phoneDisplay: string
        phoneHref: string
        portalTitle: string
        portalUrl: string
    }
    hero: {
        title: string
        subtitle: string
        tagline?: string
    }
    navItems: NavItem[]
    navMoreLabel: string
    navLessLabel: string
    navInitialVisibleCount: number
    noticeBoard: {
        title: string
        allNoticesLabel: string
        items: NoticeItem[]
    }
    newsTicker: {
        label: string
        text: string
        allLabel: string
    }
    serviceCards: ServiceCardItem[]
    allServicesLabel: string
    lessServicesLabel: string
    videoGallery: VideoGalleryData
    locationMap: {
        title: string
        addressNote: string
        fullMapLabel: string
        embedUrl: string
        mapUrl: string
    }
    documentary: DocumentaryData
    officials: OfficialProfile[]
    sidebar: {
        internalEServicesTitle: string
        internalEServices: SidebarLink[]
        allButtonLabel: string
        importantLinksTitle: string
        importantLinks: SidebarLink[]
        serviceSimplificationTitle: string
        bangladeshEDirectory: string
        nationalAnthemTitle: string
        socialMediaTitle: string
        newWebsiteApplicationTitle: string
        hotlineTitle: string
        emergencyContactTitle: string
        emergencyContacts: EmergencyContactItem[]
        seeAllServicesLabel: string
        lessLabel: string
        investmentEducationTitle: string
        investmentEducationLinks: SidebarLink[]
    }
    aboutPage: AboutPageData
    contactPage: ContactPageData
    footer: {
        disclaimer: string
        lastUpdatedPrefix: string
        plannedBy: string
        technicalSupportLabel: string
    }
    photoGalleryPage: PhotoGalleryPageData
    managingCommitteePage: ManagingCommitteePageData
    organogramPage: OrganogramPageData
    officersHeadOfficePage: OfficersHeadOfficePageData
}

export interface PortalAssets {
    heroSlides: string[]
    govLogo: string
    footerTopBg: string
    technicalSupportLogo: string
    nationalAnthemAudio: string
    locationMap: string
    videoThumbnail: string
    myGovBanner: string
    ekSebaBanner: string
    innovationBanner: string
    hotlineBanner: string
    serviceIcons: Record<ServiceCardItem['iconName'], string>
    officials: Record<OfficialProfile['photoKey'], string>
}

export interface TopUtilityBarProps {
    language: Language
    content: PortalContent['topBar']
    onToggleLanguage: () => void
}

export interface HeroBannerProps {
    language: Language
    content: PortalContent['hero']
}

export interface NavbarProps {
    navItems: NavItem[]
    moreLabel: string
    lessLabel: string
    initialVisibleCount: number
}

export interface PortalOutletContext {
    language: Language
    content: PortalContent
}

export interface NoticeBoardProps {
    noticeBoard: PortalContent['noticeBoard']
    newsTicker: PortalContent['newsTicker']
}

export interface ServiceCardsGridProps {
    cards: ServiceCardItem[]
    allServicesLabel: string
    lessServicesLabel: string
}

export interface VideoGalleryProps {
    videoGallery: VideoGalleryData
}

export interface LocationMapProps {
    data: PortalContent['locationMap']
}

export interface OfficialCardProps {
    official: OfficialProfile
}

export interface SidebarWidgetsProps {
    sidebar: PortalContent['sidebar']
}

export interface RightSidebarProps {
    officials: OfficialProfile[]
    sidebar: PortalContent['sidebar']
}

export interface FooterProps {
    language: Language
    footer: PortalContent['footer']
}

export interface EmergencyContactsWidgetProps {
    title: string
    contacts: EmergencyContactItem[]
    seeAllLabel: string
    lessLabel: string
}

export interface DocumentaryData {
    title: string
    href: string
    showAllLabel: string
    showAllHref: string
}

export interface DocumentarySectionProps {
    data: DocumentaryData
}

export interface RegistrationTimelineRow {
    date: string
    event: string
    registrationNo: string
}

export interface AboutPageData {
    shareLabel: string
    feedbackButtonLabel: string
    lastUpdatedText: string
    pageTitle: string
    contentTypeBadge: string
    introTitle: string
    introParagraphs: string[]
    backgroundTitle: string
    backgroundParagraphs: string[]
    timelineTitle: string
    timelineHeaders: {
        date: string
        event: string
        registrationNo: string
    }
    timelineRows: RegistrationTimelineRow[]
    timelineNote: string
    currentPositionTitle: string
    currentPositionParagraph: string
}

export interface RouteHandle {
    hideSidebar?: boolean
}

export interface ContactTableRow {
    officeName: string
    address: string
    phoneAndHours: string
    email: string
}

export interface ContactPageData {
    shareLabel: string
    feedbackButtonLabel: string
    lastUpdatedText: string
    pageTitle: string
    contentTypeBadge: string
    tableCaption: string
    tableHeaders: {
        officeName: string
        address: string
        phoneAndHours: string
        email: string
    }
    row: ContactTableRow
    embedUrl: string
    mapUrl: string
}

export interface GalleryPhoto {
    id: string
    src: string
    caption: {
        bn: string
        en: string
    }
}

export interface PhotoGalleryPageData {
    pageTitle: string
    subtitle: string
    contentTypeBadge: string
    totalPhotosLabel: string
    previousLabel: string
    nextLabel: string
    closeLabel: string
    clickNextHint: string
}

export interface PhotoLightboxModalProps {
    photos: GalleryPhoto[]
    currentIndex: number
    language: Language
    labels: Pick<
        PhotoGalleryPageData,
        'previousLabel' | 'nextLabel' | 'closeLabel' | 'clickNextHint'
    >
    onClose: () => void
    onPrev: () => void
    onNext: () => void
}

export interface CommitteeMemberRow {
    sl: string
    name: string
    designation: string
    photoKey?: OfficialProfile['photoKey']
}

export interface OfficerInChargeInfo {
    sectionTitle: string
    nameLabel: string
    name: string
    designationLabel: string
    designation: string
    appointingAuthorityLabel: string
    appointingAuthority: string
    tenureLabel: string
    tenure: string
    photoKey?: OfficialProfile['photoKey']
}

export interface ManagingCommitteePageData {
    pageTitle: string
    contentTypeBadge: string
    committeeSubtitle: string
    tableHeaders: {
        sl: string
        name: string
        designation: string
        photo: string
    }
    photoPendingLabel: string
    members: CommitteeMemberRow[]
    officerInCharge: OfficerInChargeInfo
}

export interface OrganogramPageData {
    pageTitle: string
    contentTypeBadge: string
    subtitle: string
    imageSrc: string
    imageAlt: string
    zoomHint: string
    downloadLabel: string
    closeLabel: string
}

export interface OfficerStaffRow {
    sl: string
    name: string
    designation: string
    isVacant?: boolean
    isGroupHeader?: boolean
    isSubItem?: boolean
}

export interface OfficersHeadOfficePageData {
    pageTitle: string
    contentTypeBadge: string
    subtitle: string
    tableHeaders: {
        sl: string
        name: string
        designation: string
    }
    vacantBadgeLabel: string
    rows: OfficerStaffRow[]
}
