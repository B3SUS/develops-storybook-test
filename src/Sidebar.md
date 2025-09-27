# Sidebar Component

A flexible and customizable sidebar navigation component with collapsible functionality, nested accordion menus, and responsive behavior. Built with React, TypeScript, and Framer Motion for smooth animations.

## Features

- 🎨 **Multiple Variants**: Default, Minimal, and Floating styles
- 📱 **Responsive Design**: Automatically adapts to mobile devices
- 🎭 **Smooth Animations**: Powered by Framer Motion
- 📚 **Accordion Menus**: Expandable/collapsible nested navigation
- 🎯 **TypeScript**: Full type safety and IntelliSense support
- ♿ **Accessible**: Keyboard navigation and ARIA support
- 🎨 **Customizable**: Flexible styling and positioning options
- 📍 **Multiple Positions**: Left or right side positioning
- 🔄 **Collapsible**: Can be collapsed to icon-only mode
- 📱 **Mobile Overlay**: Full-screen overlay on mobile devices

## Installation

The Sidebar component requires the following dependencies:

```bash
npm install framer-motion lucide-react
```

## Basic Usage

### Simple Sidebar

```tsx
import { Sidebar, defaultSidebarItems } from './components/ui/sidebar'

function App() {
  const [isOpen, setIsOpen] = useState(true)
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex h-screen">
      <Sidebar
        items={defaultSidebarItems}
        isOpen={isOpen}
        onToggle={setIsOpen}
        collapsed={collapsed}
        onCollapse={setCollapsed}
      />
      <main className="flex-1 p-6">
        {/* Main content */}
      </main>
    </div>
  )
}
```

### With Header and Footer

```tsx
import { Sidebar, SidebarHeader, SidebarFooter, defaultSidebarItems } from './components/ui/sidebar'

function App() {
  const [isOpen, setIsOpen] = useState(true)
  const [collapsed, setCollapsed] = useState(false)

  const header = (
    <SidebarHeader
      title="My App"
      subtitle="Dashboard"
      avatar="https://example.com/avatar.jpg"
    />
  )

  const footer = (
    <SidebarFooter
      user={{
        name: 'John Doe',
        email: 'john@example.com',
        avatar: 'https://example.com/user-avatar.jpg'
      }}
      onLogout={() => console.log('Logout clicked')}
    />
  )

  return (
    <div className="flex h-screen">
      <Sidebar
        items={defaultSidebarItems}
        isOpen={isOpen}
        onToggle={setIsOpen}
        collapsed={collapsed}
        onCollapse={setCollapsed}
        header={header}
        footer={footer}
      />
      <main className="flex-1 p-6">
        {/* Main content */}
      </main>
    </div>
  )
}
```

## API Reference

### Sidebar Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `SidebarItem[]` | - | Array of navigation items |
| `isOpen` | `boolean` | `true` | Whether the sidebar is open |
| `onToggle` | `(isOpen: boolean) => void` | - | Callback when sidebar is toggled |
| `collapsed` | `boolean` | `false` | Whether the sidebar is collapsed |
| `onCollapse` | `(collapsed: boolean) => void` | - | Callback when sidebar is collapsed |
| `variant` | `'default' \| 'minimal' \| 'floating'` | `'default'` | Visual variant |
| `position` | `'left' \| 'right'` | `'left'` | Position of the sidebar |
| `width` | `number` | `280` | Width when expanded (px) |
| `collapsedWidth` | `number` | `64` | Width when collapsed (px) |
| `className` | `string` | - | Additional CSS classes |
| `header` | `React.ReactNode` | - | Header content |
| `footer` | `React.ReactNode` | - | Footer content |
| `showToggle` | `boolean` | `true` | Show toggle button |
| `showCollapse` | `boolean` | `true` | Show collapse button |
| `responsive` | `boolean` | `true` | Enable responsive behavior |
| `mobileBreakpoint` | `number` | `768` | Mobile breakpoint (px) |
| `overlay` | `boolean` | `true` | Show overlay on mobile |
| `closeOnOverlayClick` | `boolean` | `true` | Close on overlay click |

### SidebarItem Interface

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `id` | `string` | - | Unique identifier |
| `label` | `string` | - | Display text |
| `icon` | `React.ComponentType` | - | Icon component |
| `href` | `string` | - | Link URL |
| `onClick` | `() => void` | - | Click handler |
| `badge` | `string \| number` | - | Badge content |
| `children` | `SidebarItem[]` | - | Nested items |
| `disabled` | `boolean` | `false` | Whether item is disabled |

### SidebarHeader Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | - | Main title |
| `subtitle` | `string` | - | Subtitle text |
| `avatar` | `string` | - | Avatar image URL |
| `className` | `string` | - | Additional CSS classes |

### SidebarFooter Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `user` | `{ name: string; email: string; avatar?: string }` | - | User information |
| `onLogout` | `() => void` | - | Logout handler |
| `className` | `string` | - | Additional CSS classes |

## Examples

### Custom Navigation Items

```tsx
const customItems: SidebarItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: Home,
    href: '/dashboard'
  },
  {
    id: 'products',
    label: 'Products',
    icon: Package,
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
      }
    ]
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    children: [
      {
        id: 'settings-general',
        label: 'General',
        href: '/settings/general'
      },
      {
        id: 'settings-security',
        label: 'Security',
        href: '/settings/security'
      }
    ]
  }
]

<Sidebar items={customItems} />
```

### Different Variants

```tsx
// Default variant
<Sidebar variant="default" items={items} />

// Minimal variant
<Sidebar variant="minimal" items={items} />

// Floating variant
<Sidebar variant="floating" items={items} />
```

### Right Position

```tsx
<Sidebar position="right" items={items} />
```

### Custom Widths

```tsx
<Sidebar 
  width={320} 
  collapsedWidth={80} 
  items={items} 
/>
```

### Mobile Responsive

```tsx
<Sidebar
  items={items}
  responsive={true}
  mobileBreakpoint={768}
  overlay={true}
  closeOnOverlayClick={true}
/>
```

## Accordion Behavior

The sidebar supports nested navigation items that expand and collapse like an accordion:

- **Click to Expand**: Click on items with children to expand them
- **Smooth Animation**: Expansion/collapse is animated smoothly
- **Visual Indicators**: Chevron icons show expansion state
- **Nested Styling**: Child items are indented and styled differently

## Responsive Behavior

### Desktop
- Sidebar appears as a fixed panel
- Can be collapsed to icon-only mode
- Maintains position and doesn't overlay content

### Mobile
- Sidebar appears as a full-screen overlay
- Automatically closes when screen becomes small
- Can be closed by clicking the background overlay
- Toggle button typically moved to a mobile header

## Styling

### CSS Custom Properties

The sidebar uses CSS custom properties for width control:

```css
:root {
  --sidebar-width: 280px;
  --sidebar-collapsed-width: 64px;
}
```

### Custom Classes

You can customize the appearance using the `className` prop:

```tsx
<Sidebar 
  className="bg-blue-50 border-blue-200" 
  items={items} 
/>
```

### Dark Mode

The sidebar automatically supports dark mode when using Tailwind's dark mode classes:

```tsx
<Sidebar 
  className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700" 
  items={items} 
/>
```

## Accessibility

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **ARIA Labels**: Proper ARIA labels for screen readers
- **Focus Management**: Focus is properly managed during interactions
- **Color Contrast**: Meets WCAG contrast requirements

## Performance

- **Lazy Rendering**: Child items are only rendered when expanded
- **Optimized Animations**: Uses Framer Motion for smooth, performant animations
- **Minimal Re-renders**: Efficient state management prevents unnecessary re-renders

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Troubleshooting

### Common Issues

1. **Sidebar not animating**: Ensure Framer Motion is properly installed
2. **Mobile overlay not working**: Check that `responsive` and `overlay` props are true
3. **Icons not showing**: Verify that icon components are properly imported
4. **TypeScript errors**: Ensure all required props are provided

### Debug Mode

You can enable debug mode by adding a `data-debug` attribute:

```tsx
<Sidebar data-debug items={items} />
```

This will log additional information to the console for debugging purposes.
