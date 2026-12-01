'use client';

import LoadingSpinner from '@/domains/shared/components/loading-spinner/loading-spinner';
import { Button } from '@/domains/ui/components/button/button';
import { logError } from '@/lib/errors';
import { cn } from '@/lib/utils';
import { movieUploadSchema } from '@/shared/schema/movieSchema';
import { useUploadStore } from '@/store/upload/upload-store';
import { zodResolver } from '@hookform/resolvers/zod';
import { CloudUpload, Film, Upload, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useCallback, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useUploadToGoogleDrive } from '../../hooks/useUploadToGoogleDrive';

interface FormValues {
  file: File;
}

/**
 * Format file size for display
 */
const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024)
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
};

/**
 * Static icons hoisted outside component to prevent re-creation
 * @see rendering-hoist-jsx
 */
const DROPZONE_ICONS = {
  dragOver: (
    <CloudUpload className="h-8 w-8 text-accent-red" aria-hidden="true" />
  ),
  selected: <Film className="h-8 w-8 text-primary" aria-hidden="true" />,
  default: (
    <Upload className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
  ),
} as const;

/**
 * Button Add Movie Component
 *
 * Beautiful file upload component with drag-and-drop support.
 * Uses non-blocking upload with progress tracking.
 *
 * Features:
 * - Drag and drop support
 * - Visual feedback for all states
 * - File preview with size info
 * - Animated upload button
 * - Full accessibility support (WCAG 2.2 AA)
 */
const ButtonAddMovieContent = () => {
  const t = useTranslations('Upload');
  const { upload, isUploading } = useUploadToGoogleDrive();
  // Derived state selector to prevent re-renders from function calls
  // @see rerender-derived-state
  const hasActiveUploads = useUploadStore((state) =>
    Object.values(state.uploads).some(
      (u) => u.status === 'pending' || u.status === 'uploading'
    )
  );

  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { handleSubmit, control, reset, setValue } = useForm<FormValues>({
    resolver: zodResolver(movieUploadSchema),
  });

  const onSubmit = async (data: FormValues) => {
    try {
      upload(data.file);
      reset();
      setSelectedFile(null);
    } catch (error) {
      logError(error, 'ButtonAddMovie');
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);

      const files = e.dataTransfer.files;
      if (files?.length && files[0].type === 'video/mp4') {
        setSelectedFile(files[0]);
        setValue('file', files[0], { shouldValidate: true });
      }
    },
    [setValue]
  );

  const handleFileChange = useCallback(
    (file: File | null) => {
      setSelectedFile(file);
      if (file) {
        setValue('file', file, { shouldValidate: true });
      }
    },
    [setValue]
  );

  const handleClearFile = useCallback(() => {
    setSelectedFile(null);
    reset();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [reset]);

  const handleZoneClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const isDisabled = isUploading || hasActiveUploads;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md">
      {/* Dropzone */}
      <div
        onClick={!isDisabled ? handleZoneClick : undefined}
        onDragOver={!isDisabled ? handleDragOver : undefined}
        onDragLeave={!isDisabled ? handleDragLeave : undefined}
        onDrop={!isDisabled ? handleDrop : undefined}
        role="button"
        tabIndex={isDisabled ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleZoneClick();
          }
        }}
        aria-label={t('selectFile')}
        aria-disabled={isDisabled}
        className={cn(
          'relative mt-4 rounded-xl border-2 border-dashed p-6 transition-all duration-300',
          'flex flex-col items-center justify-center gap-3',
          'cursor-pointer select-none',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          isDragOver
            ? 'border-accent-red bg-surface-raised'
            : selectedFile
              ? 'border-primary bg-surface-raised'
              : 'border-input hover:border-accent-red hover:bg-surface-raised',
          isDisabled && 'cursor-not-allowed opacity-60'
        )}
      >
        {/* Hidden file input */}
        <Controller
          name="file"
          control={control}
          render={({ field: { onChange } }) => (
            <input
              ref={fileInputRef}
              type="file"
              accept=".mp4,video/mp4"
              onChange={(e) => {
                const files = e.target.files;
                if (files?.length) {
                  handleFileChange(files[0]);
                  onChange(files[0]);
                }
              }}
              className="sr-only"
              aria-label={t('selectFile')}
              disabled={isDisabled}
            />
          )}
        />

        {/* Icon - using hoisted static JSX */}
        <div
          className={cn(
            'rounded-full p-4 transition-all duration-300',
            isDragOver ? 'bg-muted' : selectedFile ? 'bg-muted' : 'bg-muted'
          )}
        >
          {isDragOver
            ? DROPZONE_ICONS.dragOver
            : selectedFile
              ? DROPZONE_ICONS.selected
              : DROPZONE_ICONS.default}
        </div>

        {/* Text content */}
        {selectedFile ? (
          <div className="text-center">
            <p className="text-sm font-medium text-foreground truncate max-w-62.5">
              {selectedFile.name}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {formatFileSize(selectedFile.size)}
            </p>
          </div>
        ) : (
          <div className="text-center">
            <p
              className={cn(
                'text-sm font-medium',
                isDragOver ? 'text-accent-red' : 'text-foreground'
              )}
            >
              {isDragOver ? t('dragActive') : t('dropzone')}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {t('dropzoneHint')}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {t('supportedFormats')}
            </p>
          </div>
        )}

        {/* Clear button */}
        {selectedFile && !isDisabled && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleClearFile();
            }}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-muted text-foreground hover:text-accent-red transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={t('changeFile')}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Upload button */}
      <Button
        type="submit"
        disabled={!selectedFile || isDisabled}
        className={cn(
          'w-full mt-4 h-12 text-base font-semibold',
          'transition-all duration-300',
          'shadow-lg hover:shadow-xl',
          'cursor-pointer'
        )}
        aria-busy={isUploading}
      >
        {isDisabled ? (
          <span className="flex items-center gap-2">
            <LoadingSpinner
              className="h-5 w-5"
              data-testid={'loading-spinner'}
            />
            {t('uploadingButton')}
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <CloudUpload className="h-5 w-5" />
            {t('uploadButton')}
          </span>
        )}
      </Button>
    </form>
  );
};

// Read at render time (inlined at build by Next) so tests can override it.
const isUploadEnabled = () =>
  process.env.NEXT_PUBLIC_GOOGLE_DRIVE_UPLOAD_ENABLED !== 'false';

// The feature flag check lives outside the hooks component (rules of hooks)
const ButtonAddMovie = () =>
  isUploadEnabled() ? <ButtonAddMovieContent /> : null;

export default ButtonAddMovie;
