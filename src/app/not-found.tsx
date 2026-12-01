'use client';
import { Button } from '@/domains/ui/components/button/button';
import { URL_DASHBOARD, URL_HOME, URL_MOVIES } from '@/shared/route';
import { Home } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function NotFound() {
  const t = useTranslations('NotFound');
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-8 p-8">
        <div className="relative">
          <h1 className="text-9xl font-bold text-input select-none">404</h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-4xl animate-bounce">🎬</div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-foreground">
            {t('pageNotFound')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            {t('description')}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg" className="gap-2">
            <Link href="/">
              <Home className="w-4 h-4" />
              {t('backToHome')}
            </Link>
          </Button>

          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link href={URL_MOVIES}>{t('moviesPage')}</Link>
          </Button>
        </div>

        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-4">
            {t('popularPage')}
          </p>
          <div className="flex flex-wrap gap-4 justify-center text-sm">
            <Link
              href={URL_HOME}
              className="text-primary underline underline-offset-4 transition-colors hover:text-accent-red"
            >
              {t('home')}
            </Link>
            <Link
              href={URL_MOVIES}
              className="text-primary underline underline-offset-4 transition-colors hover:text-accent-red"
            >
              {t('movies')}
            </Link>
            <Link
              href={URL_DASHBOARD}
              className="text-primary underline underline-offset-4 transition-colors hover:text-accent-red"
            >
              {t('dashboard')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
