import { redirect } from 'next/navigation'

// The "new" route no longer exists — each user has one profile.
// Redirect to the profile page which handles create-if-not-exists.
export default function NewBiodataRedirect() {
  redirect('/dashboard/biodata')
}
