export default function LinkIcon({ kind }: { kind: "internal" | "external" }) {
  return (
    <svg
      aria-hidden="true"
      className="ml-1 inline-block size-4 shrink-0"
      fill="none"
      focusable="false"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      {kind === "internal" ? (
        <path d="M4 2.5h5l3 3v8H4zM9 2.5v3h3M6 8h4m-4 2.5h4" />
      ) : (
        <path d="M6 6h7v7H6zM3 10V3h7" />
      )}
    </svg>
  );
}
