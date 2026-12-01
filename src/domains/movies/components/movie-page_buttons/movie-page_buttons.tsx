'use client';
import { Button } from '@/domains/ui/components/button/button';
import { EditMovieLogo, Favorite } from '@/domains/ui/components/icons/icons';
import { logError } from '@/lib/errors';
import { useSession } from '@/lib/auth-client';
import { IMovie } from '@/models/movie/movie';
import { URL_DASHBOARD_MOVIE_EDIT } from '@/shared/route';
import checkPermissions from '@/shared/utils/permissions/checkPermissons';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Activity, useTransition } from 'react';
import { toast } from 'react-toastify';
import { addOrRemoveToFavorite } from '../../actions/movie';

const MoviePageButtons = ({
  isFavorite,
  movie,
}: {
  isFavorite: boolean;
  movie: IMovie;
}) => {
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const user = { role: session?.user?.role as 'ADMIN' | 'USER' | undefined };
  const [loading, startTransiton] = useTransition();
  const hasPermission = checkPermissions(user, 'can:update', 'movie');
  const t = useTranslations('MoviePage');

  const handleFavorite = async () => {
    if (userId) {
      startTransiton(async () => {
        try {
          const res = await addOrRemoveToFavorite(userId, movie?.id);
          if (res && typeof res !== 'string' && res.status === 200) {
            if (res?.message === 'Ajouté aux favoris avec succès') {
              toast.success(t('toastMessageSuccess'), {
                position: 'top-center',
              });
            } else if (res?.message === 'Supprimé des favoris avec succès') {
              toast.success(t('toastMessageSuccessDelete'), {
                position: 'top-center',
              });
            }
          }
        } catch (err) {
          logError(err, 'handleFavorite');
          toast.error(t('toastMessageError'), { position: 'top-center' });
        }
      });
    }
  };
  return (
    <div className="flex md:flex-row flex-col gap-4 mt-6 w-full md:items-center justify-start">
      <form>
        <Button
          disabled={loading}
          className="flex justify-start cursor-pointer items-center gap-2 w-full md:w-auto"
          formAction={handleFavorite}
        >
          {isFavorite ? (
            <>
              <Favorite fill={true} />
              {t('removeFromFavorite')}
            </>
          ) : (
            <>
              <Favorite />
              {t('addToFavorite')}
            </>
          )}
        </Button>
      </form>
      <Activity mode={hasPermission && movie?.id ? 'visible' : 'hidden'}>
        <Link
          className="inline-flex items-center gap-2 rounded-md h-10 min-w-16 px-4 py-2 bg-primary text-primary-foreground font-bold transition-colors hover:bg-button-hover hover:text-button-hover-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          href={URL_DASHBOARD_MOVIE_EDIT(movie?.id)}
          prefetch
        >
          <EditMovieLogo /> {t('editMovie')}
        </Link>
      </Activity>
    </div>
  );
};

export default MoviePageButtons;
