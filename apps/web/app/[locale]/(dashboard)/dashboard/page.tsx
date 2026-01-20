import { redirect } from 'next/navigation'

interface DashboardPageProps {
  params: Promise<{ locale: string }>
}

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { locale } = await params
  
  // Redirect to projects page for prototype
  redirect(`/${locale}/projects`)
}
