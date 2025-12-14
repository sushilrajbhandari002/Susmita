# IT Learning Hub - Admin System Guide

## Overview
The IT Learning Hub is now a multi-user system with role-based access control, featuring both regular users and administrators with different permission levels.

## Color Scheme
- **Primary Color**: Light Purple (#A855F7 / purple-500 to #9333EA / purple-600)
- The entire application now uses a light purple theme instead of teal

## User Roles

### Regular Users
- Can create content (syllabus, notes, questions) in any semester
- Can view all content created by any user
- Can download any content
- **Can only delete their own content** (ownership-based deletion)
- Cannot access admin panel
- Cannot manage other users

### Administrators
- Have all regular user permissions
- **Can delete ANY user's content** (shown with "Delete as admin" tooltip)
- Can access the Admin Panel via the "Admin Panel" button in the dashboard header
- Can view system statistics (total users, admins, regular users, total documents)
- Can manage users:
  - **Remove users** (with confirmation click to prevent accidents)
  - **Promote users to admin** (give admin privileges)
  - **Demote admins to regular users** (remove admin privileges)
  - Cannot delete their own account
- Can **invite new users** via email (simulated - shows alert that invitation was sent)

## Demo Accounts

### Admin Account
- **Email**: admin@test.com
- **Password**: any password (this is a frontend demo)
- **Access**: Full admin privileges

### Regular User Account
- **Email**: user@test.com
- **Password**: any password (this is a frontend demo)
- **Access**: Regular user privileges

### Auto-Registration
- Any new email entered at login will automatically create a new regular user account

## Document Ownership & Permissions

### Creating Content
- When a user creates content (syllabus, notes, or questions), the system automatically:
  - Records who created it (user ID)
  - Stores the creator's email for display
  - Associates it with the current semester and content type

### Viewing Content
- All users can see:
  - Content title and preview
  - File type (text or PDF)
  - Creation date
  - **Creator's email** (shown next to creation date)

### Deleting Content
- **Regular users**: Only see the delete button on content they created
- **Admins**: See the delete button on ALL content
  - If admin is deleting someone else's content, hover over the button to see "Delete as admin" tooltip

## Admin Panel Features

### User Management Table
Shows all users with:
- Avatar (first letter of name)
- Full name
- Email address
- Role badge (Admin with shield icon or User)
- Join date
- Action buttons (for other users):
  - **Promote/Demote**: Toggle admin status
  - **Delete**: Remove user (requires confirmation click)

### Statistics Dashboard
- **Total Users**: Count of all registered users
- **Admins**: Number of users with admin role
- **Regular Users**: Number of users without admin role
- **Total Documents**: Count of all content across all semesters

### Invite User Feature
- Click "Invite User" button
- Fill in:
  - Full name
  - Email address
- System simulates sending an email invitation
- New user is created as a regular user (can be promoted to admin later)
- In a real system, this would send an email with a password setup link

## Security Features (Simulated)

### Email-Based Password Setup
In the real-world implementation described by this prototype:
1. Admin invites user by entering their email
2. System sends email to that address with a unique link
3. User clicks link and sets up their password
4. User can then log in with their email and self-chosen password

### Permission Enforcement
- Delete buttons are hidden unless user has permission
- Admin panel is only accessible to admin users
- User removal is blocked for self-deletion attempts

## Technical Implementation

### Data Structure
Each content item includes:
- `createdBy`: User ID of creator
- `creatorEmail`: Email of creator (for display)
- All other standard fields (title, content, file data, etc.)

### Frontend-Only Demo
This is a **prototype/demo** that simulates backend functionality:
- User data stored in React state
- No real database (data resets on page refresh)
- No real authentication (any password works)
- No real email sending (shows alert instead)
- For production, implement with proper backend like Supabase

## How to Use

### As Admin
1. Log in with `admin@test.com`
2. See "Admin Panel" button in header (with shield icon)
3. Click to access user management
4. Invite users, promote/demote, or remove users
5. Navigate semesters - you can delete any content
6. Note the "(Admin)" label next to your email in the hero section

### As Regular User
1. Log in with `user@test.com` or any new email
2. Navigate to any semester
3. Create content in any category (syllabus, notes, questions)
4. You can only delete content you created
5. Content from other users will show their email but no delete button

## Future Enhancements
For a production system, consider:
- Real database (e.g., Supabase, PostgreSQL)
- Proper authentication with password hashing
- Email service integration (SendGrid, AWS SES)
- Password reset functionality
- User profile editing
- Audit logs for admin actions
- Content versioning
- Search and filtering
- File size limits and validation
- Role-based content visibility (private/public)
