import LabelForm from '@/domains/ui/components/label-form/label-form';
import { SelectFiltersProps } from '@/models/movie/movie';

const SelectFilters = ({
  onChange,
  filters,
  filterKey,
  displayedOptionValues,
  titleLabel,
  isClearing = false,
}: SelectFiltersProps) => {
  const selectValue = isClearing
    ? ''
    : ((filterKey && filters?.[filterKey]?.toString()) ?? '');

  return (
    <div className="flex flex-col gap-2 md:w-64">
      <LabelForm
        titleLabel={titleLabel}
        className="hidden"
        htmlFor={titleLabel}
      />
      <select
        aria-label={titleLabel}
        onChange={onChange}
        value={selectValue}
        className="bg-surface-raised border border-input text-on-surface-raised text-sm rounded-lg block w-full p-2.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {displayedOptionValues}
      </select>
    </div>
  );
};

export default SelectFilters;
