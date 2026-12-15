import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
export const metadata = {
  title: "Terms & Conditions | Unique Estates",
  description: "Terms for using the Unique Estates website.",
};
export default function Page() {
  return (
    <>
      <PageHeading>
        <div className="eyebrow">Legal</div>
        <h1>Terms &amp; conditions</h1>
      </PageHeading>
      <section className="section on-light">
        <div className="wrap legal">
          <p>By using unique-estates.pages.dev, you agree to these terms.</p>
          <h2>Information on this website</h2>
          <p>
            Content on this website is for general information. Property
            details, sizes and availability can change, and should be confirmed
            with us before you make any decision.
          </p>
          <h2>No offer or advice</h2>
          <p>
            Nothing on this website is a binding offer, or legal or financial
            advice. Any transaction is governed by its own written agreement.
          </p>
          <h2>Images and videos</h2>
          <p>
            Some images are illustrative and may not show a specific property.
            Website content belongs to Unique Estates and may not be reused
            without permission.
          </p>
          <h2>External links</h2>
          <p>
            We are not responsible for the content of third-party websites
            linked from this site.
          </p>
          <h2>Contact</h2>
          <p>Questions about these terms? Call 96541 37185.</p>
        </div>
      </section>
    </>
  );
}
