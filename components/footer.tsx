import Image from "next/image";
import { Button } from "@/components/ui/button";
export function Footer() {
  return (
    <>
      <footer className="foot">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <a className="brand" href="/">
                <Image
                  className="logo"
                  src="/emblem.png"
                  width={96}
                  height={96}
                  alt=""
                />
                <span>
                  <b>Unique Estates</b>
                  <small>Janakpuri, New Delhi</small>
                </span>
              </a>
              <p>
                Residential and commercial sales, rentals and builder
                collaborations in Janakpuri and West Delhi.
              </p>
            </div>
            <div>
              <h3>Explore</h3>
              <ul>
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/about">About</a>
                </li>
                <li>
                  <a href="/services">Services</a>
                </li>
                <li>
                  <a href="/gallery">Gallery</a>
                </li>
                <li>
                  <a href="/reviews">Reviews</a>
                </li>
                <li>
                  <a href="/contact">Contact</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Reach us</h3>
              <ul>
                <li>
                  <a href="tel:+919654137185">96541 37185</a>
                </li>
                <li>
                  <a
                    href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20enquire%20about%20a%20property."
                    target="_blank"
                    rel="noopener"
                  >
                    WhatsApp
                  </a>
                </li>

                <li>
                  Shop No-1, E/199, C-4, Janakpuri, opposite Janak Nursing Home,
                  New Delhi, Delhi 110058
                </li>
              </ul>
            </div>
          </div>
          <div className="foot-end">
            <span>&#169; 2026 Unique Estates. All rights reserved.</span>
            <span>
              <a href="/privacy-policy">Privacy policy</a> &nbsp;&#183;&nbsp;{" "}
              <a href="/terms">Terms &amp; conditions</a>
            </span>
          </div>
        </div>
      </footer>
      <a
        className="fab"
        href="https://wa.me/919654137185?text=Hello%20Unique%20Estates%2C%20I'd%20like%20to%20enquire%20about%20a%20property."
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a16 16 0 0 1-1.8-.7c-3.1-1.3-5.1-4.5-5.3-4.7-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z" />
        </svg>
      </a>
    </>
  );
}
