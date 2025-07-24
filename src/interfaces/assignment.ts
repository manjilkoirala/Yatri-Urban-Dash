/* eslint-disable no-unused-vars */

export interface Option {
  id: string;
}

export interface AssignmentCardProps<
  TPrimary extends Option,
  TSecondary extends Option,
> {
  title: string;
  primaryLabel: string;
  secondaryLabel: string;
  primaryOptions: TPrimary[];
  secondaryOptions: TSecondary[];
  getPrimaryDisplay: (item: TPrimary) => string;
  getSecondaryDisplay: (item: TSecondary) => string;
  primaryInfoComponent: (item: TPrimary) => React.ReactNode;
  secondaryInfoComponent: (item: TSecondary) => React.ReactNode;
  AssignmentStatusComponent?: (props: {
    selectedPrimary: TPrimary | null;
    selectedSecondary: TSecondary | null;
  }) => React.ReactNode;
}
