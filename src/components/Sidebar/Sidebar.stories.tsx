import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Sidebar, SidebarHeader, SidebarFooter, defaultSidebarItems, type SidebarItem } from './Sidebar'
import { Menu } from 'lucide-react'

const meta: Meta<typeof Sidebar> = {
    title: 'Components/Sidebar',
    component: Sidebar,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component: 'A flexible and customizable sidebar navigation component with collapsible functionality, nested items, and smooth animations.',
            },
        },
    },
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['default', 'minimal', 'floating'],
            description: 'Visual variant of the sidebar',
        },
        position: {
            control: { type: 'select' },
            options: ['left', 'right'],
            description: 'Position of the sidebar',
        },
        width: {
            control: { type: 'number', min: 200, max: 400, step: 20 },
            description: 'Width of the sidebar when expanded',
        },
        showToggle: {
            control: { type: 'boolean' },
            description: 'Show toggle button to open/close sidebar',
        },
    },
    tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Sidebar>

const FloatingButton = ({
                            isOpen,
                            onOpen,
                            position
                        }: {
    isOpen: boolean
    onOpen: () => void
    position: 'left' | 'right'
}) =>
    !isOpen ? (
        <button
            onClick={onOpen}
            className={`fixed top-4 ${
                position === 'left' ? 'left-4' : 'right-4'
            } z-50 bg-gray-800 text-white px-3 py-1 rounded shadow`}
        >
            Open
        </button>
    ) : null

// Demo Layout Component
const DemoLayout: React.FC<{
    children: React.ReactNode
    sidebar: React.ReactNode
    position?: 'left' | 'right'
}> = ({ children, sidebar, position = 'left' }) => {
    return (
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
            {position === 'left' ? (
                <>
                    {sidebar}
                    <main className="flex-1 overflow-auto p-6">
                        {children}
                    </main>
                </>
            ) : (
                <>
                    <main className="flex-1 overflow-auto p-6">
                        {children}
                    </main>
                    {sidebar}
                </>
            )}
        </div>
    )
}

// Basic Story
export const Default: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(true)

        return (
            <DemoLayout
                sidebar={
                    <Sidebar
                        {...args}
                        items={defaultSidebarItems}
                        isOpen={isOpen}
                        onToggle={setIsOpen}
                    />
                }
            >
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Default Sidebar</h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                A standard sidebar with navigation items, collapsible functionality, and smooth animations.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <p className="text-gray-600 dark:text-gray-400">
                                This is the main content area. The sidebar can be toggled using the controls. Click outside the sidebar to close it.
                            </p>
                            <div className="flex gap-2">
                                <button onClick={() => setIsOpen(!isOpen)}>
                                    {isOpen ? 'Close' : 'Open'} Sidebar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </DemoLayout>
        )
    },
    args: {
        variant: 'default',
        position: 'left',
        width: 280,
        showToggle: true,
    },
}

// With Header and Footer
export const WithHeaderAndFooter: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(true)

        const header = (
            <SidebarHeader
                title="My App"
                subtitle="Dashboard"
                avatar="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
            />
        )

        const footer = (
            <SidebarFooter
                user={{
                    name: 'John Doe',
                    email: 'john@example.com',
                    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
                }}
                onLogout={() => console.log('Logout clicked')}
            />
        )

        return (
            <DemoLayout
                sidebar={
                    <Sidebar
                        {...args}
                        items={defaultSidebarItems}
                        isOpen={isOpen}
                        onToggle={setIsOpen}
                        header={header}
                        footer={footer}
                    />
                }
            >
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Sidebar with Header & Footer</h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                Sidebar includes a header with app branding and a footer with user information.
                            </p>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                            This sidebar includes a header section with app branding and a footer with user profile information.
                        </p>
                    </div>
                </div>
            </DemoLayout>
        )
    },
    args: {
        variant: 'default',
        position: 'left',
        width: 280,
        showToggle: true,
    },
}

// Minimal Variant
export const Minimal: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(true)

        return (
            <DemoLayout
                sidebar={
                    <Sidebar
                        {...args}
                        items={defaultSidebarItems}
                        isOpen={isOpen}
                        onToggle={setIsOpen}
                    />
                }
            >
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Minimal Sidebar</h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                A minimal variant with subtle styling and reduced visual weight.
                            </p>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                            The minimal variant uses a lighter background and more subtle borders for a cleaner look.
                        </p>
                    </div>
                </div>
            </DemoLayout>
        )
    },
    args: {
        variant: 'minimal',
        position: 'left',
        width: 280,
        showToggle: true,
    },
}

// Floating Variant
export const Floating: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(true)

        return (
            <DemoLayout
                sidebar={
                    <Sidebar
                        {...args}
                        items={defaultSidebarItems}
                        isOpen={isOpen}
                        onToggle={setIsOpen}
                    />
                }
            >
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Floating Sidebar</h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                A floating variant with shadow and elevated appearance.
                            </p>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                            The floating variant adds a shadow to create an elevated, floating appearance.
                        </p>
                    </div>
                </div>
            </DemoLayout>
        )
    },
    args: {
        variant: 'floating',
        position: 'left',
        width: 280,
        showToggle: true,
    },
}

// Right Position
export const RightPosition: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(true)

        return (
            <DemoLayout
                position="right"
                sidebar={
                    <Sidebar
                        {...args}
                        items={defaultSidebarItems}
                        isOpen={isOpen}
                        onToggle={setIsOpen}
                    />
                }
            >
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Right Position Sidebar</h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                Sidebar positioned on the right side of the screen.
                            </p>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                            This sidebar is positioned on the right side of the screen instead of the left.
                        </p>
                    </div>
                </div>
            </DemoLayout>
        )
    },
    args: {
        variant: 'default',
        position: 'right',
        width: 280,
        showToggle: true,
    },
}

// Accordion Demo
export const AccordionDemo: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(true)

        const accordionItems: SidebarItem[] = [
            {
                id: 'dashboard',
                label: 'Dashboard',
                icon: defaultSidebarItems[0]?.icon,
                href: '/dashboard'
            },
            {
                id: 'products',
                label: 'Products',
                icon: defaultSidebarItems[1]?.icon,
                badge: '8',
                children: [
                    {
                        id: 'products-list',
                        label: 'All Products',
                        href: '/products'
                    },
                    {
                        id: 'products-categories',
                        label: 'Categories',
                        href: '/products/categories'
                    },
                    {
                        id: 'products-inventory',
                        label: 'Inventory',
                        href: '/products/inventory'
                    }
                ]
            },
            {
                id: 'orders',
                label: 'Orders',
                icon: defaultSidebarItems[2]?.icon,
                badge: '15',
                children: [
                    {
                        id: 'orders-pending',
                        label: 'Pending Orders',
                        href: '/orders/pending'
                    },
                    {
                        id: 'orders-completed',
                        label: 'Completed Orders',
                        href: '/orders/completed'
                    },
                    {
                        id: 'orders-returns',
                        label: 'Returns',
                        href: '/orders/returns'
                    }
                ]
            },
            {
                id: 'reports',
                label: 'Reports',
                icon: defaultSidebarItems[3]?.icon,
                children: [
                    {
                        id: 'reports-sales',
                        label: 'Sales Reports',
                        href: '/reports/sales'
                    },
                    {
                        id: 'reports-analytics',
                        label: 'Analytics',
                        href: '/reports/analytics'
                    }
                ]
            }
        ]

        return (
            <DemoLayout
                sidebar={
                    <Sidebar
                        {...args}
                        items={accordionItems}
                        isOpen={isOpen}
                        onToggle={setIsOpen}
                    />
                }
            >
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Accordion Navigation</h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                Sidebar with expandable/collapsible nested menus. Click on items with children to expand them.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <p className="text-gray-600 dark:text-gray-400">
                                This sidebar demonstrates accordion-style navigation where parent items can be expanded to show their children.
                                Click on "Products", "Orders", or "Reports" to see the accordion behavior.
                            </p>
                            <div className="flex gap-2">
                                <button onClick={() => setIsOpen(!isOpen)}>
                                    {isOpen ? 'Close' : 'Open'} Sidebar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </DemoLayout>
        )
    },
    args: {
        variant: 'default',
        position: 'left',
        width: 280,
        showToggle: true,
    },
}

// Collapsed State
export const Collapsed: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false)

        return (
            <DemoLayout
                sidebar={
                    <Sidebar
                        {...args}
                        items={defaultSidebarItems}
                        isOpen={isOpen}
                        onToggle={setIsOpen}
                    />
                }
            >
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Collapsed Sidebar</h2>
                            <p className="text-gray-600 dark:text-gray-400">
                                Sidebar in closed state. Click the toggle button to open it.
                            </p>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                            This sidebar starts in a closed state. Click the toggle button to open it, or click outside to close it.
                        </p>
                    </div>
                </div>
            </DemoLayout>
        )
    },
    args: {
        variant: 'default',
        position: 'left',
        width: 280,
        showToggle: true,
    },
}

// Mobile Demo
export const MobileDemo: Story = {
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false)

        const header = (
            <SidebarHeader
                title="Mobile App"
                subtitle="Responsive Sidebar"
            />
        )

        const footer = (
            <SidebarFooter
                user={{
                    name: 'Mobile User',
                    email: 'mobile@example.com'
                }}
                onLogout={() => console.log('Logout clicked')}
            />
        )

        return (
            <div className="h-screen bg-gray-50 dark:bg-gray-900">
                {/* Mobile Header */}
                <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
                    <div className="flex items-center justify-between">
                        <h1 className="text-lg font-semibold">Mobile Demo</h1>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <Menu className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Main Content */}
                <div className="p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <div className="space-y-4">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Mobile Sidebar Demo</h2>
                                <p className="text-gray-600 dark:text-gray-400">
                                    This demonstrates the mobile behavior of the sidebar. On mobile, the sidebar appears as an overlay and closes when you click the background.
                                </p>
                            </div>
                            <div className="space-y-4">
                                <p className="text-gray-600 dark:text-gray-400">
                                    Click the menu button in the header to open the sidebar. On mobile devices, the sidebar will appear as an overlay and can be closed by clicking the background.
                                </p>
                                <div className="flex gap-2">
                                    <button onClick={() => setIsOpen(!isOpen)}>
                                        {isOpen ? 'Close' : 'Open'} Sidebar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <Sidebar
                    {...args}
                    items={defaultSidebarItems}
                    isOpen={isOpen}
                    onToggle={setIsOpen}
                    header={header}
                    footer={footer}
                    responsive={true}
                    overlay={true}
                    closeOnOverlayClick={true}
                />
            </div>
        )
    },
    args: {
        variant: 'default',
        position: 'left',
        width: 280,
        showToggle: false,
    },
    parameters: {
        viewport: {
            defaultViewport: 'mobile1',
        },
    },
}

// Interactive Demo
export const InteractiveDemo: Story = {
    render: () => {
        const [isOpen, setIsOpen] = useState(true)
        const [variant, setVariant] = useState<'default' | 'minimal' | 'floating'>('default')
        const [position, setPosition] = useState<'left' | 'right'>('left')

        const header = (
            <SidebarHeader
                title="Interactive Demo"
                subtitle="Try different options"
            />
        )

        const footer = (
            <SidebarFooter
                user={{
                    name: 'Demo User',
                    email: 'demo@example.com'
                }}
                onLogout={() => console.log('Logout clicked')}
            />
        )

        return (
            <DemoLayout
                position={position}
                sidebar={
                    <Sidebar
                        items={defaultSidebarItems}
                        isOpen={isOpen}
                        onToggle={setIsOpen}
                        variant={variant}
                        position={position}
                        header={header}
                        footer={footer}
                    />
                }
            >
                <div className="space-y-6">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <div className="space-y-4">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Interactive Sidebar Demo</h2>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Use the controls below to customize the sidebar appearance and behavior.
                                </p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Variant</label>
                                    <div className="flex gap-2">
                                        {(['default', 'minimal', 'floating'] as const).map((v) => (
                                            <button
                                                key={v}
                                                onClick={() => setVariant(v)}
                                            >
                                                {v.charAt(0).toUpperCase() + v.slice(1)}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Position</label>
                                    <div className="flex gap-2">
                                        {(['left', 'right'] as const).map((p) => (
                                            <button
                                                key={p}
                                                onClick={() => setPosition(p)}
                                            >
                                                {p.charAt(0).toUpperCase() + p.slice(1)}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">State</label>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setIsOpen(!isOpen)}
                                        >
                                            {isOpen ? 'Open' : 'Closed'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Current Settings</h2>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div className="text-gray-700 dark:text-gray-300">
                                    <span className="font-medium">Variant:</span> {variant}
                                </div>
                                <div className="text-gray-700 dark:text-gray-300">
                                    <span className="font-medium">Position:</span> {position}
                                </div>
                                <div className="text-gray-700 dark:text-gray-300">
                                    <span className="font-medium">Open:</span> {isOpen ? 'Yes' : 'No'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </DemoLayout>
        )
    },
}
