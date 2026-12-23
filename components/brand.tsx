/** Display the supplied opaque artwork over navy without its pale canvas. */
export function Brand({ stacked = false }: { stacked?: boolean }) {
  const id = stacked ? "footer-gold" : "header-gold";
  return (
    <a href="/" className="estate-brand" aria-label="Unique Estates home">
      <svg aria-hidden="true" viewBox="550 80 475 360" width="64" height="49">
        <defs>
          <filter
            id={id}
            colorInterpolationFilters="sRGB"
            x="0"
            y="0"
            width="100%"
            height="100%"
          >
            {/* Gold differs from the neutral background by its red-blue contrast. */}
            <feColorMatrix
              values="0 0 0 0 .91
                                   0 0 0 0 .79
                                   0 0 0 0 .59
                                   4 0 -4 0 -.05"
            />
          </filter>
        </defs>
        <image
          href="/unique-estates.png"
          width="1600"
          height="800"
          filter={`url(#${id})`}
        />
      </svg>
      <span>
        Unique Estates<small>Build Well</small>
      </span>
    </a>
  );
}
