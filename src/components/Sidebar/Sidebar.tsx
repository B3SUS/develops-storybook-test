import type React from "react"
import { useState, useCallback, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Home, User, Settings, Bell, Search, Menu, X, LogOut, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SidebarItem {
    id: string
    label: string
    icon?: React.ComponentType<{ className?: string }>
    href?: string
    onClick?: () => void
    badge?: string | number
    children?: SidebarItem[]
    disabled?: boolean
}

export interface SidebarProps {
    items: SidebarItem[]
    isOpen?: boolean
    onToggle?: (isOpen: boolean) => void
    variant?: "default" | "minimal" | "floating"
    position?: "left" | "right"
    width?: number
    className?: string
    header?: React.ReactNode
    footer?: React.ReactNode
    showToggle?: boolean
    responsive?: boolean
    mobileBreakpoint?: number
    overlay?: boolean
    closeOnOverlayClick?: boolean
}

const sidebarVariants = {
    open: {
        width: "var(--sidebar-width)",
        opacity: 1,
        transition: {
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1] as const,
        },
    },
    closed: {
        width: 0,
        opacity: 0,
        transition: {
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1] as const,
        },
    },
}

const itemVariants = {
    open: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.2,
            delay: 0.1,
        },
    },
    closed: {
        opacity: 0,
        x: -20,
        transition: {
            duration: 0.2,
        },
    },
}

export const Sidebar: React.FC<SidebarProps> = ({
                                                    items,
                                                    isOpen = true,
                                                    onToggle,
                                                    variant = "default",
                                                    position = "left",
                                                    width = 280,
                                                    className,
                                                    header,
                                                    footer,
                                                    showToggle = true,
                                                    responsive = true,
                                                    mobileBreakpoint = 768,
                                                    overlay = true,
                                                    closeOnOverlayClick = true,
                                                }) => {
    const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())
    const [activeItem, setActiveItem] = useState<string>("")
    const [isMobile, setIsMobile] = useState(false)

    // Handle responsive behavior
    useEffect(() => {
        if (!responsive) return

        const checkMobile = () => {
            const mobile = window.innerWidth < mobileBreakpoint
            setIsMobile(mobile)

            // Auto-close sidebar on mobile when screen becomes small
            if (mobile && isOpen) {
                onToggle?.(false)
            }
        }

        checkMobile()
        window.addEventListener("resize", checkMobile)
        return () => window.removeEventListener("resize", checkMobile)
    }, [responsive, mobileBreakpoint, isOpen, onToggle])

    // Handle overlay click
    const handleOverlayClick = useCallback(() => {
        if (closeOnOverlayClick && isMobile && isOpen) {
            onToggle?.(false)
        }
    }, [closeOnOverlayClick, isMobile, isOpen, onToggle])

    // Handle clicking outside sidebar to collapse
    const handleOutsideClick = useCallback(
        (event: MouseEvent) => {
            if (!isOpen) return

            const sidebar = document.querySelector("[data-sidebar]")
            const overlay = document.querySelector("[data-sidebar-overlay]")

            // Check if click is outside sidebar and not on overlay
            if (sidebar && !sidebar.contains(event.target as Node) && (!overlay || !overlay.contains(event.target as Node))) {
                onToggle?.(false)
            }
        },
        [isOpen, onToggle],
    )

    // Add click outside listener
    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleOutsideClick)
            return () => document.removeEventListener("mousedown", handleOutsideClick)
        }
    }, [isOpen, handleOutsideClick])

    const toggleExpanded = useCallback((itemId: string) => {
        setExpandedItems((prev) => {
            const newSet = new Set(prev)
            if (newSet.has(itemId)) {
                newSet.delete(itemId)
            } else {
                newSet.add(itemId)
            }
            return newSet
        })
    }, [])

    const handleItemClick = useCallback(
        (item: SidebarItem) => {
            if (item.disabled) return

            setActiveItem(item.id)

            if (item.children && item.children.length > 0) {
                toggleExpanded(item.id)
            }

            if (item.onClick) {
                item.onClick()
            }
        },
        [toggleExpanded],
    )

    const sidebarClasses = cn(
        "flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700",
        "transition-all duration-300 ease-in-out",
        {
            "shadow-lg": variant === "floating",
            "bg-gray-50 dark:bg-gray-800": variant === "minimal",
            "border-l border-r-0": position === "right",
            "fixed inset-y-0 z-50": isMobile && isOpen,
            "left-0": isMobile && isOpen && position === "left",
            "right-0": isMobile && isOpen && position === "right",
        },
        className,
    )

    const renderItem = (item: SidebarItem, level = 0) => {
        const isExpanded = expandedItems.has(item.id)
        const isActive = activeItem === item.id
        const hasChildren = item.children && item.children.length > 0
        const Icon = item.icon

        return (
            <div key={item.id} className="relative group">
                <motion.button
                    className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 text-left rounded-lg",
                        "transition-all duration-200 ease-in-out",
                        "hover:bg-gray-100 dark:hover:bg-gray-800",
                        "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
                        "dark:focus:ring-offset-gray-900",
                        {
                            "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300": isActive,
                            "text-gray-700 dark:text-gray-300": !isActive,
                            "opacity-50 cursor-not-allowed": item.disabled,
                            "ml-4": level > 0,
                        },
                    )}
                    onClick={() => handleItemClick(item)}
                    disabled={item.disabled}
                    variants={itemVariants}
                    animate={isOpen ? "open" : "closed"}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    {Icon && <Icon className="w-5 h-5 flex-shrink-0" />}

                    {isOpen && (
                        <>
                            <span className="flex-1 truncate font-medium">{item.label}</span>

                            {item.badge && (
                                <span
                                    className={cn(
                                        "px-2 py-0.5 text-xs font-medium rounded-full",
                                        "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
                                    )}
                                >
                  {item.badge}
                </span>
                            )}

                            {hasChildren && (
                                <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                                    <ChevronDown className="w-4 h-4" />
                                </motion.div>
                            )}
                        </>
                    )}
                </motion.button>

                {/* Accordion Children */}
                <AnimatePresence>
                    {hasChildren && isExpanded && isOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                        >
                            <div className="mt-1 ml-4 space-y-1 border-l border-gray-200 dark:border-gray-700 pl-4">
                                {item.children!.map((child) => renderItem(child, level + 1))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        )
    }

    return (
        <>
            {showToggle && !isOpen && (
                <button
                    onClick={() => onToggle?.(true)}
                    className={cn(
                        "fixed top-4 z-50 p-2 rounded-lg shadow bg-gray-800 text-white hover:bg-gray-700 transition-colors duration-200",
                        position === "left" ? "left-4" : "right-4",
                    )}
                >
                    <Menu className="w-5 h-5" />
                </button>
            )}

            {/* Mobile Overlay */}
            {isMobile && isOpen && overlay && (
                <motion.div
                    data-sidebar-overlay
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 bg-black/50 z-40"
                    onClick={handleOverlayClick}
                />
            )}

            <motion.aside
                data-sidebar
                className={sidebarClasses}
                style={
                    {
                        "--sidebar-width": `${width}px`,
                    } as React.CSSProperties
                }
                variants={sidebarVariants}
                animate={isOpen ? "open" : "closed"}
                initial={false}
            >
                {/* Header */}
                {header && <div className="flex-shrink-0 p-4 border-b border-gray-200 dark:border-gray-700">{header}</div>}

                {showToggle && isOpen && (
                    <button
                        onClick={() => onToggle?.(false)}
                        className="w-full flex items-center justify-center p-2 hover:bg-gray-100 dark:hover:bg-gray-800 border-b border-gray-200 dark:border-gray-700 transition-colors duration-200"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}

                {/* Navigation Items */}
                <nav className="flex-1 overflow-y-auto p-4 space-y-1">{items.map((item) => renderItem(item))}</nav>

                {/* Footer */}
                {footer && <div className="flex-shrink-0 p-4 border-t border-gray-200 dark:border-gray-700">{footer}</div>}
            </motion.aside>
        </>
    )
}

// Default sidebar items for demo
export const defaultSidebarItems: SidebarItem[] = [
    {
        id: "dashboard",
        label: "Dashboard",
        icon: Home,
        href: "/dashboard",
    },
    {
        id: "users",
        label: "User Management",
        icon: User,
        badge: "12",
        children: [
            {
                id: "users-list",
                label: "All Users",
                href: "/users",
            },
            {
                id: "users-roles",
                label: "Roles & Permissions",
                href: "/users/roles",
            },
            {
                id: "users-groups",
                label: "User Groups",
                href: "/users/groups",
            },
            {
                id: "users-activity",
                label: "Activity Log",
                href: "/users/activity",
            },
        ],
    },
    {
        id: "notifications",
        label: "Notifications",
        icon: Bell,
        badge: "3",
        href: "/notifications",
    },
    {
        id: "search",
        label: "Search",
        icon: Search,
        href: "/search",
    },
    {
        id: "settings",
        label: "Settings",
        icon: Settings,
        children: [
            {
                id: "settings-general",
                label: "General",
                href: "/settings/general",
            },
            {
                id: "settings-security",
                label: "Security",
                href: "/settings/security",
            },
            {
                id: "settings-billing",
                label: "Billing",
                href: "/settings/billing",
            },
            {
                id: "settings-integrations",
                label: "Integrations",
                href: "/settings/integrations",
            },
        ],
    },
]

// Sidebar Header Component
export const SidebarHeader: React.FC<{
    title: string
    subtitle?: string
    avatar?: string
    className?: string
}> = ({ title, subtitle, avatar, className }) => {
    return (
        <div className={cn("flex items-center gap-3", className)}>
            {avatar && <img src={avatar || "/placeholder.svg"} alt={title} className="w-8 h-8 rounded-full object-cover" />}
            <div className="flex-1 min-w-0">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white truncate">{title}</h2>
                {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{subtitle}</p>}
            </div>
        </div>
    )
}

// Sidebar Footer Component
export const SidebarFooter: React.FC<{
    user?: {
        name: string
        email: string
        avatar?: string
    }
    onLogout?: () => void
    className?: string
}> = ({ user, onLogout, className }) => {
    return (
        <div className={cn("flex items-center gap-3", className)}>
            {user && (
                <>
                    {user.avatar && (
                        <img
                            src={user.avatar || "/placeholder.svg"}
                            alt={user.name}
                            className="w-8 h-8 rounded-full object-cover"
                        />
                    )}
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user.email}</p>
                    </div>
                </>
            )}
            {onLogout && (
                <button
                    onClick={onLogout}
                    className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                    title="Logout"
                >
                    <LogOut className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                </button>
            )}
        </div>
    )
}
