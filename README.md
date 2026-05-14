# SignatureSuite Frontend

A complete HTML/CSS frontend for the SignatureSuite credit union member and signature card management system. This is a static HTML implementation with Tailwind CSS for styling.

## Structure

### Pages

#### Authentication
- **index.html** - Login page / Landing page

#### Dashboard & Main
- **dashboard.html** - Main dashboard with overview and quick actions
- **change-password.html** - Change password page for first-time login

#### Members Management
- **members-list.html** - List all members with search and filtering
- **member-add.html** - Create new member with live preview
- **member-detail.html** - View member details and signature card
- **member-edit.html** - Edit member signature card
- **member-delete.html** - Delete member with confirmation

#### User Management
- **users-list.html** - Directory of all users with statistics
- **users-add.html** - Add new user (staff or branch admin)
- **users-password-reset.html** - Reset user password
- **users-status.html** - Enable/disable user account

#### Branch Management
- **branches-list.html** - Directory of all branches
- **branches-add.html** - Create new branch

#### Reporting
- **activity-logs.html** - View and filter system activity logs

## Features

### Design System
- **Color Scheme**: Emerald (primary), Slate (neutral), with semantic colors (red for delete, amber for warnings, blue for info)
- **Typography**: Instrument Sans font via Bunny fonts CDN
- **Components**: Tailwind CSS utility classes for all UI elements

### Responsive Design
- Mobile-first approach
- Sidebar navigation (hidden on mobile, visible on lg+ screens)
- Mobile navigation menu on header
- Responsive tables and grids
- Flexible layouts for tablets and desktop

### Interactive Elements
- Live preview on member/user creation forms
- File upload with image preview
- Search and filter inputs
- Pagination controls
- Status badges and action buttons

## Setup

No build process required. All pages use:
1. **Tailwind CSS** - Via CDN (https://cdn.tailwindcss.com)
2. **Fonts** - Bunny fonts CDN for Instrument Sans

Simply open any HTML file in a browser or serve through a web server.

## Usage

### Starting Out
1. Open `index.html` in your browser to view the login page
2. Login will redirect to `dashboard.html`
3. Navigate using the sidebar menu on larger screens or header menu on mobile

### Navigation Structure
```
Dashboard (dashboard.html)
├── Members
│   ├── List (members-list.html)
│   ├── Add (member-add.html)
│   ├── Detail (member-detail.html)
│   ├── Edit (member-edit.html)
│   └── Delete (member-delete.html)
├── Users
│   ├── List (users-list.html)
│   ├── Add (users-add.html)
│   ├── Password Reset (users-password-reset.html)
│   └── Status (users-status.html)
├── Branches
│   ├── List (branches-list.html)
│   └── Add (branches-add.html)
└── Activity Logs (activity-logs.html)
```

## Styling

All styling is done with Tailwind CSS utilities directly in HTML. Key classes used:

### Layout
- `lg:flex`, `lg:grid` - Responsive layout changes
- `rounded-3xl` - Large border radius for modern look
- `shadow-sm`, `shadow-2xl` - Shadow depths

### Colors
- `bg-emerald-*` / `text-emerald-*` - Primary action colors
- `bg-slate-*` / `text-slate-*` - Neutral/background
- `bg-red-*` / `text-red-*` - Destructive actions
- `bg-amber-*` / `text-amber-*` - Warnings
- `bg-blue-*` / `text-blue-*` - Information

### Components
- **Buttons**: `rounded-3xl px-6 py-3 font-semibold transition hover:`
- **Cards**: `rounded-3xl border border-slate-200 bg-white p-6 shadow-sm`
- **Inputs**: `rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3`
- **Tables**: Horizontal scroll on mobile, full width on desktop

## JavaScript

Minimal JavaScript is included for:
- Live preview updates on member creation form
- Image file preview upload
- Flash message dismissal (example in dashboard)
- Search shortcuts (optional)

All JavaScript is vanilla (no dependencies).

## Customization

### Changing Colors
Update the color classes in the HTML files:
- Primary: Change all `emerald-*` classes
- Accent: Change `slate-*` classes
- Status colors: Update `bg-blue-*`, `bg-red-*`, etc.

### Changing Fonts
Update the font link in each file's `<head>`:
```html
<link href="https://fonts.bunny.net/css?family=your-font" rel="stylesheet" />
```

### Adding Pages
1. Copy an existing page with similar layout
2. Update the title and heading
3. Modify the content area
4. Update navigation links in sidebar

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## Performance

- Pure HTML/CSS (no frameworks)
- Single Tailwind CDN load per page
- Minimal JavaScript
- Optimized for fast load times
- Fully responsive with no runtime overhead

## Future Enhancements

- JavaScript form validation
- API integration layer
- PDF export for reports
- Dark mode toggle
- Accessibility improvements (ARIA labels, keyboard navigation)
