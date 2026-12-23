import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
export const metadata = {
  title: "About Unique Estates | Janakpuri",
  description:
    "Unique Estates helps you rent, let, buy and sell residential and commercial properties in West Delhi from its office in Janakpuri.",
};
export default function Page() {
  return (
    <>
      <PageHeading>
        <div className="eyebrow">About us</div>
        <h1>
          About <em>Unique Estates</em>
        </h1>
        <p>A real estate office in Janakpuri, New Delhi.</p>
      </PageHeading>
      <section className="section on-light">
        <div className="wrap split">
          <div className="frame rv">
            <img
              src="/img/office.jpg"
              alt="The Unique Estates office"
              loading="lazy"
            />
          </div>
          <div className="rv" style={{ "--d": "120ms" } as React.CSSProperties}>
            <div className="eyebrow">Siddharth &middot; Unique Estates</div>
            <h2>
              One team, <em>start to finish</em>
            </h2>
            <p className="lead">
              At Unique Estates you deal with Siddharth. He shows you
              properties, keeps in touch along the way, and sees the agreement
              through. Owners who are away can leave their property in his
              hands. Call or WhatsApp on 96541 37185, or visit the office in
              Janakpuri.
            </p>
            <ul className="ticks">
              <li>Rated 5.0 from 42 Google reviews</li>
              <li>Residential and commercial sales and rentals</li>
              <li>Builder collaborations for residential redevelopment</li>
              <li>Office in Janakpuri</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section sand on-light">
        <div className="wrap">
          <div className="head rv">
            <div className="eyebrow">Where we work</div>
            <h2>
              Areas <em>we serve</em>
            </h2>
          </div>
          <div className="loc-grid">
            <div className="loc rv">
              <h3>Where we work</h3>
              <ul className="chips">
                <li>Janakpuri</li>
                <li>West Delhi</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section deep cta center">
        <div
          className="hero-bg"
          style={
            { backgroundImage: "url('/img/tower.jpg')" } as React.CSSProperties
          }
        ></div>
        <div className="wrap rv">
          <h2>
            Let's find the <em>right property</em> for you
          </h2>
          <p className="lead">
            Tell us what you are looking for. We will take it from there.
          </p>
          <div className="btns">
            <Button asChild variant="default">
              <a
                href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20enquire%20about%20a%20property."
                target="_blank"
                rel="noopener"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a16 16 0 0 1-1.8-.7c-3.1-1.3-5.1-4.5-5.3-4.7-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z" />
                </svg>
                Schedule consultation
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="tel:+919654137185">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                </svg>
                Call 96541 37185
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
