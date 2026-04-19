type CartArrowIconProps = {
  className?: string;
};

/** Shopping cart (Lucide-style silhouette), 20×20 — viewBox 24 for stroke alignment. */
export const CartArrowIcon = ({ className }: CartArrowIconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="20"
    viewBox="0 0 24 24"
    width="20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M2.05 3.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
    <circle cx="8" cy="21" fill="currentColor" r="1.25" />
    <circle cx="19" cy="21" fill="currentColor" r="1.25" />
  </svg>
);
