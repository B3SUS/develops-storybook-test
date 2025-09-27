import {Toast, ToastContainer, useToast} from "@/components/Toast/Toast";
import {Meta, StoryObj} from "@storybook/nextjs";

const meta: Meta<typeof Toast> = {
    title: 'Components/Toast',
    component: Toast,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A customizable toast notification component with multiple variants, animations, and dismissible functionality.',
            },
        },
    },
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['success', 'error', 'warning', 'info', 'default'],
            description: 'Visual variant of the toast',
        },
        position: {
            control: { type: 'select' },
            options: ['top-right', 'top-left', 'bottom-right', 'bottom-left', 'top-center', 'bottom-center'],
            description: 'Position of the toast on screen',
        },
        animation: {
            control: { type: 'select' },
            options: ['slide', 'bounce', 'fade', 'flip'],
            description: 'Animation type for toast appearance',
        },
        duration: {
            control: { type: 'number', min: 0, max: 10000, step: 500 },
            description: 'Auto-dismiss duration in milliseconds (0 = no auto-dismiss)',
        },
        dismissible: {
            control: { type: 'boolean' },
            description: 'Whether the toast can be dismissed manually',
        },
        title: {
            control: { type: 'text' },
            description: 'Main title text',
        },
        description: {
            control: { type: 'text' },
            description: 'Description text',
        },
    },
    tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Toast>

export const Success: Story = {
    args: {
        title: 'Success!',
        description: 'Your action was completed successfully.',
        variant: 'success',
        duration: 5000,
        dismissible: true,
    },
}

export const Error: Story = {
    args: {
        title: 'Error!',
        description: 'Something went wrong. Please try again.',
        variant: 'error',
        duration: 5000,
        dismissible: true,
    },
}

export const Warning: Story = {
    args: {
        title: 'Warning!',
        description: 'Please review your input before proceeding.',
        variant: 'warning',
        duration: 5000,
        dismissible: true,
    },
}

export const Info: Story = {
    args: {
        title: 'Information',
        description: 'Here is some useful information for you.',
        variant: 'info',
        duration: 5000,
        dismissible: true,
    },
}

export const Default: Story = {
    args: {
        title: 'Default Toast',
        description: 'This is a default toast notification.',
        variant: 'default',
        duration: 5000,
        dismissible: true,
    },
}

// Animation Stories
export const SlideAnimation: Story = {
    args: {
        title: 'Slide Animation',
        description: 'This toast slides in from the side.',
        variant: 'success',
        animation: 'slide',
        duration: 5000,
        dismissible: true,
    },
}

export const BounceAnimation: Story = {
    args: {
        title: 'Bounce Animation',
        description: 'This toast bounces in with a spring effect.',
        variant: 'info',
        animation: 'bounce',
        duration: 5000,
        dismissible: true,
    },
}

export const FadeAnimation: Story = {
    args: {
        title: 'Fade Animation',
        description: 'This toast fades in and out smoothly.',
        variant: 'warning',
        animation: 'fade',
        duration: 5000,
        dismissible: true,
    },
}

export const FlipAnimation: Story = {
    args: {
        title: 'Flip Animation',
        description: 'This toast flips in with a 3D effect.',
        variant: 'error',
        animation: 'flip',
        duration: 5000,
        dismissible: true,
    },
}

// Position Stories
export const TopRight: Story = {
    args: {
        title: 'Top Right',
        description: 'Positioned at the top right corner.',
        variant: 'success',
        position: 'top-right',
        duration: 5000,
        dismissible: true,
    },
}

export const TopLeft: Story = {
    args: {
        title: 'Top Left',
        description: 'Positioned at the top left corner.',
        variant: 'info',
        position: 'top-left',
        duration: 5000,
        dismissible: true,
    },
}

export const BottomRight: Story = {
    args: {
        title: 'Bottom Right',
        description: 'Positioned at the bottom right corner.',
        variant: 'warning',
        position: 'bottom-right',
        duration: 5000,
        dismissible: true,
    },
}

export const BottomLeft: Story = {
    args: {
        title: 'Bottom Left',
        description: 'Positioned at the bottom left corner.',
        variant: 'error',
        position: 'bottom-left',
        duration: 5000,
        dismissible: true,
    },
}

export const TopCenter: Story = {
    args: {
        title: 'Top Center',
        description: 'Positioned at the top center.',
        variant: 'success',
        position: 'top-center',
        duration: 5000,
        dismissible: true,
    },
}

export const BottomCenter: Story = {
    args: {
        title: 'Bottom Center',
        description: 'Positioned at the bottom center.',
        variant: 'info',
        position: 'bottom-center',
        duration: 5000,
        dismissible: true,
    },
}

// Special Cases
export const NoAutoDismiss: Story = {
    args: {
        title: 'Persistent Toast',
        description: 'This toast will not auto-dismiss. You must close it manually.',
        variant: 'info',
        duration: 0,
        dismissible: true,
    },
}

export const NotDismissible: Story = {
    args: {
        title: 'Not Dismissible',
        description: 'This toast cannot be dismissed manually and will auto-dismiss.',
        variant: 'warning',
        duration: 5000,
        dismissible: false,
    },
}

export const TitleOnly: Story = {
    args: {
        title: 'Title Only Toast',
        variant: 'success',
        duration: 5000,
        dismissible: true,
    },
}

export const DescriptionOnly: Story = {
    args: {
        description: 'This is a description-only toast without a title.',
        variant: 'info',
        duration: 5000,
        dismissible: true,
    },
}

function ToastDemo() {
    const { toasts, success, error, warning, info, removeToast } = useToast()

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
                <button
                    onClick={() => success('Success!', 'Operation completed successfully.')}
                    className="bg-green-600 hover:bg-green-700"
                >
                    Show Success
                </button>
                <button
                    onClick={() => error('Error!', 'Something went wrong.')}
                    className="bg-red-600 hover:bg-red-700"
                >
                    Show Error
                </button>
                <button
                    onClick={() => warning('Warning!', 'Please check your input.')}
                    className="bg-yellow-600 hover:bg-yellow-700"
                >
                    Show Warning
                </button>
                <button
                    onClick={() => info('Info', 'Here is some information.')}
                    className="bg-blue-600 hover:bg-blue-700"
                >
                    Show Info
                </button>
            </div>

            <div className="flex flex-wrap gap-2">
                <button
                    onClick={() => success('Bounce Animation', 'This toast bounces in!', { animation: 'bounce' })}
                >
                    Bounce Animation
                </button>
                <button
                    onClick={() => error('Flip Animation', 'This toast flips in!', { animation: 'flip' })}
                >
                    Flip Animation
                </button>
                <button
                    onClick={() => warning('Fade Animation', 'This toast fades in!', { animation: 'fade' })}
                >
                    Fade Animation
                </button>
                <button
                    onClick={() => info('Persistent Toast', 'This toast stays until dismissed!', { duration: 0 })}
                >
                    Persistent Toast
                </button>
            </div>

            <ToastContainer
                toasts={toasts}
                onDismiss={removeToast}
                position="top-right"
                maxToasts={5}
            />
        </div>
    )
}

export const InteractiveDemo: Story = {
    render: () => <ToastDemo />,
    parameters: {
        docs: {
            description: {
                story: 'Interactive demo showing how to use the toast hook to create and manage multiple toasts.',
            },
        },
    },
}

// Multiple Toasts Demo
function MultipleToastsDemo() {
    const { toasts, success, error, warning, info, removeToast } = useToast()

    const showMultipleToasts = () => {
        success('First Toast', 'This is the first toast.')
        setTimeout(() => error('Second Toast', 'This is the second toast.'), 200)
        setTimeout(() => warning('Third Toast', 'This is the third toast.'), 400)
        setTimeout(() => info('Fourth Toast', 'This is the fourth toast.'), 600)
        setTimeout(() => success('Fifth Toast', 'This is the fifth toast.'), 800)
    }

    return (
        <div className="space-y-4">
            <button onClick={showMultipleToasts}>
                Show Multiple Toasts
            </button>

            <ToastContainer
                toasts={toasts}
                onDismiss={removeToast}
                position="top-right"
                maxToasts={5}
            />
        </div>
    )
}

export const MultipleToasts: Story = {
    render: () => <MultipleToastsDemo />,
    parameters: {
        docs: {
            description: {
                story: 'Demo showing multiple toasts appearing in sequence with a maximum limit.',
            },
        },
    },
}

// All Variants Demo
function AllVariantsDemo() {
    const { toasts, success, error, warning, info, removeToast } = useToast()

    const showAllVariants = () => {
        success('Success Toast', 'Everything worked perfectly!')
        error('Error Toast', 'Something went wrong!')
        warning('Warning Toast', 'Please be careful!')
        info('Info Toast', 'Here is some information!')
    }

    return (
        <div className="space-y-4">
            <button onClick={showAllVariants}>
                Show All Variants
            </button>

            <ToastContainer
                toasts={toasts}
                onDismiss={removeToast}
                position="top-right"
                maxToasts={4}
            />
        </div>
    )
}

export const AllVariants: Story = {
    render: () => <AllVariantsDemo />,
    parameters: {
        docs: {
            description: {
                story: 'Demo showing all toast variants (success, error, warning, info) at once.',
            },
        },
    },
}