/**
 * Shared styles for form fields.
 * Colors, border and focus ring come from the Épuré design tokens
 * applied by the base Input / Textarea components (WCAG 1.4.11, 2.4.7).
 */
export const FORM_FIELD_CLASS = 'w-full text-[15px]';

export const FORM_LABEL_CLASS = 'text-left w-full text-md';

export const FORM_ERROR_CLASS = 'w-full text-left text-accent-red text-xs';

/** id of the error message linked to a field through aria-describedby */
export const fieldErrorId = (fieldId: string) => `${fieldId}-error`;
