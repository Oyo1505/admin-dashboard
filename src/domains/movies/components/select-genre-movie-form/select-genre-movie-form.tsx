import { cn } from '@/lib/utils';
import { IGenre } from '@/models/movie/movie';
import { MovieSchema } from '@/shared/schema/movieSchema';
import React from 'react';
import { FieldErrors } from 'react-hook-form';

interface SelectGenreMovieForm {
  optionsList: IGenre[];
  locale: string;
  errors?: FieldErrors<MovieSchema>;
  // eslint-disable-next-line no-unused-vars
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
}
const SelectGenreMovieForm = ({
  optionsList,
  locale,
  errors,
  onChange,
  className,
}: SelectGenreMovieForm) => {
  return (
    <>
      <select
        onChange={onChange}
        className={cn(
          'border border-input rounded-md px-3 py-2 bg-surface-raised text-on-surface-raised focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          className
        )}
      >
        <option value=""> </option>
        {optionsList.map((option, index) => (
          <option key={`${option?.id}-${index}`} value={option?.id}>
            {locale === 'fr'
              ? option?.nameFR
              : locale === 'jp'
                ? option?.nameJP
                : option?.nameEN}
          </option>
        ))}
      </select>
      {errors?.genresIds && (
        <p className="text-accent-red text-xs">{errors.genresIds?.message}</p>
      )}
    </>
  );
};

export default SelectGenreMovieForm;
