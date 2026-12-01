import LabelForm from '@/domains/ui/components/label-form/label-form';
import { Textarea } from '@/domains/ui/components/textarea/textarea';

const FormTextAreaInput = ({
  htmlFor,
  titleLabel,
  ...props
}: {
  htmlFor: string;
  titleLabel: string;
}) => {
  return (
    <div className="mb-[15px] flex flex-col items-center gap-5">
      <LabelForm
        className="text-left w-full text-md"
        titleLabel={titleLabel}
        htmlFor={htmlFor}
      />
      <Textarea
        className="h-[35px] flex-1 text-[15px] leading-none"
        {...props}
      />
    </div>
  );
};

export default FormTextAreaInput;
