import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { site } from "@/config/site";

export function ContactAside() {
  return (
    <aside className="space-y-6">
      <div className="rounded-2xl bg-surface p-6">
        <h2 className="text-lg font-semibold text-ink">Talk to us directly</h2>
        <ul className="mt-5 space-y-4 text-sm">
          <li>
            <a
              href={site.contact.phoneHref}
              className="flex items-start gap-3 text-ink hover:text-primary-strong"
            >
              <Phone aria-hidden="true" className="mt-0.5 h-5 w-5 text-primary-strong" />
              <span>
                <span className="block font-medium">Phone</span>
                {site.contact.phone}
              </span>
            </a>
          </li>
          <li>
            <a
              href={`mailto:${site.contact.email}`}
              className="flex items-start gap-3 text-ink hover:text-primary-strong"
            >
              <Mail aria-hidden="true" className="mt-0.5 h-5 w-5 text-primary-strong" />
              <span>
                <span className="block font-medium">Email</span>
                {site.contact.email}
              </span>
            </a>
          </li>
          <li className="flex items-start gap-3 text-ink">
            <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 text-primary-strong" />
            <span>
              <span className="block font-medium">Address</span>
              {site.contact.addressLines.map((line) => (
                <span key={line} className="block text-muted">
                  {line}
                </span>
              ))}
            </span>
          </li>
          <li className="flex items-start gap-3 text-ink">
            <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 text-primary-strong" />
            <span>
              <span className="block font-medium">Hours</span>
              <span className="text-muted">{site.contact.hours}</span>
            </span>
          </li>
        </ul>
      </div>
      <div className="overflow-hidden rounded-2xl border border-black/5 bg-surface">
        {site.contact.mapEmbedUrl ? (
          <iframe
            title="Office location"
            src={site.contact.mapEmbedUrl}
            className="h-64 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="flex h-64 flex-col items-center justify-center px-6 text-center">
            <MapPin aria-hidden="true" className="h-8 w-8 text-primary-strong" />
            <p className="mt-3 font-semibold text-ink">Map placeholder</p>
            <p className="mt-1 text-sm text-muted">
              {site.contact.addressLines.join(", ")}
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
