import { Phone, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import { Enquiry } from "@/components/enquiry";
import { PageHeading } from "@/components/page-heading";
export const metadata = {
  title: "Contact Unique Estates | Janakpuri",
  description:
    "Call or WhatsApp 96541 37185, or visit our office in Janakpuri.",
};
export default function Page() {
  return (
    <>
      <PageHeading>
        <div className="eyebrow">Contact</div>
        <h1>
          Let's talk about <em>your next home</em>
        </h1>
        <p>Call, WhatsApp or visit our office in Janakpuri.</p>
      </PageHeading>
      <section className="section on-light">
        <div className="wrap contact">
          <section className="cinfo rv" aria-label="Contact details">
            <div className="contact-person">
              <h2>Speak with Siddharth</h2>
              <a className="contact-number" href="tel:+919654137185">
                +91 96541 37185
              </a>
              <div className="contact-actions">
                <a href="tel:+919654137185">
                  <Phone size={17} />
                  Call us
                </a>
                <a
                  href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20talk%20to%20Siddharth%20about%20a%20property."
                  target="_blank"
                  rel="noopener"
                >
                  <MessageCircle size={19} />
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="contact-office">
              <h2>Visit our office</h2>
              <address>
                Shop No. 1, E/199, C-4, Janakpuri
                <br />
                Opposite Janak Nursing Home
                <br />
                New Delhi, Delhi 110058
              </address>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Unique%20Estates%2C%20Shop%20No-1%2C%20E%2F199%2C%20C-4%2C%20Janakpuri%2C%20opposite%20Janak%20Nursing%20Home%2C%20New%20Delhi%2C%20Delhi%20110058"
                target="_blank"
                rel="noopener"
              >
                <MapPin size={17} />
                Get directions
                <ArrowUpRight size={16} />
              </a>
            </div>
          </section>
          <Enquiry />
        </div>
      </section>
      <section className="section sand on-light">
        <div className="wrap">
          <div className="head rv">
            <div className="eyebrow">Our office</div>
            <h2>
              Come and <em>meet us</em>
            </h2>
            <p className="lead">Our office is in Janakpuri.</p>
          </div>
          <div className="office">
            <figure className="rv">
              <img
                src="/img/office.jpg"
                width={1220}
                height={650}
                alt="The Unique Estates office"
                loading="lazy"
              />
              <figcaption>Our office</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <iframe
        className="map"
        title="Unique Estates office location"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps?q=Unique%20Estates%2C%20Shop%20No-1%2C%20E%2F199%2C%20C-4%2C%20Janakpuri%2C%20opposite%20Janak%20Nursing%20Home%2C%20New%20Delhi%2C%20Delhi%20110058&output=embed"
      ></iframe>
    </>
  );
}
