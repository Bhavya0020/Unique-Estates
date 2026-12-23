"use client";
import { services } from "@/lib/services";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
export function Enquiry() {
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = ["Hello Unique Estates, I would like to enquire."];
    for (const [field, label] of Object.entries({
      name: "Name",
      need: "Interested in",
      propertyType: "Property type",
      area: "Preferred location",
      message: "Details",
    })) {
      if (data.get(field)) lines.push(label + ": " + data.get(field));
    }
    window.open(
      "https://wa.me/919654137185?text=" + encodeURIComponent(lines.join("\n")),
      "_blank",
      "noopener",
    );
  }
  return (
    <form
      onSubmit={submit}
      className="form rv"
      id="enquiry"
      style={{ "--d": "120ms" } as React.CSSProperties}
    >
      <h2>Send an enquiry</h2>
      <p>This opens WhatsApp with your message ready to send.</p>
      <label className="field">
        <span>Your name</span>
        <Input name="name" required autoComplete="name" />
      </label>
      <label className="field">
        <span>Interested in</span>
        <select name="need" required>
          {services.map(({ title }) => (
            <option key={title}>{title}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Property type</span>
        <select name="propertyType" defaultValue="">
          <option value="">Select property type</option>
          <option>Residential</option>
          <option>Commercial</option>
        </select>
      </label>
      <label className="field">
        <span>Preferred location</span>
        <Input name="area" placeholder="e.g. Janakpuri" />
      </label>
      <label className="field">
        <span>Details</span>
        <Textarea
          name="message"
          placeholder="Budget, size, timeline"
        ></Textarea>
      </label>
      <Button type="submit">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a16 16 0 0 1-1.8-.7c-3.1-1.3-5.1-4.5-5.3-4.7-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.5Z" />
        </svg>
        Continue on WhatsApp
      </Button>
    </form>
  );
}
