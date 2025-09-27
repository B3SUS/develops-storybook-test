# Toast Component

A customizable toast notification component built with React, TypeScript, and Framer Motion. This component provides multiple variants, animations, and dismissible functionality without relying on external component libraries.

## Features

- 🎨 **Multiple Variants**: Success, Error, Warning, Info, and Default
- 🎭 **4 Animation Types**: Slide, Bounce, Fade, and Flip
- 📍 **6 Position Options**: Top/Bottom + Left/Right/Center
- 📚 **Smart Stacking**: Toasts automatically stack vertically with proper spacing
- ⏰ **Auto-dismiss**: Configurable duration with progress bar
- ❌ **Dismissible**: Manual dismiss with close button
- 🎯 **TypeScript**: Full type safety and IntelliSense support
- ♿ **Accessible**: ARIA labels and keyboard navigation
- 🎨 **Customizable**: Tailwind CSS classes for easy styling

## Installation

The Toast component requires the following dependencies:

```bash
npm install framer-motion lucide-react
```

## Basic Usage

### Using the Toast Hook (Recommended)

```tsx
import { useToast, ToastContainer } from './components/ui/toast'

function MyComponent() {
  const { toasts, success, error, warning, info, removeToast } = useToast()

  const handleClick = () => {
    success('Success!', 'Your action was completed successfully.')
  }

  return (
    <div>
      <button onClick={handleClick}>Show Success Toast</button>
      <ToastContainer 
        toasts={toasts} 
        onDismiss={removeToast}
        position="top-right"
      />
    </div>
  )
}
```

### Direct Toast Component Usage

```tsx
import { Toast } from './components/ui/toast'

function MyComponent() {
  const [showToast, setShowToast] = useState(false)

  return (
    <div>
      <button onClick={() => setShowToast(true)}>
        Show Toast
      </button>
      
      {showToast && (
        <Toast
          title="Hello World"
          description="This is a toast notification"
          variant="success"
          onDismiss={() => setShowToast(false)}
        />
      )}
    </div>
  )
}
```

## API Reference

### Toast Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | Auto-generated | Unique identifier for the toast |
| `title` | `string` | - | Main title text |
| `description` | `string` | - | Description text |
| `variant` | `'success' \| 'error' \| 'warning' \| 'info' \| 'default'` | `'default'` | Visual variant |
| `duration` | `number` | `5000` | Auto-dismiss duration in ms (0 = no auto-dismiss) |
| `dismissible` | `boolean` | `true` | Whether the toast can be dismissed manually |
| `position` | `ToastPosition` | `'top-right'` | Position on screen |
| `animation` | `'slide' \| 'bounce' \| 'fade' \| 'flip'` | `'slide'` | Animation type |
| `onDismiss` | `(id: string) => void` | - | Callback when toast is dismissed |
| `className` | `string` | - | Additional CSS classes |
| `style` | `React.CSSProperties` | - | Additional inline styles |

### Toast Hook Methods

| Method | Parameters | Description |
|--------|------------|-------------|
| `success` | `(title: string, description?: string, options?: Partial<ToastProps>)` | Show success toast |
| `error` | `(title: string, description?: string, options?: Partial<ToastProps>)` | Show error toast |
| `warning` | `(title: string, description?: string, options?: Partial<ToastProps>)` | Show warning toast |
| `info` | `(title: string, description?: string, options?: Partial<ToastProps>)` | Show info toast |
| `addToast` | `(toast: Omit<ToastProps, 'id'>)` | Add custom toast |
| `removeToast` | `(id: string)` | Remove specific toast |

### ToastContainer Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `toasts` | `ToastProps[]` | - | Array of toast objects |
| `onDismiss` | `(id: string) => void` | - | Dismiss callback |
| `position` | `ToastPosition` | `'top-right'` | Position for all toasts |
| `maxToasts` | `number` | `5` | Maximum number of visible toasts |

### Stacking Behavior

The ToastContainer automatically handles stacking of multiple toasts:

- **Top positions** (`top-right`, `top-left`, `top-center`): Newer toasts appear below older ones
- **Bottom positions** (`bottom-right`, `bottom-left`, `bottom-center`): Newer toasts appear above older ones
- **Spacing**: 80px vertical spacing between toasts
- **Z-index**: Newer toasts have higher z-index values
- **Maximum**: Only the most recent `maxToasts` number of toasts are displayed

## Examples

### Different Variants

```tsx
const { success, error, warning, info } = useToast()

// Success toast
success('Success!', 'Operation completed successfully.')

// Error toast
error('Error!', 'Something went wrong.')

// Warning toast
warning('Warning!', 'Please check your input.')

// Info toast
info('Information', 'Here is some useful information.')
```

### Custom Animations

```tsx
// Bounce animation
success('Bounce!', 'This toast bounces in!', { animation: 'bounce' })

// Flip animation
error('Flip!', 'This toast flips in!', { animation: 'flip' })

// Fade animation
warning('Fade!', 'This toast fades in!', { animation: 'fade' })

// Slide animation (default)
info('Slide!', 'This toast slides in!', { animation: 'slide' })
```

### Different Positions

```tsx
// Top positions
success('Top Right', 'Positioned at top right', { position: 'top-right' })
info('Top Left', 'Positioned at top left', { position: 'top-left' })
warning('Top Center', 'Positioned at top center', { position: 'top-center' })

// Bottom positions
error('Bottom Right', 'Positioned at bottom right', { position: 'bottom-right' })
success('Bottom Left', 'Positioned at bottom left', { position: 'bottom-left' })
info('Bottom Center', 'Positioned at bottom center', { position: 'bottom-center' })
```

### Persistent Toasts

```tsx
// Toast that doesn't auto-dismiss
success('Persistent Toast', 'This toast stays until dismissed!', { duration: 0 })

// Toast that can't be dismissed manually
warning('Auto-dismiss Only', 'This toast will auto-dismiss but cannot be closed manually.', { dismissible: false })
```

### Custom Styling

```tsx
<Toast
  title="Custom Toast"
  description="This toast has custom styling"
  variant="success"
  className="border-2 border-purple-500 bg-purple-50"
/>
```

## Animation Details

### Slide Animation
- **Top positions**: Slides in from the side (left/right)
- **Bottom positions**: Slides in from the side (left/right)
- **Center positions**: Slides in from top/bottom

### Bounce Animation
- Uses spring physics for a bouncy entrance
- Scales from 0.3 to 1.0 with spring easing

### Fade Animation
- Simple opacity transition from 0 to 1
- Smooth and subtle entrance/exit

### Flip Animation
- 3D rotation effect using CSS transforms
- Rotates around X-axis for a card-flip effect

## Accessibility

The Toast component includes several accessibility features:

- **ARIA labels**: Close button has proper aria-label
- **Keyboard navigation**: Focus management for dismissible toasts
- **Screen reader support**: Proper semantic markup
- **Color contrast**: Meets WCAG guidelines for text contrast

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Performance

- Uses Framer Motion's optimized animations
- Minimal re-renders with React.memo optimization
- Efficient event handling with useCallback
- Automatic cleanup of timers and event listeners

