const widths = [480, 900, 1400, 2200];

export default function ResponsiveImage({
  name,
  alt,
  className = "",
  sizes = "100vw",
  eager = false,
  availableWidths = widths,
  width = 1400,
  height = 933,
}) {
  const largest = availableWidths[availableWidths.length - 1];
  const srcSet = availableWidths
    .map((imageWidth) => `/images/${name}-${imageWidth}.webp ${imageWidth}w`)
    .join(", ");

  return (
    <img
      src={`/images/${name}-${largest}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding={eager ? "sync" : "async"}
    />
  );
}
