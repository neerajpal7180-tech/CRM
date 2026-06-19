'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/constants/routes';
import Loader from '@/components/common/Loader';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace(ROUTES.DASHBOARD);
  }, [router]);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-slate-50">
      <Loader className="h-10 w-10 text-indigo-600" />
    </div>
  );
}
