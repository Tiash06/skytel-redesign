import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

export interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
  required?: boolean;
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, required, indeterminate, id, ...props }, ref) => {
    const checkboxId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex items-start gap-3">
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          className={cn('checkbox', className)}
          aria-required={required}
          aria-describedby={description ? `${checkboxId}-desc` : undefined}
          {...props}
        />
        {(label || description) && (
          <div className="flex flex-col gap-1">
            {label && (
              <label htmlFor={checkboxId} className="text-sm font-medium text-fg cursor-pointer">
                {label}
              </label>
            )}
            {description && (
              <p id={`${checkboxId}-desc`} className="text-xs text-fg-muted">
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export interface RadioGroupProps {
  label?: string;
  required?: boolean;
  options: Array<{ value: string; label: string; description?: string }>;
  value?: string;
  onChange?: (value: string) => void;
  name: string;
  error?: string;
  hint?: string;
  direction?: 'vertical' | 'horizontal';
}

export function RadioGroup({
  label,
  required,
  options,
  value,
  onChange,
  name,
  error,
  hint,
  direction = 'vertical',
}: RadioGroupProps) {
  const groupId = name;

  return (
    <fieldset className="form-field" role="radiogroup" aria-labelledby={label ? `${groupId}-label` : undefined} aria-describedby={error ? `${groupId}-error` : hint ? `${groupId}-hint` : undefined} aria-invalid={!!error} aria-required={required}>
      {label && (
        <legend id={`${groupId}-label`} className={cn('form-label', required && 'form-label-required')}>
          {label}
        </legend>
      )}
      <div className={cn('flex gap-4', direction === 'horizontal' ? 'flex-wrap' : 'flex-col')}>
        {options.map((option) => (
          <label key={option.value} className="flex items-start gap-2 cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange?.(option.value)}
              className="radio mt-1"
              aria-describedby={option.description ? `${groupId}-${option.value}-desc` : undefined}
            />
            <div>
              <span className="text-sm font-medium text-fg">{option.label}</span>
              {option.description && (
                <p id={`${groupId}-${option.value}-desc`} className="text-xs text-fg-muted">
                  {option.description}
                </p>
              )}
            </div>
          </label>
        ))}
      </div>
      {error && <p id={`${groupId}-error`} className="form-error" role="alert">{error}</p>}
      {hint && !error && <p id={`${groupId}-hint`} className="form-hint">{hint}</p>}
    </fieldset>
  );
}

export interface SwitchProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
  required?: boolean;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, label, description, required, id, ...props }, ref) => {
    const switchId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex items-start gap-3">
        <input
          ref={ref}
          type="checkbox"
          id={switchId}
          role="switch"
          className={cn('switch', className)}
          aria-required={required}
          aria-describedby={description ? `${switchId}-desc` : undefined}
          {...props}
        />
        {(label || description) && (
          <div className="flex flex-col gap-1">
            {label && (
              <label htmlFor={switchId} className="text-sm font-medium text-fg cursor-pointer">
                {label}
              </label>
            )}
            {description && (
              <p id={`${switchId}-desc`} className="text-xs text-fg-muted">
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Switch.displayName = 'Switch';