export default function Gallery({ images }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {images.map((img) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          width={img.width ?? 1600}
          height={img.height ?? 900}
          loading="lazy"
          decoding="async"
          className="cover aspect-[3/2] w-full rounded-2xl border border-[var(--border)] object-cover object-top"
        />
      ))}
    </div>
  )
}
