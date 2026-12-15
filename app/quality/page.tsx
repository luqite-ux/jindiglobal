import { permanentRedirect } from 'next/navigation'

export default function QualityRedirectPage() {
  permanentRedirect('/about')
}
