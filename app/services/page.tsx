import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
export const metadata = {
  title: "Services | Unique Estates, Janakpuri",
  description:
    "Renting, letting, buying and selling property in Janakpuri and West Delhi.",
};
export default function Page() {
  return (
    <>
      <PageHeading>
        <div className="eyebrow">Our services</div>
        <h1>
          Everything your property needs, <em>in one place</em>
        </h1>
        <p>
          Property in Janakpuri and West Delhi, handled from start to finish.
        </p>
      </PageHeading>
      <section className="section on-light">
        <div className="wrap">
          <div className="head rv">
            <div className="eyebrow">Core services</div>
            <h2>
              Rent, let, buy, <em>sell</em>
            </h2>
          </div>
          <div className="svc-grid rv">
            <article className="svc">
              <span className="num">01</span>
              <h3>Rent a home</h3>
              <p>
                Flats and floors on rent in Janakpuri and around. Share your
                budget and we line up visits.
              </p>
              <a
                className="link"
                href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20talk%20to%20Siddharth%20about%20a%20property."
                target="_blank"
                rel="noopener"
              >
                Enquire
              </a>
            </article>
            <article className="svc">
              <span className="num">02</span>
              <h3>Let out yours</h3>
              <p>
                Find a reliable tenant and get the agreement done, even when you
                are out of town.
              </p>
              <a
                className="link"
                href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20talk%20to%20Siddharth%20about%20a%20property."
                target="_blank"
                rel="noopener"
              >
                Enquire
              </a>
            </article>
            <article className="svc">
              <span className="num">03</span>
              <h3>Buy a home</h3>
              <p>
                A home that fits your family and your budget, with help through
                every step.
              </p>
              <a
                className="link"
                href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20talk%20to%20Siddharth%20about%20a%20property."
                target="_blank"
                rel="noopener"
              >
                Enquire
              </a>
            </article>
            <article className="svc">
              <span className="num">04</span>
              <h3>Sell a property</h3>
              <p>Put your property in front of serious buyers in West Delhi.</p>
              <a
                className="link"
                href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20talk%20to%20Siddharth%20about%20a%20property."
                target="_blank"
                rel="noopener"
              >
                Enquire
              </a>
            </article>
            <article className="svc">
              <span className="num">05</span>
              <h3>Renovation and interiors</h3>
              <p>
                Renovation and interior work for your home, as offered at our
                office.
              </p>
              <a
                className="link"
                href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20talk%20to%20Siddharth%20about%20a%20property."
                target="_blank"
                rel="noopener"
              >
                Enquire
              </a>
            </article>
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
            Your next address starts with <em>a conversation</em>
          </h2>
          <p className="lead">
            Tell us what you are looking for. We will take it from there.
          </p>
          <div className="btns">
            <Button asChild variant="default">
              <a
                href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20talk%20to%20Siddharth%20about%20a%20property."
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
