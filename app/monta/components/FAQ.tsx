interface FAQItem {
  q: string;
  a: string;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
}

export default function FAQ({ items, title = "Preguntas frecuentes" }: FAQProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section aria-labelledby="faq-heading" className="mt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <h2 id="faq-heading" className="text-2xl font-bold text-stone-100 mb-8">
        {title}
      </h2>
      <dl className="space-y-4">
        {items.map((item, i) => (
          <div key={i} className="bg-stone-900/60 border border-stone-800 rounded-xl p-6">
            <dt className="font-semibold text-stone-100 text-[15px] leading-snug">{item.q}</dt>
            <dd className="mt-2 text-sm text-stone-400 leading-relaxed">{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
