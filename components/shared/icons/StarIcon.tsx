type StarIconProps = {
  className?: string;
};

export const StarIcon = ({ className }: StarIconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    height="12"
    viewBox="0 0 12 12"
    width="12"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M6 0.75 7.35 4.2l3.65.35-2.77 2.4.83 3.55L6 8.7 2.94 10.5l.83-3.55L1 4.55l3.65-.35L6 .75Z" />
  </svg>
);
