import { AppsLayout } from '@/components/templates/AppsLayout';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AppsLayout>{children}</AppsLayout>;
}
