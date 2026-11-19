import type { ReactNode } from 'react';
import { MenuItem, Stack, TextField, Typography } from '@mui/material';

// Label above the field, matching the filter panel style.
export function LabeledField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack spacing={0.5} sx={{ minWidth: 0 }}>
      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        {label}
      </Typography>
      {children}
    </Stack>
  );
}

export function ReadOnlyField({ label, value }: { label: string; value: string }) {
  return (
    <LabeledField label={label}>
      <Typography variant="body2" sx={{ wordBreak: 'break-word', minHeight: 40, display: 'flex', alignItems: 'center' }}>
        {value}
      </Typography>
    </LabeledField>
  );
}

// Empty input saves as null.
export function TextEntryField({
  label,
  value,
  onChange,
  multiline = false,
}: {
  label: string;
  value: string | null;
  onChange: (next: string | null) => void;
  multiline?: boolean;
}) {
  return (
    <LabeledField label={label}>
      <TextField
        size="small"
        fullWidth
        multiline={multiline}
        minRows={multiline ? 3 : undefined}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value === '' ? null : e.target.value)}
      />
    </LabeledField>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (next: T) => void;
}) {
  return (
    <LabeledField label={label}>
      <TextField
        select
        size="small"
        fullWidth
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
    </LabeledField>
  );
}

// Boolean stored as true/false, shown as two labelled choices.
export function BooleanSelectField({
  label,
  value,
  onChange,
  trueLabel = 'Yes',
  falseLabel = 'No',
}: {
  label: string;
  value: boolean;
  onChange: (next: boolean) => void;
  trueLabel?: string;
  falseLabel?: string;
}) {
  return (
    <SelectField<'true' | 'false'>
      label={label}
      value={value ? 'true' : 'false'}
      options={[
        { value: 'true', label: trueLabel },
        { value: 'false', label: falseLabel },
      ]}
      onChange={(next) => onChange(next === 'true')}
    />
  );
}
