import { Input } from '@/domains/ui/components/input/input';
import LabelForm from '@/domains/ui/components/label-form/label-form';

const FormNumberInput = ({
  step,
  htmlFor,
  titleLabel,
  ...props
}: {
  step?: string;
  titleLabel: string;
  htmlFor: string;
}) => {
  return (
    <div className="mb-[15px] flex flex-col items-center gap-5">
      <LabelForm
        className="text-right text-[15px]"
        titleLabel={titleLabel}
        htmlFor={htmlFor}
      />
      <Input
        className="h-[35px] flex-1 text-[15px] leading-none"
        type="number"
        step={step}
        {...props}
      />
    </div>
  );
};

export default FormNumberInput;
