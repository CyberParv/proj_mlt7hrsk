export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-lg border border-border/60 bg-card">
      <iframe
        title="La Dolce Vita Location"
        src="https://maps.google.com/maps?q=247%20Mulberry%20Street%20Little%20Italy%20NY%2010012&t=&z=13&ie=UTF8&iwloc=&output=embed"
        className="h-72 w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
