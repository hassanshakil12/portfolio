import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useCopyToClipboard } from "../hooks/use-copy-to-clipboard";

const Contact = () => {
  const email = "hassanshakil12@gmail.com";

  const { copied, copyToClipboard } = useCopyToClipboard();

  async function copyEmail() {
    const success = await copyToClipboard(email);

    if (!success) {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <section className="contact-section section-wrap" id="contact">
      <div className="contact-orb">
        <div className="contact-orbit" />
        <div className="contact-orbit second" />
        <span>
          H<span>.</span>
        </span>
      </div>

      <div className="section-kicker">
        <span>06</span> / HAVE SOMETHING IN MIND?
      </div>

      <h2>
        Let's make
        <br />
        <span className="gradient-text">it happen.</span>
      </h2>

      <p>
        Have a product idea, an interesting challenge, or a role in mind? I'd
        love to hear about it.
      </p>

      <a
        className="button button-primary contact-button"
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent("Let's work together")}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Start a conversation <ArrowUpRight size={17} />
      </a>

      <button className="copy-email" onClick={copyEmail}>
        {copied ? <Check size={15} /> : <Copy size={15} />}
        {copied ? "Copied to clipboard" : email}
      </button>
    </section>
  );
};

export default Contact;
