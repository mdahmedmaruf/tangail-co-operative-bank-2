import type { Language } from '../types'

export function formatLastUpdated(isoDate: string, language: Language): string {
    const date = new Date(isoDate)
    const locale = language === 'bn' ? 'bn-BD' : 'en-US'

    const datePart = new Intl.DateTimeFormat(locale, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'Asia/Dhaka',
    }).format(date)

    const timePart = new Intl.DateTimeFormat(locale, {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Asia/Dhaka',
    }).format(date)

    return language === 'bn'
        ? `${datePart} এ ${timePart}`
        : `${datePart} at ${timePart}`
}
