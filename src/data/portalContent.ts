import type { Language, PortalContent } from '../types'

export const PORTAL_CONTENT: Record<Language, PortalContent> = {
    en: {
        topBar: {
            portalTitle: 'Bangladesh National Portal',
            portalUrl: 'https://bangladesh.gov.bd/',
            officeTypeLabel: 'Office Type',
            goButton: 'Go',
            searchPlaceholder: 'Search...',
            langToggleLabel: 'বাংলা',
            phoneLabel: 'Phone:',
            phoneDisplay: '01354620322',
            phoneHref: 'tel:+8801354620322',
        },
        hero: {
            title: 'Tangail Central Co-operative Bank Ltd.',
            subtitle: "Government of the People's Republic of Bangladesh",
            tagline: 'সমবায় অঙ্গনের শীর্ষ আর্থিক প্রতিষ্ঠান',
        },
        navMoreLabel: 'More',
        navLessLabel: 'Less',
        navInitialVisibleCount: 4,
        navItems: [
            {
                id: 'about-us',
                label: 'About Us',
                path: '/about-us',
                hasDropdown: true,
                children: [
                    {
                        id: 'about-overview',
                        label: 'About Us',
                        path: '/about-us/overview',
                    },
                    {
                        id: 'organogram',
                        label: 'Organogram',
                        path: '/about-us/organogram',
                    },
                    {
                        id: 'by-laws',
                        label: 'By-Laws',
                        path: '/about-us/by-laws',
                    },
                    {
                        id: 'citizen-charter',
                        label: 'Citizen Charter',
                        path: '/about-us/citizen-charter',
                    },
                ],
            },
            {
                id: 'managing-committee',
                label: 'Managing Committee',
                path: '/managing-committee',
                hasDropdown: true,
                children: [
                    {
                        id: 'committee-list',
                        label: 'Name List',
                        path: '/managing-committee/list',
                    },
                ],
            },
            {
                id: 'officers-list',
                label: 'Officers List',
                path: '/officers',
                hasDropdown: true,
                children: [
                    {
                        id: 'head-office',
                        label: 'Head Office',
                        path: '/officers/head-office',
                    },
                    {
                        id: 'field-level',
                        label: 'Field Level',
                        path: '/officers/field-level',
                    },
                    {
                        id: 'focal-points',
                        label: 'Focal Point List',
                        path: '/officers/focal-points',
                    },
                ],
            },
            {
                id: 'working-system',
                label: 'Working System',
                path: '/working-system',
                hasDropdown: true,
                children: [
                    {
                        id: 'divisional-area',
                        label: 'Divisional Area',
                        path: '/working-system/divisional',
                    },
                    {
                        id: 'district-wise',
                        label: 'District Wise',
                        path: '/working-system/district',
                    },
                ],
            },
            {
                id: 'share-holder',
                label: 'Share Holder (Member)',
                path: '/share-holders',
                hasDropdown: true,
                children: [
                    {
                        id: 'share-holder-district',
                        label: 'District Wise',
                        path: '/share-holders/district',
                    },
                ],
            },
            {
                id: 'annual-report',
                label: 'Annual Report',
                path: '/annual-report',
                hasDropdown: true,
                children: [
                    {
                        id: 'annual-report-all',
                        label: 'Annual Reports',
                        path: '/annual-report/all',
                    },
                ],
            },
            {
                id: 'contact-us',
                label: 'Contruct Us',
                path: '/contact-us',
                hasDropdown: true,
                children: [
                    {
                        id: 'contact-head-office',
                        label: 'Head Office',
                        path: '/contact-us/head-office',
                    },
                ],
            },
            {
                id: 'video-documentary',
                label: 'Vedio Documentory',
                path: '/video-documentary',
                hasDropdown: false,
            },
            {
                id: 'photo-gallery',
                label: 'Photo Gallery',
                path: '/photo-gallery',
                hasDropdown: false,
            },
        ],
        noticeBoard: {
            title: 'Notice Board',
            allNoticesLabel: 'All Notices',
            items: [
                {
                    id: 'n1',
                    title: 'Notice – Warning regarding fake websites/portals modeled after the Bangladesh Roa...',
                    date: '08-07-2026',
                    tag: 'Common',
                    href: '#notice-1',
                },
                {
                    id: 'n2',
                    title: 'Office Order (ACR)',
                    date: '30-12-2025',
                    tag: 'Common',
                    href: '#notice-2',
                },
                {
                    id: 'n3',
                    title: 'Office Order',
                    date: '27-02-2025',
                    tag: 'Common',
                    href: '#notice-3',
                },
            ],
        },
        newsTicker: {
            label: 'News',
            text: 'স্থানীয় সরকার , পল্লী উন্নয়ন ও সমবায় মন্ত্রণালয় কর্তৃক প্রেরিত বাংলাদেশ সমবায় ব্যাংক লিমিটেডকে বিশেষায়িত বাণিজ্যিক ব্যাংক হিসেবে রূপান্তরের লক্ষ্যে মন্ত্রণালয় পর্যায়ে চূড়ান্তকৃত খসড়া আইন এর উপর মতামত প্রদান সম্পর্কিত পত্র।',
            allLabel: 'All',
        },
        serviceCards: [
            {
                id: 'about',
                title: 'About Us',
                iconName: 'about',
                links: [
                    { label: 'About us', href: '/about-us/overview' },
                    { label: 'organogram', href: '#' },
                    { label: "Officer's List", href: '#' },
                    { label: 'contents/staff-profiles', href: '#' },
                ],
            },
            {
                id: 'policy',
                title: 'Notice/Order/Circular',
                iconName: 'policy',
                links: [
                    { label: 'Officer Order', href: '#' },
                    { label: 'Recruitment Noticer', href: '#' },
                    { label: 'Tender Notice', href: '#' },
                    { label: 'M.C. Notice', href: '#' },
                ],
            },
            {
                id: 'services',
                title: 'Services',
                iconName: 'services',
                links: [
                    { label: 'Agri Loan', href: '#' },
                    { label: 'Project/Personal Loan/Consumer loan', href: '#' },
                    { label: 'Gold Mortgage Loan', href: '#' },
                    { label: 'D.P.S/F.D.R/Savings/Current', href: '#' },
                ],
            },
            {
                id: 'forms',
                title: 'Law & Publication',
                iconName: 'forms',
                links: [
                    { label: 'Activities', href: '#' },
                    { label: 'Annual Report', href: '#' },
                    { label: 'Loan Principles', href: '#' },
                    { label: 'Audit Report', href: '#' },
                ],
            },
            {
                id: 'apa',
                title: 'Annual Performance Agreement',
                iconName: 'apa',
                links: [
                    { label: 'APA guidlines 2014-2015', href: '#' },
                    { label: 'Team of APA', href: '#' },
                    { label: 'Annual Performance Agreements', href: '#' },
                    { label: 'Personnel Data Sheet', href: '#' },
                ],
            },
            {
                id: 'rti',
                title: 'Right to Information',
                iconName: 'rti',
                links: [
                    { label: 'Law, Act & Policies', href: '#' },
                    { label: 'RTI Designated Officer', href: '#' },
                    { label: 'RTI Related Form', href: '#' },
                    { label: 'Access to RTI Guideline,-2015', href: '#' },
                ],
            },
            {
                id: 'innovation',
                title: 'Innovation',
                iconName: 'innovation',
                links: [
                    { label: 'Annual Innovation Planning', href: '#' },
                    { label: 'List of innovation officers', href: '#' },
                    { label: 'Meeting of Innovation team', href: '#' },
                    { label: "ই-ইনোভেশন রোডম্যাপ'২০২১", href: '#' },
                ],
            },
            {
                id: 'grs',
                title: 'Grievance Redress System',
                iconName: 'grs',
                links: [
                    { label: 'নীতিমালা /নির্দেশিকা', href: '#' },
                    { label: 'GRS focal point', href: '#' },
                    { label: 'Solved complaints', href: '#' },
                    { label: 'GRS Report', href: '#' },
                ],
            },
            {
                id: 'nis',
                title: 'National Integrity Strategy',
                iconName: 'nis',
                links: [
                    { label: 'National Integrity Strategy', href: '#' },
                    { label: 'NIS Focal Point', href: '#' },
                    { label: 'Work Plan & Report', href: '#' },
                    { label: 'Notice/Minutes & Presentation', href: '#' },
                ],
            },
            {
                id: 'citizenCharter',
                title: "Citizen's Charter",
                iconName: 'citizenCharter',
                links: [
                    { label: "Citizen's Charter", href: '#' },
                    { label: 'Focal Point & Alternate Focal Point', href: '#' },
                    {
                        label: 'Quarterly / Annual Monitoring / Evaluation Report',
                        href: '#',
                    },
                    {
                        label: 'Laws / Rules / Policies / Circulars / Guidelines / Notifications',
                        href: '#',
                    },
                ],
            },
            {
                id: 'budget',
                title: 'Budget',
                iconName: 'budget',
                links: [
                    { label: 'Revenue Budget', href: '#' },
                    { label: 'Budget of Project & Programs', href: '#' },
                    { label: 'Budget according to fiscal year', href: '#' },
                    { label: 'Focal Point', href: '#' },
                ],
            },
            {
                id: 'miscellaneous',
                title: 'Miscellaneous',
                iconName: 'miscellaneous',
                links: [
                    { label: 'List of committee', href: '#' },
                    { label: 'Powerpoint Slide of training course', href: '#' },
                    { label: 'Forms', href: '#' },
                    { label: 'Photo Gallery', href: '/photo-gallery' },
                ],
            },
        ],
        allServicesLabel: 'Show All Services',
        lessServicesLabel: 'Show Less',
        videoGallery: {
            sectionTitle: 'Video Gallery',
            videoTitle: 'Bangladesh crosses 55',
            description:
                "As part of the official celebration of Victory Day, the Ministry of Information and Broadcasting has produced fifteen television commercials under the title “Bangladesh Beyond 55.” These TVCs highlight various themes, including the Liberation War, July, women's empowerment, religious harmony, ethnic diversity, expatriate Bangladeshis, and national leaders.\nThe broadcast of these TVCs begins with the one featuring Freedom Fighter Azad.\nYou can also share what Bangladesh means to you. Visit www.shobarbangladesh.com to learn more.\nYou may also get an invitation to participate in an interactive session with the Prime Minister.",
            embedUrl: 'https://www.youtube.com/embed/KYPuyuj93h0',
        },
        locationMap: {
            title: 'Office Map',
            addressNote: 'Bangladesh Samabaya Bank Limited',
            fullMapLabel: 'View larger map',
            embedUrl:
                'https://maps.google.com/maps?q=24.249664,89.91527&z=17&output=embed',
            mapUrl: 'https://www.google.com/maps/place/24%C2%B014%2758.8%22N+89%C2%B054%2755.0%22E/@24.249664,89.91527,17z',
        },
        documentary: {
            title: 'Documentary of Tangail Central Co-operative Bank Ltd.',
            href: '#documentary',
            showAllLabel: 'Show All',
            showAllHref: '#all-documentaries',
        },
        officials: [
            {
                id: 'o1',
                roleHeader: 'Honorable Minister',
                name: 'Dr. Abdul Moyeen Khan, MP',
                designation: 'Honorable Minister',
                organization:
                    'Ministry of Local Govt., Rural Development & Cooperatives',
                photoKey: 'minister',
            },
            {
                id: 'o2',
                roleHeader: 'Honourable State Minister',
                name: 'Mr. Mir Shahe Alam',
                designation: 'Honourable State Minister',
                organization:
                    'Ministry of Local Govt., Rural Development & Cooperatives',
                photoKey: 'stateMinister',
            },
            {
                id: 'o3',
                roleHeader: 'Secretary',
                name: 'Dr. Rafiqul I Mohamed',
                designation: 'Secretary',
                organization: 'Rural Development & Cooperatives Division',
                photoKey: 'secretary',
            },
            {
                id: 'o4',
                roleHeader: 'Registrar & Director',
                name: 'Mr. Md. Salim Fakir, NDC',
                designation: 'Registrar & Director General',
                organization: 'Dept. of Co-operatives',
                photoKey: 'registrar',
            },
            {
                id: '05',
                roleHeader: 'Joint Registrar',
                name: 'Md. Abdul Wahed',
                designation: 'Joint Registrar',
                organization: 'Divisional Cooperative Office, Dhaka',
                photoKey: 'jointRegistrar',
            },
            {
                id: '06',
                roleHeader: 'District Cooperative Officer',
                name: 'Md. Iftekhar Hossain Khan',
                designation: 'District Cooperative Officer',
                organization: 'District Cooperative Office, Tangail',
                photoKey: 'coOperativeOfficer',
            },
            {
                id: 'o7',
                roleHeader: 'Chairman',
                name: 'Rahela Zakir',
                designation: 'Chairman',
                organization: 'Tangail Central Co-Operative Bank Ltd.',
                photoKey: 'chairman',
            },
            {
                id: 'o8',
                roleHeader: 'Vice Chairman',
                name: 'Toufika Rashid',
                designation: 'Vice Chairman',
                organization: 'Tangail Central Co-Operative Bank  Ltd.',
                photoKey: 'viceChairman',
            },
            {
                id: 'o9',
                roleHeader: 'Officer-in-Charge',
                name: 'Mr. Md. Shahidul Islam',
                designation: 'Officer-in-Charge',
                organization: 'Tangail Central Co-operative Bank Ltd.',
                photoKey: 'officerInCharge',
            },
        ],
        sidebar: {
            internalEServicesTitle: 'Internal e-Services',
            internalEServices: [
                { label: 'Case Management', href: '#' },
                {
                    label: 'Integrated Digital Service Delivery Platform',
                    href: '#',
                },
                { label: 'Web mail', href: '#' },
            ],
            allButtonLabel: 'All',
            importantLinksTitle: 'Important Links',
            importantLinks: [
                { label: 'Cooperative Societies Act 2001', href: '#' },
                { label: 'International Cooperative Alliance', href: '#' },
                { label: 'Ministry of Finance', href: '#' },
            ],
            serviceSimplificationTitle: 'Service Simplification',
            bangladeshEDirectory: 'Bangladesh E-Directory',
            nationalAnthemTitle: 'National Anthem',
            socialMediaTitle: 'Social Media',
            newWebsiteApplicationTitle:
                'Application for new website of government office',
            hotlineTitle: 'Emergency Hotline',
            emergencyContactTitle: 'Emergency contact',
            seeAllServicesLabel: 'See all services',
            lessLabel: 'Less',
            emergencyContacts: [
                {
                    label: 'Government information and services',
                    number: '333',
                },
                { label: 'Emergency services', number: '999' },
                { label: 'Fire Service Hotline', number: '102' },
                { label: 'BRTA Service Portal (BSP)', number: '16107' },
                { label: 'Supreme Court Helpline', number: '103' },
                {
                    label: 'Violence against women and children prevention',
                    number: '109',
                },
                { label: 'Anti-Corruption Commission', number: '106' },
                { label: 'Disaster warning', number: '102' },
                { label: 'Smart Land Services', number: '16122' },
                { label: 'Child help line', number: '1098' },
                {
                    label: 'Bangladesh Employees Welfare Board Hotline',
                    number: '16109',
                },
                { label: 'Drug Control Hotline', number: '01908888888' },
                {
                    label: 'Emergency Inland Waterway Hotline',
                    number: '16113',
                },
                { label: 'Passport hotline', number: '16445' },
                {
                    label: 'Bangladesh Freedom Fighters Welfare Trust',
                    number: '16171',
                },
                { label: 'Probashi Call Center', number: '16135' },
                { label: 'E-GP Emergency Hotline', number: '16575' },
                {
                    label: 'Bangladesh Telecommunication Services Hotline',
                    number: '100',
                },
                {
                    label: 'Electricity Department Service Hotline',
                    number: '16999',
                },
                { label: 'Legal Aid Helpline', number: '16699' },
                { label: 'Worker Helpline', number: '16357' },
                {
                    label: 'Universal Pension Scheme Hotline',
                    number: '16131',
                },
                {
                    label: 'Bangladesh Coast Guard Hotline',
                    number: '16111',
                },
            ],
            investmentEducationTitle: 'Investment Education Program',
            investmentEducationLinks: [
                { label: 'Website link', href: '#' },
                { label: 'Youtube Link', href: '#' },
            ],
        },
        aboutPage: {
            shareLabel: 'Click to share this content',
            feedbackButtonLabel: 'Give your feedback',
            lastUpdatedText: 'Last updated: Sunday, December 20, 2026',
            pageTitle: 'About Us',
            contentTypeBadge: 'Content: Page',
            introTitle: 'Introduction',
            introParagraphs: [
                'Tangail Central Co-operative Bank Ltd. is a cooperative-based financial institution that has long played a vital role in the cooperative movement and rural economic development of the Tangail region.',
                'The primary goal of the bank is to support the financial and institutional activities of its affiliated primary cooperative societies, supervise and coordinate their operations, and contribute effectively to the socio-economic development of society members.',
                'The institution is committed to building a self-reliant and prosperous society through strengthening member societies, advancing agriculture and the rural economy, expanding cooperative-based financial activities, and fostering mutual cooperation.',
            ],
            backgroundTitle: 'Background & History of Establishment',
            backgroundParagraphs: [
                'During the British colonial period in undivided Bengal, the cooperative movement emerged and developed with the aim of freeing farmers and rural communities from the exploitation of moneylenders, increasing agricultural production, strengthening the rural economy, and expanding cooperative-based financial activities.',
                'As part of this movement, a strong need was felt to meet the financial demands of farmers, cooperators, and local communities in the then Tangail region and to give cooperative activities an institutional framework. Against this backdrop, Tangail Central Co-operative Bank Ltd. was established on November 14, 1913, through the active efforts of local enterprising individuals and cooperative stakeholders.',
                'Since its inception, the institution has been operating under the same name. Following its establishment, it has played a pivotal role in organizing the cooperative movement in the Tangail region, supporting the financial activities of primary cooperative societies, and expanding cooperative-based economic initiatives.',
                'Over its long journey, the institution’s registration records have been amended and updated at various times, ensuring the continuity of its institutional operations.',
            ],
            timelineTitle: 'Registration Timeline',
            timelineHeaders: {
                date: 'Date',
                event: 'Event',
                registrationNo: 'Registration Number',
            },
            timelineRows: [
                {
                    date: 'November 14, 1913',
                    event: 'Establishment',
                    registrationNo: '404',
                },
                {
                    date: 'February 26, 1964',
                    event: 'Registration Amendment',
                    registrationNo: '10',
                },
                {
                    date: 'June 15, 1989',
                    event: 'Registration Amendment',
                    registrationNo: '02',
                },
            ],
            timelineNote:
                'Subsequently, the bank’s registration records were amended and updated to align with the expansion of cooperative activities, changes in administrative structure, and prevailing cooperative laws and regulations.',
            currentPositionTitle: 'Current Position',
            currentPositionParagraph:
                'Since its inception, Tangail Central Co-operative Bank Ltd. has been contributing to the expansion of cooperative-based financial activities, the development of agriculture and the rural economy, the strengthening of cooperative societies’ financial capacity, and the socio-economic progress of cooperators. Over time, the scope of the bank’s operations and institutional responsibilities has evolved in line with changing economic demands. Through its long journey, the institution has firmly established itself as an important part of the history and heritage of the cooperative movement in Tangail district.',
        },
        contactPage: {
            shareLabel: 'Click to share this content',
            feedbackButtonLabel: 'Give your feedback',
            lastUpdatedText: 'Last updated: Sunday, December 20, 2026',
            pageTitle: 'Contact Us',
            contentTypeBadge: 'Content: Page',
            tableCaption: 'Tangail Central Co-operative Bank Ltd.',
            tableHeaders: {
                officeName: 'Office Name',
                address: 'Address',
                phoneAndHours: 'Phone / Office Hours',
                email: 'Email',
            },
            row: {
                officeName: 'Tangail Central Co-operative Bank Ltd.',
                address:
                    'Head Office: Tangail Central Co-operative Bank Ltd., Tangail.',
                phoneAndHours:
                    'Phone: 01354620322\nOffice Hours: 09:00 AM – 05:00 PM (Sunday to Thursday)',
                email: 'tangailcbbank@gmail.com',
            },
            embedUrl:
                'https://maps.google.com/maps?q=24.249664,89.91527&z=17&output=embed',
            mapUrl: 'https://maps.app.goo.gl/4DTaGmfMQYeNLTzK7',
        },
        footer: {
            disclaimer:
                'All information published on this website is regularly updated by the respective government office. The office makes every effort to ensure that the information is accurate, correct, and reliable.',
            lastUpdatedPrefix: 'Site was last updated on:',
            plannedBy:
                'Planning and Implementation: Cabinet Division, a2i, BCC, DOICT, BASIS',
            technicalSupportLabel: 'Technical Support',
        },
        photoGalleryPage: {
            pageTitle: 'Photo Gallery',
            subtitle:
                'Moments from meetings, receptions, and activities of Tangail Central Co-operative Bank Ltd.',
            contentTypeBadge: 'Content: Gallery',
            totalPhotosLabel: 'Total Photos',
            previousLabel: 'Previous photo',
            nextLabel: 'Next photo',
            closeLabel: 'Close',
            clickNextHint: 'Click on the photo to view next',
        },
        managingCommitteePage: {
            pageTitle: 'Managing Committee',
            contentTypeBadge: 'Content: Page',
            committeeSubtitle:
                'Managing Committee Elected on November 10, 2025',
            tableHeaders: {
                sl: 'Sl.',
                name: 'Name',
                designation: 'Designation',
                photo: 'Photo',
            },
            photoPendingLabel: 'Pending',
            members: [
                {
                    sl: '1',
                    name: 'Rahela Zakir',
                    designation: 'Chairman',
                    photoKey: 'chairman',
                },
                {
                    sl: '2',
                    name: 'Toufika Rashid',
                    designation: 'Vice-Chairman',
                    photoKey: 'viceChairman',
                },
                {
                    sl: '3',
                    name: 'K. M. Touhidul Islam',
                    designation: 'Director',
                },
                { sl: '4', name: 'Matiur Rahman', designation: 'Director' },
                {
                    sl: '5',
                    name: 'Md. Ashraf Hossain Ansari',
                    designation: 'Director',
                },
                {
                    sl: '6',
                    name: 'Syed Moniruzzaman',
                    designation: 'Director',
                },
                {
                    sl: '7',
                    name: 'S. M. Farhadul Islam',
                    designation: 'Director',
                },
                {
                    sl: '8',
                    name: 'Mst. Nilufa Yasmin Khanam',
                    designation: 'Director',
                },
            ],
            officerInCharge: {
                sectionTitle: 'Officer-in-Charge',
                nameLabel: 'Name',
                name: 'Mr. Md. Shahidul Islam',
                designationLabel: 'Designation',
                designation: 'Inspector, District Cooperative Office, Tangail',
                appointingAuthorityLabel: 'Appointing Authority',
                appointingAuthority: 'Divisional Cooperative Office',
                tenureLabel: 'Tenure',
                tenure: 'From 15/01/2026 to Present',
                photoKey: 'officerInCharge',
            },
        },
    },

    bn: {
        topBar: {
            portalTitle: 'বাংলাদেশ জাতীয় তথ্য বাতায়ন',
            portalUrl: 'https://bangladesh.gov.bd/',
            officeTypeLabel: 'অফিসের ধরন',
            goButton: 'যান',
            searchPlaceholder: 'খুঁজুন...',
            langToggleLabel: 'English',
            phoneLabel: 'ফোন:',
            phoneDisplay: '০১৩৫৪৬২০৩২২',
            phoneHref: 'tel:+8801354620322',
        },
        hero: {
            title: 'টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিঃ',
            subtitle: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
        },
        navMoreLabel: 'আরও',
        navLessLabel: 'সংক্ষিপ্ত',
        navInitialVisibleCount: 5,
        navItems: [
            {
                id: 'about-us',
                label: 'আমাদের সম্পর্কে',
                path: '/about-us',
                hasDropdown: true,
                children: [
                    {
                        id: 'about-overview',
                        label: 'আমাদের সম্পর্কিত',
                        path: '/about-us/overview',
                    },
                    {
                        id: 'organogram',
                        label: 'সাংগঠনিক কাঠামো',
                        path: '/about-us/organogram',
                    },
                    {
                        id: 'by-laws',
                        label: 'উপ-আইন',
                        path: '/about-us/by-laws',
                    },
                    {
                        id: 'citizen-charter',
                        label: 'সিটিজেন চার্টার',
                        path: '/about-us/citizen-charter',
                    },
                ],
            },
            {
                id: 'managing-committee',
                label: 'ব্যবস্থাপনা কমিটি',
                path: '/managing-committee',
                hasDropdown: true,
                children: [
                    {
                        id: 'committee-list',
                        label: 'নামের তালিকা',
                        path: '/managing-committee/list',
                    },
                ],
            },
            {
                id: 'officers-list',
                label: 'কর্মকর্তাবৃন্দ',
                path: '/officers',
                hasDropdown: true,
                children: [
                    {
                        id: 'head-office',
                        label: 'প্রধান কার্যালয়',
                        path: '/officers/head-office',
                    },
                    {
                        id: 'field-level',
                        label: 'মাঠ পর্যায়ে',
                        path: '/officers/field-level',
                    },
                    {
                        id: 'focal-points',
                        label: 'ফোকাল পয়েন্টের তালিকা',
                        path: '/officers/focal-points',
                    },
                ],
            },
            {
                id: 'working-system',
                label: 'কর্মসূচী',
                path: '/working-system',
                hasDropdown: true,
                children: [
                    {
                        id: 'divisional-area',
                        label: 'বিভাগীয় এলাকা',
                        path: '/working-system/divisional',
                    },
                    {
                        id: 'district-wise',
                        label: 'জেলাভিত্তিক',
                        path: '/working-system/district',
                    },
                ],
            },
            {
                id: 'share-holder',
                label: 'শেয়ার হোল্ডার (সদস্য)',
                path: '/share-holders',
                hasDropdown: true,
                children: [
                    {
                        id: 'share-holder-district',
                        label: 'জেলা ভিত্তিক',
                        path: '/share-holders/district',
                    },
                ],
            },
            {
                id: 'annual-report',
                label: 'বার্ষিক প্রতিবেদন',
                path: '/annual-report',
                hasDropdown: true,
                children: [
                    {
                        id: 'annual-report-all',
                        label: 'সকল বার্ষিক প্রতিবেদন',
                        path: '/annual-report/all',
                    },
                ],
            },
            {
                id: 'contact-us',
                label: 'যোগাযোগ',
                path: '/contact-us',
                hasDropdown: true,
                children: [
                    {
                        id: 'contact-head-office',
                        label: 'প্রধান কার্যালয়',
                        path: '/contact-us/head-office',
                    },
                ],
            },
            {
                id: 'video-documentary',
                label: 'ভিডিও ডকুমেন্টরী',
                path: '/video-documentary',
                hasDropdown: false,
            },
            {
                id: 'photo-gallery',
                label: 'ফটোগ্যালারি',
                path: '/photo-gallery',
                hasDropdown: false,
            },
        ],
        noticeBoard: {
            title: 'নোটিশ বোর্ড',
            allNoticesLabel: 'সকল নোটিশ',
            items: [
                {
                    id: 'n1',
                    title: 'নোটিশ-বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (বিআরটিএ) সার্ভিস পোর্টাল (বিএসপি) এর আদলে প্রস্তুতকৃ...',
                    date: '০৮-০৭-২০২৬',
                    tag: 'সাধারণ',
                    href: '#notice-1',
                },
                {
                    id: 'n2',
                    title: 'অফিস আদেশ (বার্ষিক গোপনীয় প্রতিবেদন ফরম)',
                    date: '৩০-১২-২০২৫',
                    tag: 'সাধারণ',
                    href: '#notice-2',
                },
                {
                    id: 'n3',
                    title: 'অফিস আদেশ',
                    date: '২৭-০২-২০২৫',
                    tag: 'সাধারণ',
                    href: '#notice-3',
                },
            ],
        },
        newsTicker: {
            label: 'খবর',
            text: 'স্থানীয় সরকার , পল্লী উন্নয়ন ও সমবায় মন্ত্রণালয় কর্তৃক প্রেরিত বাংলাদেশ সমবায় ব্যাংক লিমিটেডকে বিশেষায়িত বাণিজ্যিক ব্যাংক হিসেবে রূপান্তরের লক্ষ্যে মন্ত্রণালয় পর্যায়ে চূড়ান্তকৃত খসড়া আইন এর উপর মতামত প্রদান সম্পর্কিত পত্র।',
            allLabel: 'সকল',
        },
        serviceCards: [
            {
                id: 'about',
                title: 'আমাদের বিষয়ে',
                iconName: 'about',
                links: [
                    { label: 'আমাদের সম্পর্কিত', href: '/about-us/overview' },
                    { label: 'সাংগঠনিক কাঠামো', href: '#' },
                    { label: 'কর্মকর্তাবৃন্দ', href: '#' },
                    { label: 'কর্মচারীবৃন্দ', href: '#' },
                ],
            },
            {
                id: 'policy',
                title: 'বিজ্ঞপ্তি/আদেশ/পরিপত্র',
                iconName: 'policy',
                links: [
                    { label: 'অফিস আদেশ/জি.ও/এন ও সি', href: '#' },
                    { label: 'টেন্ডার বিজ্ঞপ্তি', href: '#' },
                    { label: 'বিজ্ঞপ্তি', href: '#' },
                    { label: 'ব্যবস্থাপনা কমিটির নোটিশ', href: '#' },
                ],
            },
            {
                id: 'services',
                title: 'সেবাসমূহ',
                iconName: 'services',
                links: [
                    { label: 'কৃষি ঋণ', href: '#' },
                    { label: 'প্রকল্প/পার্সোনাল ঋণ/কনজুমার্স ঋণ', href: '#' },
                    { label: 'স্বর্ণ জামাণত ঋণ', href: '#' },
                    { label: 'ডিপিএস/এফডিআর/সঞ্চয়ী/চলতি হিসাব', href: '#' },
                ],
            },
            {
                id: 'forms',
                title: 'নীতিমালা ও প্রকাশনা',
                iconName: 'forms',
                links: [
                    { label: 'ব্যাংকের কার্যক্রম', href: '#' },
                    { label: 'বার্ষিক প্রতিবেদন', href: '#' },
                    { label: 'ঋণ নীতিমালা', href: '#' },
                    { label: 'অডিট প্রতিবেদন', href: '#' },
                ],
            },
            {
                id: 'apa',
                title: 'বার্ষিক কর্মসম্পাদন চুক্তি',
                iconName: 'apa',
                links: [
                    { label: 'এপিএ গাইডলাইন,২০১৪-২০১৫', href: '#' },
                    { label: 'এপিএ সংক্রান্ত টিম', href: '#' },
                    { label: 'বার্ষিক কর্মসম্পাদন চুক্তিসমূহ', href: '#' },
                    { label: 'পার্সোনেল ডাটা শীট', href: '#' },
                ],
            },
            {
                id: 'rti',
                title: 'তথ্য অধিকার',
                iconName: 'rti',
                links: [
                    { label: 'আইন,প্রবিধানমালা,নীতিমালা', href: '#' },
                    { label: 'তথ্য প্রদানকারী কর্মকর্তা', href: '#' },
                    { label: 'তথ্য প্রাপ্তি সংক্রান্ত ফর্ম', href: '#' },
                    { label: 'তথ্য অবমুক্তকরণ নির্দেশিকা,২০১৫', href: '#' },
                ],
            },
            {
                id: 'innovation',
                title: 'ইনোভেশন',
                iconName: 'innovation',
                links: [
                    { label: 'বার্ষিক উদ্ভাবন কর্মপরিকল্পনা', href: '#' },
                    { label: 'ইনোভেশন টিমের তালিকা', href: '#' },
                    { label: 'ইনোভেশন টিমের সভা', href: '#' },
                    { label: "ই-ইনোভেশন রোডম্যাপ'২০২১", href: '#' },
                ],
            },
            {
                id: 'grs',
                title: 'অভিযোগ প্রতিকার ব্যবস্থাপনা',
                iconName: 'grs',
                links: [
                    { label: 'নীতিমালা /নির্দেশিকা', href: '#' },
                    { label: 'জিআরএস ফোকাল পয়েন্ট', href: '#' },
                    { label: 'নিষ্পন্নকৃত অভিযোগসমূহ', href: '#' },
                    { label: 'জিআরএস প্রতিবেদন', href: '#' },
                ],
            },
            {
                id: 'nis',
                title: 'জাতীয় শুদ্ধাচার কৌশল',
                iconName: 'nis',
                links: [
                    { label: 'জাতীয় শুদ্ধাচার কৌশল', href: '#' },
                    { label: 'জাতীয় শুদ্ধাচার কৌশল ফোকাল পয়েন্ট', href: '#' },
                    { label: 'কর্মপরিকল্পনা ও প্রতিবেদন', href: '#' },
                    { label: 'নোটিশ/কার্যবিবরণী ও সভার উপস্থাপনা', href: '#' },
                ],
            },
            {
                id: 'citizenCharter',
                title: "সেবা প্রদান প্রতিশ্রুতি (সিটিজেন'স চার্টার)",
                iconName: 'citizenCharter',
                links: [
                    { label: 'সেবা প্রদান প্রতিশ্রুতি', href: '#' },
                    {
                        label: 'ফোকাল পয়েন্ট কর্মকর্তা ও বিকল্প ফোকাল পয়েন্ট কর্মকর্তা',
                        href: '#',
                    },
                    {
                        label: 'ত্রৈমাসিক/বার্ষিক পরিবীক্ষণ/মূল্যায়ন প্রতিবেদন',
                        href: '#',
                    },
                    { label: 'আইন/নির্দেশিকা/পরিপত্র/নীতিমালা', href: '#' },
                ],
            },
            {
                id: 'budget',
                title: 'বাজেট',
                iconName: 'budget',
                links: [
                    { label: 'রাজস্ব বাজেট', href: '#' },
                    { label: 'প্রকল্প ও কর্মসূচির বাজেট', href: '#' },
                    { label: 'অর্থবছর অনুসারে বাজেট', href: '#' },
                    { label: 'ফোকাল পয়েন্ট', href: '#' },
                ],
            },
            {
                id: 'miscellaneous',
                title: 'বিবিধ',
                iconName: 'miscellaneous',
                links: [
                    { label: 'বিবিধ কমিটিসমূহের তালিকা', href: '#' },
                    { label: 'প্রশিক্ষণ কোর্সের পাওয়ারপয়েন্ট', href: '#' },
                    { label: 'ফরম', href: '#' },
                    { label: 'ফটোগ্যালারী', href: '/photo-gallery' },
                ],
            },
        ],
        allServicesLabel: 'সকল সেবাসমূহ দেখুন',
        lessServicesLabel: 'সংক্ষিপ্ত',
        videoGallery: {
            sectionTitle: 'ভিডিও গ্যালারি',
            videoTitle: 'বাংলাদেশ ৫৫ পেরিয়ে',
            description:
                'সরকারিভাবে বিজয় দিবস উদযাপনের অংশ হিসাবে তথ্য ও সম্প্রচার মন্ত্রণালয়ের উদ্যোগে ‘বাংলাদেশ ৫৫ পেরিয়ে’ শিরোনামে পনেরোটি টিভিসি নির্মিত হয়েছে। টিভিসিগুলোতে মুক্তিযুদ্ধ, জুলাই, নারীশক্তি, ধর্মীয় সম্প্রীতি, বৈচিত্র্যময় জাতিগোষ্ঠী, প্রবাসী বাংলাদেশি, জাতীয় নেতৃবৃন্দসহ নানা বিষয় উঠে এসেছে।\nমুক্তিযোদ্ধা আজাদের উপর নির্মিত টিভিসি দিয়ে এই টিভিসিগুলোর প্রচার শুরু হলো।\nআপনারাও জানাতে পারেন আপনাদের কাছে বাংলাদেশ মানে কী? বিস্তারিত জানতে চলে যান www.shobarbangladesh.com ওয়েবসাইটে। এবং আমন্ত্রণ পেতে পারেন প্রধানমন্ত্রীর সাথে মতবিনিময়ে।',
            embedUrl: 'https://www.youtube.com/embed/KYPuyuj93h0',
        },
        locationMap: {
            title: 'অফিস ম্যাপ',
            addressNote: 'বাংলাদেশ সমবায় ব্যাংক লিমিটেড',
            fullMapLabel: 'বড় ম্যাপ দেখুন',
            embedUrl:
                'https://maps.google.com/maps?q=24.249664,89.91527&z=17&output=embed',
            mapUrl: 'https://www.google.com/maps/place/24%C2%B014%2758.8%22N+89%C2%B054%2755.0%22E/@24.249664,89.91527,17z',
        },
        documentary: {
            title: 'টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিমিটেড-এর প্রামাণ্যচিত্র',
            href: '#documentary',
            showAllLabel: 'সব দেখুন',
            showAllHref: '#all-documentaries',
        },
        officials: [
            {
                id: 'o1',
                roleHeader: 'মাননীয় মন্ত্রী',
                name: 'জনাব ড. আবদুল মঈন খান, এমপি',
                designation: 'মাননীয় মন্ত্রী',
                organization:
                    'স্থানীয় সরকার, পল্লী উন্নয়ন ও সমবায় মন্ত্রণালয়',
                photoKey: 'minister',
            },
            {
                id: 'o2',
                roleHeader: 'মাননীয় প্রতিমন্ত্রী',
                name: 'জনাব মীর শাহে আলম',
                designation: 'মাননীয় প্রতিমন্ত্রী',
                organization: 'স্থানীয় সরকার, পল্লী উন্নয়ন ও সমবায় মন্ত্রণালয়',
                photoKey: 'stateMinister',
            },
            {
                id: 'o3',
                roleHeader: 'সচিব',
                name: 'ড. রফিকুল ই মোহামেদ',
                designation: 'সচিব',
                organization: 'পল্লী উন্নয়ন ও সমবায় বিভাগ',
                photoKey: 'secretary',
            },
            {
                id: 'o4',
                roleHeader: 'নিবন্ধক ও মহাপরিচালক',
                name: 'জনাব মোঃ সেলিম ফকির, এনডিসি',
                designation: 'নিবন্ধক ও মহাপরিচালক',
                organization: 'সমবায় অধিদপ্তর',
                photoKey: 'registrar',
            },
            {
                id: 'o5',
                roleHeader: 'যুগ্ম নিবন্ধক',
                name: 'মোঃ আবদুল ওয়াহেদ',
                designation: 'যুগ্ম নিবন্ধক',
                organization: 'বিভাগীয় সমবায় কার্যালয়, ঢাকা',
                photoKey: 'jointRegistrar',
            },
            {
                id: '06',
                roleHeader: 'জেলা সমবায় অফিসার',
                name: 'মোঃ ইফতেখার হোসাইন খান',
                designation: 'জেলা সমবায় অফিসার',
                organization: 'জেলা সমবায় অফিস, টাঙ্গাইল',
                photoKey: 'coOperativeOfficer',
            },
            {
                id: 'o7',
                roleHeader: 'সভাপতি',
                name: 'রাহেলা জাকির',
                designation: 'সভাপতি',
                organization: 'টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিঃ',
                photoKey: 'chairman',
            },
            {
                id: 'o8',
                roleHeader: 'সহ-সভাপতি',
                name: 'তৌফিকা রশিদ',
                designation: 'সহ-সভাপতি',
                organization: 'টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিঃ',
                photoKey: 'viceChairman',
            },
            {
                id: 'o9',
                roleHeader: 'ভারপ্রাপ্ত কর্মকর্তা',
                name: 'জনাব মোঃ শহীদুল ইসলাম',
                designation: 'ভারপ্রাপ্ত কর্মকর্তা',
                organization: 'টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিঃ',
                photoKey: 'officerInCharge',
            },
        ],
        sidebar: {
            internalEServicesTitle: 'অভ্যন্তরীণ ই-সেবাসমূহ',
            internalEServices: [
                { label: 'মামলা ব্যবস্থাপনা', href: '#' },
                {
                    label: 'ইন্টিগ্রেটেড ডিজিটাল সার্ভিস ডেলিভারি প্লাটফর্ম',
                    href: '#',
                },
                { label: 'ওয়েব মেইল', href: '#' },
            ],
            allButtonLabel: 'সকল',
            importantLinksTitle: 'গুরুত্বপূর্ণ লিংক',
            importantLinks: [
                { label: 'সমবায় সমিতি আইন ২০০১', href: '#' },
                { label: 'আই.সি.এ', href: '#' },
                { label: 'অর্থ মন্ত্রনালয়', href: '#' },
            ],
            serviceSimplificationTitle: 'সেবা সহজীকরণ',
            bangladeshEDirectory: 'বাংলাদেশ ই-ডিরেক্টরি',
            nationalAnthemTitle: 'জাতীয় সংগীত',
            socialMediaTitle: 'সামাজিক যোগাযোগ',
            newWebsiteApplicationTitle: 'সরকারি অফিসের নতুন ওয়েবসাইটের আবেদন',
            hotlineTitle: 'জরুরি হটলাইন',
            emergencyContactTitle: 'জরুরি যোগাযোগ',
            seeAllServicesLabel: 'সকল সেবা দেখুন',
            lessLabel: 'সংক্ষিপ্ত',
            emergencyContacts: [
                { label: 'সরকারি তথ্য ও সেবা', number: '৩৩৩' },
                { label: 'জরুরি সেবা', number: '৯৯৯' },
                { label: 'ফায়ার সার্ভিস হটলাইন', number: '১০২' },
                {
                    label: 'বিআরটিএ সার্ভিস পোর্টাল (বিএসপি)',
                    number: '১৬১০৭',
                },
                { label: 'সুপ্রীম কোর্ট হেল্পলাইন', number: '১০৩' },
                { label: 'নারী ও শিশু নির্যাতন প্রতিরোধ', number: '১০৯' },
                { label: 'দুদক', number: '১০৬' },
                { label: 'দুর্যোগের আগাম বার্তা', number: '১০২' },
                { label: 'স্মার্ট ভূমি সেবা', number: '১৬১২২' },
                { label: 'শিশু সহায়তা লাইন', number: '১০৯৮' },
                {
                    label: 'বাংলাদেশ কর্মচারী কল্যাণ বোর্ড হটলাইন',
                    number: '১৬১০৯',
                },
                {
                    label: 'মাদকদ্রব্য নিয়ন্ত্রণ হটলাইন',
                    number: '০১৯০৮৮৮৮৮৮৮',
                },
                {
                    label: 'জরুরী অভ্যন্তরীণ নৌ-পরিবহন হটলাইন',
                    number: '১৬১১৩',
                },
                { label: 'পাসপোর্ট বাতায়ন হটলাইন', number: '১৬৪৪৫' },
                {
                    label: 'বাংলাদেশ মুক্তিযোদ্ধা কল্যাণ ট্রাস্ট',
                    number: '১৬১৭১',
                },
                { label: 'প্রবাসী কল সেন্টার', number: '১৬১৩৫' },
                { label: 'ই-জিপি ইমার্জেন্সি হটলাইন', number: '১৬৫৭৫' },
                {
                    label: 'বাংলাদেশ টেলিযোগাযোগ সেবা সংক্রান্ত হটলাইন',
                    number: '১০০',
                },
                {
                    label: 'বিদ্যুৎ বিভাগ সেবা সংক্রান্ত হটলাইন',
                    number: '১৬৯৯৯',
                },
                { label: 'লিগ্যাল এইড হেল্পলাইন', number: '১৬৬৯৯' },
                { label: 'শ্রমিক হেল্পলাইন', number: '১৬৩৫৭' },
                {
                    label: 'সর্বজনীন পেনশন স্কিম হটলাইন',
                    number: '১৬১৩১',
                },
                {
                    label: 'বাংলাদেশ কোস্ট গার্ড হটলাইন',
                    number: '১৬১১১',
                },
            ],
            investmentEducationTitle: 'বিনিয়োগ শিক্ষা কার্যক্রম',
            investmentEducationLinks: [
                { label: 'ওয়েবসাইট লিংক', href: '#' },
                { label: 'ইউটিউব লিংক', href: '#' },
            ],
        },
        aboutPage: {
            shareLabel: 'এই কনটেন্টটি শেয়ার করতে ক্লিক করুন',
            feedbackButtonLabel: 'আপনার মতামত প্রদান করুন',
            lastUpdatedText:
                'কনটেন্টটি শেষ হাল-নাগাদ করা হয়েছে: রবিবার, ২০ ডিসেম্বর, ২০২৬',
            pageTitle: 'আমাদের সম্পর্কিত',
            contentTypeBadge: 'কনটেন্ট: পাতা',
            introTitle: 'পরিচিতি',
            introParagraphs: [
                'টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিঃ একটি সমবায়ভিত্তিক আর্থিক প্রতিষ্ঠান, যা দীর্ঘদিন ধরে টাঙ্গাইল অঞ্চলের সমবায় আন্দোলন ও গ্রামীণ অর্থনৈতিক উন্নয়নে গুরুত্বপূর্ণ ভূমিকা পালন করে আসছে।',
                'ব্যাংকটির মূল লক্ষ্য হলো সদস্যভুক্ত প্রাথমিক সমবায় সমিতিগুলোর আর্থিক ও প্রাতিষ্ঠানিক কার্যক্রমে সহায়তা প্রদান, তাদের কার্যক্রমের তদারকি ও সমন্বয় সাধন এবং সমিতির সদস্যদের আর্থ-সামাজিক উন্নয়নে কার্যকর ভূমিকা রাখা।',
                'সদস্য সমিতিগুলোর সক্ষমতা বৃদ্ধি, কৃষি ও গ্রামীণ অর্থনীতির বিকাশ, সমবায়ভিত্তিক আর্থিক কার্যক্রম সম্প্রসারণ এবং পারস্পরিক সহযোগিতার মাধ্যমে একটি স্বনির্ভর ও সমৃদ্ধ সমাজ গঠনে প্রতিষ্ঠানটি প্রতিশ্রুতিবদ্ধ।',
            ],
            backgroundTitle: 'প্রতিষ্ঠার প্রেক্ষাপট ও ইতিহাস',
            backgroundParagraphs: [
                'ব্রিটিশ শাসনামলে অবিভক্ত বাংলার কৃষক ও গ্রামীণ জনগোষ্ঠীকে মহাজনী ঋণের শোষণ থেকে মুক্ত করা, কৃষি উৎপাদন বৃদ্ধি, গ্রামীণ অর্থনীতিকে সুসংহত করা এবং সমবায়ভিত্তিক আর্থিক কার্যক্রম সম্প্রসারণের লক্ষ্যে সমবায় আন্দোলনের সূচনা ও বিকাশ ঘটে।',
                'এই আন্দোলনের ধারাবাহিকতায় তৎকালীন টাঙ্গাইল অঞ্চলের কৃষক, সমবায়ী ও স্থানীয় জনগোষ্ঠীর আর্থিক চাহিদা পূরণ এবং সমবায় কার্যক্রমকে প্রাতিষ্ঠানিক রূপ দেওয়ার প্রয়োজনীয়তা অনুভূত হয়। এরই পরিপ্রেক্ষিতে স্থানীয় উদ্যোগী ব্যক্তিবর্গ ও সমবায় সংশ্লিষ্টদের সক্রিয় প্রচেষ্টায় ১৪ নভেম্বর ১৯১৩ খ্রিষ্টাব্দে টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিঃ প্রতিষ্ঠিত হয়।',
                'প্রতিষ্ঠালগ্ন থেকেই প্রতিষ্ঠানটি একই নামে পরিচালিত হয়ে আসছে। প্রতিষ্ঠার পর থেকে টাঙ্গাইল অঞ্চলের সমবায় আন্দোলনকে সুসংগঠিত করা, প্রাথমিক সমবায় সমিতিগুলোর আর্থিক কার্যক্রমে সহায়তা প্রদান এবং সমবায়ভিত্তিক অর্থনৈতিক কর্মকাণ্ডের প্রসারে প্রতিষ্ঠানটি গুরুত্বপূর্ণ ভূমিকা পালন করে আসছে।',
                'দীর্ঘ পথপরিক্রমায় বিভিন্ন সময়ে প্রতিষ্ঠানের নিবন্ধন সংক্রান্ত সংশোধন ও হালনাগাদ কার্যক্রম সম্পন্ন হয়েছে। এর মাধ্যমে প্রতিষ্ঠানটির প্রাতিষ্ঠানিক কার্যক্রমের ধারাবাহিকতা বজায় রয়েছে।',
            ],
            timelineTitle: 'নিবন্ধনের সময়রেখা',
            timelineHeaders: {
                date: 'তারিখ',
                event: 'ঘটনা',
                registrationNo: 'নিবন্ধন নম্বর',
            },
            timelineRows: [
                {
                    date: '১৪ নভেম্বর ১৯১৩',
                    event: 'প্রতিষ্ঠা',
                    registrationNo: '৪০৪',
                },
                {
                    date: '২৬ ফেব্রুয়ারি ১৯৬৪',
                    event: 'নিবন্ধন সংশোধন',
                    registrationNo: '১০',
                },
                {
                    date: '১৫ জুন ১৯৮৯',
                    event: 'নিবন্ধন সংশোধন',
                    registrationNo: '০২',
                },
            ],
            timelineNote:
                'পরবর্তীকালে সমবায় কার্যক্রমের সম্প্রসারণ, প্রশাসনিক কাঠামোর পরিবর্তন এবং প্রচলিত সমবায় আইন ও বিধিমালার সঙ্গে সামঞ্জস্য বিধানের লক্ষ্যে ব্যাংকটির নিবন্ধনসংক্রান্ত কার্যক্রম সংশোধন ও হালনাগাদ করা হয়।',
            currentPositionTitle: 'বর্তমান অবস্থান',
            currentPositionParagraph:
                'প্রতিষ্ঠালগ্ন থেকে অদ্যাবধি টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিঃ সমবায়ভিত্তিক আর্থিক কর্মকাণ্ডের প্রসার, কৃষি ও গ্রামীণ অর্থনীতির উন্নয়ন, সমবায় সমিতিসমূহের আর্থিক সক্ষমতা বৃদ্ধি এবং সমবায়ীদের আর্থসামাজিক উন্নয়নে ভূমিকা রেখে আসছে। সময়ের পরিবর্তন ও অর্থনৈতিক চাহিদার সঙ্গে সামঞ্জস্য রেখে ব্যাংকটির কার্যক্রমের পরিধি ও প্রাতিষ্ঠানিক দায়িত্বের ক্ষেত্রেও পরিবর্তন এসেছে। দীর্ঘ পথপরিক্রমায় প্রতিষ্ঠানটি টাঙ্গাইল জেলার সমবায় আন্দোলনের ইতিহাস ও ঐতিহ্যের একটি গুরুত্বপূর্ণ অংশ হিসেবে নিজস্ব অবস্থান সুদৃঢ় করেছে।',
        },
        contactPage: {
            shareLabel: 'এই কনটেন্টটি শেয়ার করতে ক্লিক করুন',
            feedbackButtonLabel: 'আপনার মতামত প্রদান করুন',
            lastUpdatedText:
                'কনটেন্টটি শেষ হাল-নাগাদ করা হয়েছে: রবিবার, ২০ ডিসেম্বর, ২০২৬',
            pageTitle: 'যোগাযোগ',
            contentTypeBadge: 'কনটেন্ট: পাতা',
            tableCaption: 'টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিঃ',
            tableHeaders: {
                officeName: 'অফিসের নাম',
                address: 'ঠিকানা',
                phoneAndHours: 'ফোন নম্বর / অফিস সময়',
                email: 'ইমেইল',
            },
            row: {
                officeName: 'টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিঃ',
                address:
                    'প্রধান কার্যালয়: টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিঃ, টাঙ্গাইল।',
                phoneAndHours:
                    'ফোন: ০১৩৫৪৬২০৩২২\nঅফিস সময়: সকাল ৯:০০ টা – বিকাল ৫:০০ টা (রবিবার – বৃহস্পতিবার)',
                email: 'tangailcbbank@gmail.com',
            },
            embedUrl:
                'https://maps.google.com/maps?q=24.249664,89.91527&z=17&output=embed',
            mapUrl: 'https://maps.app.goo.gl/4DTaGmfMQYeNLTzK7',
        },
        footer: {
            disclaimer:
                'এই ওয়েবসাইটে প্রকাশিত সকল তথ্য সংশ্লিষ্ট দপ্তর কর্তৃক নিয়মিত হালনাগাদ করা হয়। তথ্যের যথার্থতা, নির্ভুলতা ও নির্ভরযোগ্যতা নিশ্চিত করতে সংশ্লিষ্ট দপ্তর সর্বদা সচেষ্ট।',
            lastUpdatedPrefix: 'সাইটটি শেষ হাল-নাগাদ করা হয়েছে:',
            plannedBy:
                'পরিকল্পনা এবং বাস্তবায়ন: মন্ত্রিপরিষদ বিভাগ, এটুআই, বিসিসি, ডিওআইসিটি ও বেসিস।',
            technicalSupportLabel: 'কারিগরি সহায়তা',
        },
        photoGalleryPage: {
            pageTitle: 'ফটোগ্যালারি',
            subtitle:
                'টাঙ্গাইল কেন্দ্রীয় সমবায় ব্যাংক লিঃ-এর বিভিন্ন সভা, সংবর্ধনা ও কার্যক্রমের স্থিরচিত্র।',
            contentTypeBadge: 'কনটেন্ট: গ্যালারি',
            totalPhotosLabel: 'মোট ছবি',
            previousLabel: 'পূর্ববর্তী ছবি',
            nextLabel: 'পরবর্তী ছবি',
            closeLabel: 'বন্ধ করুন',
            clickNextHint: 'পরবর্তী ছবি দেখতে ছবির উপর ক্লিক করুন',
        },
        managingCommitteePage: {
            pageTitle: 'ব্যবস্থাপনা কমিটি',
            contentTypeBadge: 'কনটেন্ট: পাতা',
            committeeSubtitle:
                '১০ নভেম্বর ২০২৫ খ্রিষ্টাব্দ তারিখে নির্বাচিত ব্যবস্থাপনা কমিটি',
            tableHeaders: {
                sl: 'ক্র.',
                name: 'নাম',
                designation: 'পদবী',
                photo: 'ছবি',
            },
            photoPendingLabel: 'সংগ্রহ বাকি',
            members: [
                {
                    sl: '১',
                    name: 'রাহেলা জাকির',
                    designation: 'সভাপতি',
                    photoKey: 'chairman',
                },
                {
                    sl: '২',
                    name: 'তৌফিকা রশিদ',
                    designation: 'সহ-সভাপতি',
                    photoKey: 'viceChairman',
                },
                {
                    sl: '৩',
                    name: 'কে এম তৌহিদুল ইসলাম',
                    designation: 'পরিচালক',
                },
                { sl: '৪', name: 'মতিউর রহমান', designation: 'পরিচালক' },
                {
                    sl: '৫',
                    name: 'মোঃ আশরাফ হোসেন আনসারী',
                    designation: 'পরিচালক',
                },
                {
                    sl: '৬',
                    name: 'সৈয়দ মনিরুজ্জামান',
                    designation: 'পরিচালক',
                },
                {
                    sl: '৭',
                    name: 'এস এম ফরহাদুল ইসলাম',
                    designation: 'পরিচালক',
                },
                {
                    sl: '৮',
                    name: 'মোসাঃ নিলুফা ইয়াসমিন খানম',
                    designation: 'পরিচালক',
                },
            ],
            officerInCharge: {
                sectionTitle: 'ভারপ্রাপ্ত কর্মকর্তা',
                nameLabel: 'নাম',
                name: 'জনাব মোঃ শহীদুল ইসলাম',
                designationLabel: 'পদবী',
                designation: 'পরিদর্শক, জেলা সমবায় কার্যালয়, টাঙ্গাইল',
                appointingAuthorityLabel: 'নিয়োগকারী কর্তৃপক্ষ',
                appointingAuthority: 'সমবায় বিভাগীয় কার্যালয়',
                tenureLabel: 'দায়িত্বের মেয়াদ',
                tenure: '১৫/০১/২০২৬ খ্রিষ্টাব্দ থেকে চলমান',
                photoKey: 'officerInCharge',
            },
        },
    },
}
