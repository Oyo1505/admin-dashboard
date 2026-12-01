'use client';
import { Input } from '@/domains/ui/components/input/input';
import LabelForm from '@/domains/ui/components/label-form/label-form';
import { FieldError, FieldErrors, FieldPath } from 'react-hook-form';

const FormTextInput = <T extends Record<string, unknown>>({
  textTranslated,
  keyValue,
  htmlFor,
  errors,
  ...props
}: {
  textTranslated: string;
  keyValue: FieldPath<T>;
  htmlFor: string;
  errors?: FieldErrors<T>;
}) => {
  const error = errors?.[keyValue as keyof FieldErrors<T>] as
    FieldError | undefined;

  return (
    <div className="mb-[15px] flex flex-col items-center gap-5">
      <LabelForm
        className="text-left w-full text-md"
        titleLabel={textTranslated}
        htmlFor={htmlFor}
      />
      <Input className="h-[35px] flex-1 text-[15px] leading-none" {...props} />
      {error && <p className="text-accent-red text-xs">{error.message}</p>}
    </div>
  );
};

export default FormTextInput;
