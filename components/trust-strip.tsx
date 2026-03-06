function DeliveryIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      viewBox="0 0 24 24"
      width="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M3 7.25h11.5v7H3zM14.5 9h3.4l2.1 2.3v2.95h-5.5zM7.5 17.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm10 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.3"
      />
    </svg>
  );
}

function ReturnsIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      viewBox="0 0 24 24"
      width="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.2 9.3L4.5 12l2.7 2.7M4.9 12H12a5.1 5.1 0 015.1 5.1V18"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.3"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      viewBox="0 0 24 24"
      width="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 3.7l6 2.6v5.7c0 3.7-2.4 7-6 8.2-3.6-1.2-6-4.5-6-8.2V6.3l6-2.6zM9.2 12.1l1.9 1.9 3.8-3.8"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.3"
      />
    </svg>
  );
}

function RulerIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="20"
      viewBox="0 0 24 24"
      width="20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.1 5.1h13.8v13.8H5.1zM8.2 8.2v2.2M10.8 8.2v1.3M13.3 8.2v2.2M15.8 8.2v1.3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.3"
      />
    </svg>
  );
}

const trustItems = [
  {
    title: "Free shipping over $75",
    description: "U.S. standard shipping on qualifying orders.",
    iconLabel: "Delivery truck icon",
    Icon: DeliveryIcon,
  },
  {
    title: "Easy returns",
    description: "Simple return flow within 30 days.",
    iconLabel: "Returns icon",
    Icon: ReturnsIcon,
  },
  {
    title: "Secure checkout",
    description: "Encrypted payment and customer data.",
    iconLabel: "Security shield icon",
    Icon: ShieldIcon,
  },
  {
    title: "Size guide",
    description: "Fit notes available on every product page.",
    iconLabel: "Ruler icon",
    Icon: RulerIcon,
  },
] as const;

export function TrustStrip() {
  return (
    <section
      aria-labelledby="trust-strip-title"
      className="rounded-[1.6rem] border border-[var(--border)] bg-[#f8f7f3] p-3.5 md:p-4"
    >
      <h2 className="sr-only" id="trust-strip-title">
        Shopping assurances
      </h2>
      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {trustItems.map(({ title, description, iconLabel, Icon }) => (
          <li
            className="rounded-[1rem] border border-[var(--border)]/75 bg-white px-3.5 py-3"
            key={title}
          >
            <div className="flex items-start gap-2.5">
              <span
                aria-label={iconLabel}
                className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]"
                role="img"
              >
                <Icon />
              </span>
              <div>
                <p className="text-sm font-medium leading-tight">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink)]/68">
                  {description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
