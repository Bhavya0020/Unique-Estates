import { Button } from "@/components/ui/button";
export const metadata = {
  title: "Unique Estates | Homes to Rent, Buy & Sell in Janakpuri",
  description:
    "Rent, buy or sell a home in Janakpuri and West Delhi with Unique Estates. Rated 5.0 from 42 Google reviews.",
};
function Hero() {
  return (
    <section className="ux-hero">
      <div className="lx-grid">
        <div className="lx-txt">
          <div className="lx-kick">Unique Estates &middot; Janakpuri</div>
          <h1>
            Homes in Janakpuri, <em>found with care</em>
          </h1>
          <p className="lead">
            Homes to rent, buy and sell in Janakpuri and West Delhi. Deal
            directly with Siddharth, from the first visit to the signed
            agreement.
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
                WhatsApp Siddharth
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
                96541 37185
              </a>
            </Button>
          </div>
        </div>
        <div className="lx-img">
          <img
            src="/img/tower.jpg"
            alt="Apartment building"
            fetchPriority="high"
          />
          <div className="lx-rate">
            <b>5.0</b>
            <span>
              <i>&#9733;&#9733;&#9733;&#9733;&#9733;</i>from 42 reviews
              <br />
              on Google
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
function Highlights() {
  return (
    <section className="lx-bar" aria-label="Unique Estates at a glance">
      <div>
        <b>5.0</b>
        <small>Google rating</small>
      </div>
      <div>
        <b>42</b>
        <small>Google reviews</small>
      </div>
      <div>
        <b>C-4</b>
        <small>Our office</small>
      </div>
      <div>
        <b>
          <em>Rent, Let, Buy</em>
        </b>
        <small>Under one roof</small>
      </div>
    </section>
  );
}
function Services() {
  return (
    <section className="section on-light">
      <div className="wrap">
        <div className="head rv">
          <div className="eyebrow">How can we help?</div>
          <h2>
            What are you <em>looking for?</em>
          </h2>
        </div>
        <div className="lx-rows rv">
          <a
            className="lx-row"
            href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'm%20looking%20for%20a%20home%20on%20rent."
            target="_blank"
            rel="noopener"
          >
            <span className="n">01</span>
            <h3>Rent a home</h3>
            <p>
              Flats and floors on rent in Janakpuri and around. Share your
              budget and we line up visits.
            </p>
            <span className="go">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a16 16 0 0 1-1.8-.7c-3.1-1.3-5.1-4.5-5.3-4.7-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z" />
              </svg>
              Ask on WhatsApp
            </span>
          </a>
          <a
            className="lx-row"
            href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20rent%20out%20my%20property."
            target="_blank"
            rel="noopener"
          >
            <span className="n">02</span>
            <h3>Let out yours</h3>
            <p>
              Find a reliable tenant and get the agreement done, even when you
              are out of town.
            </p>
            <span className="go">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a16 16 0 0 1-1.8-.7c-3.1-1.3-5.1-4.5-5.3-4.7-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z" />
              </svg>
              Ask on WhatsApp
            </span>
          </a>
          <a
            className="lx-row"
            href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'm%20looking%20to%20buy%20a%20home."
            target="_blank"
            rel="noopener"
          >
            <span className="n">03</span>
            <h3>Buy a home</h3>
            <p>
              A home that fits your family and your budget, with help through
              every step.
            </p>
            <span className="go">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a16 16 0 0 1-1.8-.7c-3.1-1.3-5.1-4.5-5.3-4.7-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z" />
              </svg>
              Ask on WhatsApp
            </span>
          </a>
          <a
            className="lx-row"
            href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20sell%20my%20property."
            target="_blank"
            rel="noopener"
          >
            <span className="n">04</span>
            <h3>Sell a property</h3>
            <p>Put your property in front of serious buyers in West Delhi.</p>
            <span className="go">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a16 16 0 0 1-1.8-.7c-3.1-1.3-5.1-4.5-5.3-4.7-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z" />
              </svg>
              Ask on WhatsApp
            </span>
          </a>
          <a
            className="lx-row"
            href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20know%20about%20renovation%20and%20interiors."
            target="_blank"
            rel="noopener"
          >
            <span className="n">05</span>
            <h3>Renovation and interiors</h3>
            <p>
              Renovation and interior work for your home, as offered at our
              office.
            </p>
            <span className="go">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a16 16 0 0 1-1.8-.7c-3.1-1.3-5.1-4.5-5.3-4.7-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z" />
              </svg>
              Ask on WhatsApp
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
function Office() {
  return (
    <section className="section deep">
      <div className="wrap lx-person">
        <figure className="lx-frame ux-office rv">
          <img
            src="/img/office.jpg"
            alt="The Unique Estates office"
            loading="lazy"
          />
          <figcaption>Our office, C-4</figcaption>
        </figure>
        <div className="rv" style={{ "--d": "120ms" } as React.CSSProperties}>
          <div className="eyebrow">Ask for Siddharth</div>
          <h2>
            One person, <em>start to finish</em>
          </h2>
          <p className="lead">
            At Unique Estates you deal with Siddharth. He shows you the homes,
            keeps in touch along the way, and sees the agreement through. Owners
            who are away can leave their property in his hands.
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
                WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href="https://maps.app.goo.gl/q3pvHwMwtDZq8oGW8"
                target="_blank"
                rel="noopener"
              >
                Visit the office
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
function FeaturedHomes() {
  return (
    <section className="section on-light">
      <div className="wrap">
        <div className="head center rv">
          <div className="eyebrow">The homes we deal in</div>
          <h2>
            Space for <em>every stage</em> of life
          </h2>
          <p className="lead">
            Flats and floors for families, couples and working professionals.
            WhatsApp us for what is available this week.
          </p>
        </div>
        <div className="lx-mosaic rv">
          <figure>
            <img
              src="/img/grand-living.jpg"
              alt="Living spaces"
              loading="lazy"
            />
            <figcaption>Living spaces</figcaption>
          </figure>
          <figure>
            <img src="/img/dining.jpg" alt="Dining" loading="lazy" />
            <figcaption>Dining</figcaption>
          </figure>
          <figure>
            <img src="/img/bedroom.jpg" alt="Bedrooms" loading="lazy" />
            <figcaption>Bedrooms</figcaption>
          </figure>
          <figure>
            <img src="/img/lounge.jpg" alt="Lounge" loading="lazy" />
            <figcaption>Lounge</figcaption>
          </figure>
        </div>
        <div
          className="btns"
          style={{ justifyContent: "center" } as React.CSSProperties}
        >
          <Button asChild variant="outline">
            <a href="/gallery">See more</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
function Process() {
  return (
    <section className="section dark">
      <div className="wrap">
        <div className="head rv">
          <div className="eyebrow">How it works</div>
          <h2>
            Three <em>simple</em> steps
          </h2>
        </div>
        <ol className="lx-steps rv">
          <li>
            <h3>Tell us</h3>
            <p>
              Call or WhatsApp with your budget, size and the area you want.
            </p>
          </li>
          <li>
            <h3>See homes</h3>
            <p>We shortlist what fits and take you to see it in person.</p>
          </li>
          <li>
            <h3>Move in</h3>
            <p>Agree the deal and we see the paperwork through to the end.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
function Visit() {
  return (
    <section className="section sand on-light">
      <div className="wrap lx-two">
        <div className="lx-card rv">
          <div className="lx-big">5.0</div>
          <p className="stars" aria-hidden="true">
            &#9733;&#9733;&#9733;&#9733;&#9733;
          </p>
          <h2>
            From <em>42 reviews</em> on Google
          </h2>
          <p>Read what clients say about us on our Google listing.</p>
          <div className="btns">
            <Button asChild variant="outline">
              <a
                href="https://maps.app.goo.gl/q3pvHwMwtDZq8oGW8"
                target="_blank"
                rel="noopener"
              >
                Read Google reviews
              </a>
            </Button>
          </div>
        </div>
        <div
          className="lx-card ink rv"
          style={{ "--d": "120ms" } as React.CSSProperties}
        >
          <div className="eyebrow">Visit the office</div>
          <h2>
            C-4 <em>Janakpuri</em>
          </h2>
          <p>
            Shop No-1, E/199, C-4, Janakpuri, opposite Janak Nursing Home, New
            Delhi, Delhi 110058
          </p>
          <div className="btns">
            <Button asChild variant="default">
              <a
                href="https://maps.app.goo.gl/q3pvHwMwtDZq8oGW8"
                target="_blank"
                rel="noopener"
              >
                Get directions
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
function CallToAction() {
  return (
    <section className="section deep cta center">
      <div
        className="hero-bg"
        style={
          { backgroundImage: "url('/img/tower.jpg')" } as React.CSSProperties
        }
      ></div>
      <div className="wrap rv">
        <h2>
          Your next address starts with <em>one message</em>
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
  );
}
export default function Page() {
  return (
    <>
      <Hero />
      <Highlights />
      <Services />
      <Office />
      <FeaturedHomes />
      <Process />
      <Visit />
      <CallToAction />
    </>
  );
}
