'use client';
import { updateAnalyticsLastMovieWatched } from '@/domains/auth/actions/action.analytics';
import { useSession } from '@/lib/auth-client';
import { isValidIframeUrl, sanitizeGoogleDriveUrl } from '@/lib/security';
import { IMovie } from '@/models/movie/movie';
import { useState } from 'react';

import Iframe from 'react-iframe';

const MoviePlayerIframe = ({ movie }: { movie: IMovie }) => {
  const { data: session } = useSession();
  const iframeUrl = sanitizeGoogleDriveUrl(movie?.idGoogleDive || '');
  const [hasTracked, setHasTracked] = useState(false);
  if (!isValidIframeUrl(iframeUrl)) {
    return (
      <div className="w-full md:h-100 lg:w-full h-62.5 lg:h-112.5  flex items-center justify-center bg-surface-raised rounded-lg">
        <p className="text-on-surface-raised-muted">Vidéo non disponible</p>
      </div>
    );
  }

  return (
    <Iframe
      url={iframeUrl}
      className="w-full md:h-100 lg:w-full h-62.5 lg:h-112.5 "
      width="auto"
      title={movie?.title}
      height="450px"
      loading="eager"
      importance="high"
      aria-label="video player"
      onLoad={() => {
        if (session?.user?.id && !hasTracked) {
          setHasTracked(true);
          updateAnalyticsLastMovieWatched(session.user.id, movie.title);
        }
      }}
    />
  );
};

export default MoviePlayerIframe;
