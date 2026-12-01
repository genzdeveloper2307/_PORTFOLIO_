import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";

function FormField({
  label,
  name,
  placeholder,
  type = "text",
  textarea = false
}) {
  const Component = textarea ? "textarea" : "input";

  return (
    <label className="form-group">
      <span>{label}</span>

      <Component
        name={name}
        type={textarea ? undefined : type}
        placeholder={placeholder}
        required={name !== "subject"}
        rows={textarea ? 5 : undefined}
        maxLength={
          textarea
            ? 2000
            : name === "subject"
            ? 150
            : name === "name"
            ? 100
            : undefined
        }
      />
    </label>
  );
}

function ContactItem({ icon, title, value, href, action, children }) {
  return (
    <div className="contact-item">
      <span className="contact-icon">{icon}</span>

      <div>
        <strong>{title}</strong>

        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {value}
          </a>
        ) : (
          <p>{value}</p>
        )}

        {action && (
          <button className="copy-button" onClick={action} type="button">
            {children}
          </button>
        )}
      </div>
    </div>
  );
}

function ContactSection({
  onSubmit,
  sending,
  formStatus,
  copied,
  onCopyEmail
}) {
  return (
    <section className="panel active">
      <SectionHeading
        title="Contact"
        subtitle="Your message is sent to the backend and stored in MongoDB."
      />

      <div className="contact-layout">
        <form
          className="contact-form glass-card"
          onSubmit={onSubmit}
          noValidate
        >
          <div className="form-grid">
            <FormField label="Name" name="name" placeholder="Your name" />

            <FormField
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
            />
          </div>

          <FormField
            label="Subject"
            name="subject"
            placeholder="What's this about?"
          />

          <FormField
            label="Message"
            name="message"
            placeholder="Write your message..."
            textarea
          />

          <div className="form-footer">
            <button
              className="primary-button"
              type="submit"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send message ↗"}
            </button>

            <span className={`form-status ${formStatus.type}`}>
              {formStatus.message}
            </span>
          </div>
        </form>

        <div className="contact-info">
          <ContactItem
            icon="✉"
            title="Email"
            value="fullstackdeveloper2307@gmail.com"
            action={onCopyEmail}
          >
            {copied ? "Copied!" : "Copy email"}
          </ContactItem>

          <ContactItem
            icon="in"
            title="LinkedIn"
            value="Connect on LinkedIn"
            href="https://www.linkedin.com/in/akash-p-565009418?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          />

          <ContactItem icon="⌖" title="Location" value="India" />

          <SocialLinks />
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
