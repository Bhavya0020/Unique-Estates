import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
export const metadata = {
  title: "Privacy Policy | Unique Estates",
  description: "How Unique Estates handles your information.",
};
export default function Page() {
  return (
    <>
      <PageHeading>
        <div className="eyebrow">Legal</div>
        <h1>Privacy policy</h1>
      </PageHeading>
      <section className="section on-light">
        <div className="wrap legal">
          <p>
            This policy explains how Unique Estates handles information when you
            use unique-estates.pages.dev.
          </p>
          <h2>Information you share</h2>
          <p>
            This website does not store your enquiries. When you use the enquiry
            form, your details go into a WhatsApp message that you choose to
            send. If you call or message us, we receive the details you share
            and use them only to respond to you.
          </p>
          <h2>Third-party services</h2>
          <p>
            Videos are provided by YouTube and the map by Google Maps. Contact
            links open WhatsApp, Instagram and YouTube. These services may set
            cookies or collect data under their own privacy policies. Videos
            load only when you press play.
          </p>
          <h2>Sharing</h2>
          <p>We do not sell your personal information.</p>
          <h2>Contact</h2>
          <p>
            For privacy questions, call 96541 37185 or write to us at Shop No-1,
            E/199, C-4, Janakpuri, opposite Janak Nursing Home, New Delhi, Delhi
            110058.
          </p>
        </div>
      </section>
    </>
  );
}
