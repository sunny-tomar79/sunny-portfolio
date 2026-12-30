import "./Contact.css";
import { useState } from "react";
import type { FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { profile } from "../data/portfolio";

import {
  Mail,
  Linkedin,
  Github,
  User,
  AtSign,
  Tag,
  MessageSquare,
  MessageCircle,
  Send,
  ExternalLink,
  Copy,
  Check,
  AlertCircle,
} from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setCopyError(false);

      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  };

  const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    setSending(true);
    setSuccess(false);
    setError(false);

    try {
      await emailjs.send(
        "service_2vuyfhg",
        "template_86nl5as",
        {
          name: String(data.get("name") || ""),
          email: String(data.get("email") || ""),
          title: String(data.get("subject") || "Portfolio Inquiry"),
          message: String(data.get("message") || ""),
          time: new Date().toLocaleString(),
        },
        {
          publicKey: "lsYXx7UX7odGQOHDM",
        }
      );

      setSuccess(true);
      form.reset();
    } catch (err) {
      console.error("EmailJS Error:", err);
      setError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="wrap section modern-contact">
      {/* Contact Heading */}

      <div className="contact-intro">
        <p className="eyebrow">GET IN TOUCH</p>

        <h2>
          Let&apos;s Build
          <br />
          Something with
          <br />
          Data.
        </h2>

        <p className="contact-description">
          Open to Data Scientist, ML Engineer, and Data Analytics roles,
          collaborations, or technical discussions.
        </p>
      </div>

      {/* Contact Form */}

      <form className="modern-contact-form" onSubmit={sendEmail}>
        <div className="contact-input-row">
          <div className="contact-field">
            <User size={18} />

            <input
              name="name"
              placeholder="Your Name *"
              aria-label="Your Name"
              required
            />
          </div>

          <div className="contact-field">
            <AtSign size={18} />

            <input
              name="email"
              type="email"
              placeholder="Your Email *"
              aria-label="Your Email"
              required
            />
          </div>
        </div>

        <div className="contact-field">
          <Tag size={18} />

          <input
            name="subject"
            placeholder="Subject"
            aria-label="Subject"
          />
        </div>

        <div className="contact-field message-field">
          <MessageSquare size={18} />

          <textarea
            name="message"
            placeholder="Your Message *"
            aria-label="Your Message"
            rows={6}
            required
          />
        </div>

        <button type="submit" className="contact-send" disabled={sending}>
          {sending ? "Sending..." : "Send Message"}
          <Send size={18} />
        </button>

        {success && (
          <div className="contact-success" role="status">
            <Check size={20} />
            Message sent successfully!
          </div>
        )}

        {error && (
          <div className="contact-error" role="alert">
            <AlertCircle size={20} />
            Unable to send message. Please try again.
          </div>
        )}

        <small className="contact-note">
          Your message will be sent directly to my inbox.
        </small>
      </form>

      {/* Social Media Cards */}

      <div className="contact-socials">
        {/* LinkedIn */}

        <a
          className="contact-social-card"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin size={24} className="social-linkedin" />

          <div className="social-card-info">
            <strong>LinkedIn</strong>

            <span>
              {profile.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
            </span>
          </div>

          <ExternalLink size={16} className="social-arrow" />
        </a>

        {/* GitHub */}

        <a
          className="contact-social-card"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={24} />

          <div className="social-card-info">
            <strong>GitHub</strong>

            <span>
              {profile.github.replace(/^https?:\/\/(www\.)?/, "")}
            </span>
          </div>

          <ExternalLink size={16} className="social-arrow" />
        </a>

        {/* Email */}

        <div className="contact-social-card">
          <Mail size={24} className="social-email" />

          <a className="social-card-info" href={"mailto:" + profile.email}>
            <strong>Email</strong>
            <span>{profile.email}</span>
          </a>

          <button
            type="button"
            className="copy-email"
            onClick={copyEmail}
            aria-label="Copy email address"
            title={copied ? "Copied!" : "Copy email"}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
        </div>

        {/* WhatsApp */}

        <a
          className="contact-social-card whatsapp-card"
          href="https://wa.me/917982180464"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact on WhatsApp"
        >
          <MessageCircle size={24} className="social-whatsapp" />

          <div className="social-card-info">
            <strong>WhatsApp</strong>
            <span>{profile.phone}</span>
          </div>

          <ExternalLink size={16} className="social-arrow" />
        </a>

        {copied && (
          <small className="copy-success" role="status">
            Email copied successfully!
          </small>
        )}

        {copyError && (
          <small role="status">
            Please copy the email address manually.
          </small>
        )}
      </div>
    </section>
  );
}
