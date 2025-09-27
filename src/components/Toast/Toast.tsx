import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ToastVariant = 'success' | 'error' | 'warning' | 'info' | 'default'
export type ToastPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'
export type ToastAnimation = 'slide' | 'bounce' | 'fade' | 'flip'

export interface ToastProps {
    id?: string
    title?: string
    description?: string
    variant?: ToastVariant
    duration?: number
    dismissible?: boolean
    position?: ToastPosition
    animation?: ToastAnimation
    onDismiss?: (id: string) => void
    className?: string
    style?: React.CSSProperties
}

const toastVariants = {
    success: {
        icon: CheckCircle,
        className: 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-200',
        iconClassName: 'text-green-600 dark:text-green-400',
    },
    error: {
        icon: AlertCircle,
        className: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-200',
        iconClassName: 'text-red-600 dark:text-red-400',
    },
    warning: {
        icon: AlertTriangle,
        className: 'bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-200',
        iconClassName: 'text-yellow-600 dark:text-yellow-400',
    },
    info: {
        icon: Info,
        className: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-200',
        iconClassName: 'text-blue-600 dark:text-blue-400',
    },
    default: {
        icon: Info,
        className: 'bg-gray-50 border-gray-200 text-gray-800 dark:bg-gray-900/20 dark:border-gray-800 dark:text-gray-200',
        iconClassName: 'text-gray-600 dark:text-gray-400',
    },
}

const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'top-center': 'top-4 left-1/2',
    'bottom-center': 'bottom-4 left-1/2',
}

const slideInVariants = {
    'top-right': {
        initial: { x: 300, opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: 300, opacity: 0 },
    },
    'top-left': {
        initial: { x: -300, opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: -300, opacity: 0 },
    },
    'bottom-right': {
        initial: { x: 300, opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: 300, opacity: 0 },
    },
    'bottom-left': {
        initial: { x: -300, opacity: 0 },
        animate: { x: 0, opacity: 1 },
        exit: { x: -300, opacity: 0 },
    },
    'top-center': {
        initial: { y: -100, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: -100, opacity: 0 },
    },
    'bottom-center': {
        initial: { y: 100, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: 100, opacity: 0 },
    },
}

const bounceVariants = {
    initial: { scale: 0.3, opacity: 0 },
    animate: {
        scale: 1,
        opacity: 1,
        transition: {
            type: "spring",
            stiffness: 500,
            damping: 30
        }
    },
    exit: {
        scale: 0.3,
        opacity: 0,
        transition: {
            duration: 0.2
        }
    },
}

const fadeVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
}

const flipVariants = {
    initial: { rotateX: -90, opacity: 0 },
    animate: {
        rotateX: 0,
        opacity: 1,
        transition: {
            duration: 0.6,
            ease: "easeOut"
        }
    },
    exit: {
        rotateX: 90,
        opacity: 0,
        transition: {
            duration: 0.3
        }
    },
}

export const Toast = ({
                          id = Math.random().toString(36).substr(2, 9),
                          title,
                          description,
                          variant = 'default',
                          duration = 5000,
                          dismissible = true,
                          position = 'top-right',
                          animation = 'slide',
                          onDismiss,
                          className,
                          style,
                      }: ToastProps) => {
    const [isVisible, setIsVisible] = useState(true)
    const [progress, setProgress] = useState(100)

    const variantConfig = toastVariants[variant]
    const Icon = variantConfig.icon

    const handleDismiss = useCallback(() => {
        setIsVisible(false)
        setTimeout(() => {
            onDismiss?.(id)
        }, 300) // Wait for exit animation
    }, [id, onDismiss])

    // Auto-dismiss functionality
    useEffect(() => {
        if (duration > 0) {
            const interval = setInterval(() => {
                setProgress((prev) => {
                    const newProgress = prev - (100 / (duration / 100))
                    if (newProgress <= 0) {
                        handleDismiss()
                        return 0
                    }
                    return newProgress
                })
            }, 100)

            return () => clearInterval(interval)
        }
    }, [duration, handleDismiss])

    const getAnimationVariants = () => {
        switch (animation) {
            case 'bounce':
                return bounceVariants
            case 'fade':
                return fadeVariants
            case 'flip':
                return flipVariants
            case 'slide':
            default:
                return slideInVariants[position]
        }
    }

    const baseToastClasses = cn(
        'fixed z-50 max-w-sm w-full shadow-lg rounded-lg border p-4',
        'transition-all duration-200 ease-in-out',
        // Apply position classes as fallback if no custom positioning is provided
        positionClasses[position],
        variantConfig.className,
        className
    )

    const iconClasses = cn(
        'w-5 h-5 mt-0.5 flex-shrink-0',
        variantConfig.iconClassName
    )

    const titleClasses = cn(
        'font-semibold text-sm mb-1'
    )

    const descriptionClasses = cn(
        'text-sm opacity-90'
    )

    const closeButtonClasses = cn(
        'flex-shrink-0 p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10',
        'transition-colors duration-200 ease-in-out'
    )

    const progressBarClasses = cn(
        'absolute bottom-0 left-0 right-0 h-1 bg-black/10 dark:bg-white/10',
        'rounded-b-lg overflow-hidden'
    )

    const progressFillClasses = cn(
        'h-full bg-current opacity-30'
    )

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className={baseToastClasses}
                    variants={getAnimationVariants()}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    style={{ perspective: 1000, ...style }} // For 3D transforms and custom positioning
                >
                    <div className="flex items-start gap-3">
                        <Icon className={iconClasses} />

                        <div className="flex-1 min-w-0">
                            {title && (
                                <div className={titleClasses}>
                                    {title}
                                </div>
                            )}
                            {description && (
                                <div className={descriptionClasses}>
                                    {description}
                                </div>
                            )}
                        </div>

                        {dismissible && (
                            <button
                                onClick={handleDismiss}
                                className={closeButtonClasses}
                                aria-label="Dismiss notification"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {duration > 0 && (
                        <div className={progressBarClasses}>
                            <motion.div
                                className={progressFillClasses}
                                initial={{ width: '100%' }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.1, ease: 'linear' }}
                            />
                        </div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    )
}

// Toast Container Component
export interface ToastContainerProps {
    toasts: ToastProps[]
    onDismiss: (id: string) => void
    position?: ToastPosition
    maxToasts?: number
}

export const ToastContainer = ({
                                   toasts,
                                   onDismiss,
                                   position = 'top-right',
                                   maxToasts = 5
                               }: ToastContainerProps) => {
    const visibleToasts = toasts.slice(0, maxToasts)

    return (
        <div className="fixed inset-0 pointer-events-none z-50">
            {visibleToasts.map((toast, index) => {
                const spacing = 80
                const offsetY = getToastOffset(position, index, spacing)

                return (
                    <Toast
                        key={toast.id}
                        {...toast}
                        position={position}
                        onDismiss={onDismiss}
                        style={{
                            ...getToastPositionStyle(position, offsetY),
                            zIndex: 50 + index
                        }}
                    />
                )
            })}
        </div>
    )
}

// Helper function to calculate Y offset for stacking
const getToastOffset = (position: ToastPosition, index: number, spacing: number) => {
    switch (position) {
        case 'top-right':
        case 'top-left':
        case 'top-center':
            return index * spacing
        case 'bottom-right':
        case 'bottom-left':
        case 'bottom-center':
            return -(index * spacing)
        default:
            return index * spacing
    }
}

// Helper function to get position styles with stacking offset
const getToastPositionStyle = (position: ToastPosition, offsetY: number): React.CSSProperties => {
    const baseOffset = 16 // 4 * 4px = 16px (top-4/bottom-4)

    switch (position) {
        case 'top-right':
            return {
                top: `${baseOffset + offsetY}px`,
                right: '16px',
                left: 'auto',
                bottom: 'auto',
                transform: 'none'
            }
        case 'top-left':
            return {
                top: `${baseOffset + offsetY}px`,
                left: '16px',
                right: 'auto',
                bottom: 'auto',
                transform: 'none'
            }
        case 'bottom-right':
            return {
                bottom: `${baseOffset - offsetY}px`,
                right: '16px',
                left: 'auto',
                top: 'auto',
                transform: 'none'
            }
        case 'bottom-left':
            return {
                bottom: `${baseOffset - offsetY}px`,
                left: '16px',
                right: 'auto',
                top: 'auto',
                transform: 'none'
            }
        case 'top-center':
            return {
                top: `${baseOffset + offsetY}px`,
                left: '50%',
                right: 'auto',
                bottom: 'auto',
                transform: 'translateX(-50%)'
            }
        case 'bottom-center':
            return {
                bottom: `${baseOffset - offsetY}px`,
                left: '50%',
                right: 'auto',
                top: 'auto',
                transform: 'translateX(-50%)'
            }
        default:
            return {
                top: `${baseOffset + offsetY}px`,
                right: '16px',
                left: 'auto',
                bottom: 'auto',
                transform: 'none'
            }
    }
}

// Toast Hook for easy usage
export const useToast = () => {
    const [toasts, setToasts] = useState<ToastProps[]>([])

    const addToast = useCallback((toast: Omit<ToastProps, 'id'>) => {
        const id = Math.random().toString(36).substr(2, 9)
        const newToast = { ...toast, id }
        setToasts(prev => [newToast, ...prev])
        return id
    }, [])

    const removeToast = useCallback((id: string) => {
        setToasts(prev => prev.filter(toast => toast.id !== id))
    }, [])

    const success = useCallback((title: string, description?: string, options?: Partial<ToastProps>) => {
        return addToast({ title, description, variant: 'success', ...options })
    }, [addToast])

    const error = useCallback((title: string, description?: string, options?: Partial<ToastProps>) => {
        return addToast({ title, description, variant: 'error', ...options })
    }, [addToast])

    const warning = useCallback((title: string, description?: string, options?: Partial<ToastProps>) => {
        return addToast({ title, description, variant: 'warning', ...options })
    }, [addToast])

    const info = useCallback((title: string, description?: string, options?: Partial<ToastProps>) => {
        return addToast({ title, description, variant: 'info', ...options })
    }, [addToast])

    return {
        toasts,
        addToast,
        removeToast,
        success,
        error,
        warning,
        info,
    }
}