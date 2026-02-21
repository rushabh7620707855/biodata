import { redirect } from 'next/navigation'

// [id]/edit is no longer used — each user has one profile, no ID needed.
// Redirect to the canonical edit page.
export default function OldEditPage() {
  redirect('/dashboard/biodata/edit')
}
