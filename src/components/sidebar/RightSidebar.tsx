import type { RightSidebarProps } from '../../types'
import { OfficialCard } from './OfficialCard'
import { SidebarWidgets } from './SidebarWidgets'

export function RightSidebar({ officials, sidebar }: RightSidebarProps) {
    return (
        <aside className='space-y-4'>
            {officials.map((official) => (
                <OfficialCard key={official.id} official={official} />
            ))}
            <SidebarWidgets sidebar={sidebar} />
        </aside>
    )
}
