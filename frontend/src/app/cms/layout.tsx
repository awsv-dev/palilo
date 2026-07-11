'use client';

import { AuthProvider } from '@/lib/cms/AuthContext';

export default function CmsLayout({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
