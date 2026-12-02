import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profileData } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionState =
  | { status: 'idle' }
  | { status: 'mailto_opened'; draftText: string }
  | { status: 'placeholder_notice'; draftText: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters long.';
  }

  return errors;
}

export function Contact() {
  const { socials, locationFull } = profileData;
  const hasEmail = Boolean(socials.email.trim());
  const hasLinkedIn = Boolean(socials.linkedin.trim());

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submission.status !== 'idle') {
      setSubmission({ status: 'idle' });
    }
  };

  const buildDraftText = (data: FormValues) =>
    `Name: ${data.name.trim()}\nEmail: ${data.email.trim()}\nSubject: ${data.subject.trim()}\n\n${data.message.trim()}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const draftText = buildDraftText(values);

    if (hasEmail) {
      const encodedSubject = encodeURIComponent(values.subject.trim());
      const encodedBody = encodeURIComponent(
        `Hi Uttam,\n\n${values.message.trim()}\n\n—\nFrom: ${values.name.trim()} (${values.email.trim()})`
      );
      window.location.href = `mailto:${socials.email.trim()}?subject=${encodedSubject}&body=${encodedBody}`;
      setSubmission({ status: 'mailto_opened', draftText });
    } else {
      setSubmission({ status: 'placeholder_notice', draftText });
    }
  };

  const handleCopyDraft = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'mt-2 w-full rounded-xl border bg-[#090A10] px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#A4A7B5]/50 transition-colors focus:outline-none focus:ring-2';

  return (
    <section
      id="contact"
      className="relative border-t border-[#292B38]/70 bg-[#10121B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="GET IN TOUCH"
          title="LET'S CONNECT."
          subtitle="Have an opportunity, an interesting idea or a data problem worth exploring? Let's connect."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#292B38] bg-[#151722] p-6">
              <h3 className="font-display text-lg font-bold text-[#F5F7FA]">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A4A7B5]">
                Reach out regarding Data Science internships, AI/ML opportunities, or project
                collaborations.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="flex items-start gap-3.5 rounded-xl border border-[#292B38] bg-[#10121B] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#35D6E8]/25 bg-[#35D6E8]/10 text-[#35D6E8]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#A4A7B5]">
                      Email
                    </p>
                    {hasEmail ? (
                      <a
                        href={`mailto:${socials.email}`}
                        className="mt-0.5 block truncate text-sm font-medium text-[#F5F7FA] hover:text-[#35D6E8]"
                      >
                        {socials.email}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-xs text-[#A4A7B5]">
                        Placeholder — add your email in{' '}
                        <code className="text-[#35D6E8]">src/data/portfolio.ts</code>
                      </p>
                    )}
                  </div>
                </div>

                {/* GitHub */}
                <div className="flex items-start gap-3.5 rounded-xl border border-[#292B38] bg-[#10121B] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#35D6E8]/25 bg-[#35D6E8]/10 text-[#35D6E8]">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#A4A7B5]">
                      GitHub
                    </p>
                    <a
                      href={socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block truncate text-sm font-medium text-[#F5F7FA] hover:text-[#35D6E8]"
                    >
                      github.com/Uttam-carpenter
                    </a>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-start gap-3.5 rounded-xl border border-[#292B38] bg-[#10121B] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#35D6E8]/25 bg-[#35D6E8]/10 text-[#35D6E8]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#A4A7B5]">
                      LinkedIn
                    </p>
                    {hasLinkedIn ? (
                      <a
                        href={socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block truncate text-sm font-medium text-[#F5F7FA] hover:text-[#35D6E8]"
                      >
                        {socials.linkedin}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-xs text-[#A4A7B5]">
                        Placeholder — add LinkedIn URL in{' '}
                        <code className="text-[#35D6E8]">src/data/portfolio.ts</code>
                      </p>
                    )}
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3.5 rounded-xl border border-[#292B38] bg-[#10121B] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#35D6E8]/25 bg-[#35D6E8]/10 text-[#35D6E8]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#A4A7B5]">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#F5F7FA]">
                      {locationFull}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#292B38] bg-[#151722] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`${inputBaseClass} ${
                      errors.name
                        ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/25'
                        : 'border-[#292B38] focus:border-[#35D6E8] focus:ring-[#35D6E8]/25'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`${inputBaseClass} ${
                      errors.email
                        ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/25'
                        : 'border-[#292B38] focus:border-[#35D6E8] focus:ring-[#35D6E8]/25'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Internship inquiry, collaboration, or question"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`${inputBaseClass} ${
                    errors.subject
                      ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/25'
                      : 'border-[#292B38] focus:border-[#35D6E8] focus:ring-[#35D6E8]/25'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5F7FA]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Share details about the opportunity or idea..."
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputBaseClass} resize-y ${
                    errors.message
                      ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/25'
                      : 'border-[#292B38] focus:border-[#35D6E8] focus:ring-[#35D6E8]/25'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#35D6E8] px-7 py-3.5 text-sm font-bold text-[#090A10] transition-all duration-200 hover:bg-[#5ce0ef] hover:shadow-[0_0_24px_rgba(53,214,232,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D6E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151722] sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>

                <p className="text-xs text-[#A4A7B5]">
                  {hasEmail
                    ? 'Opens your default email client via mailto.'
                    : 'Requires email configuration in src/data/portfolio.ts.'}
                </p>
              </div>

              {/* Honest Submission Feedback */}
              {submission.status === 'mailto_opened' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-[#35D6E8]/35 bg-[#35D6E8]/10 p-4 text-xs leading-relaxed text-[#F5F7FA]"
                >
                  <p className="font-semibold text-[#35D6E8]">
                    Email client launch requested
                  </p>
                  <p className="mt-1 text-[#A4A7B5]">
                    Your browser was asked to open a pre-filled draft to{' '}
                    <span className="text-[#F5F7FA]">{socials.email}</span>. If nothing opened,
                    you can copy your message below.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopyDraft(submission.draftText)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#292B38] bg-[#10121B] px-3 py-1.5 text-xs font-medium text-[#F5F7FA] hover:border-[#35D6E8]/50"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#35D6E8]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied message draft' : 'Copy message draft'}
                  </button>
                </div>
              )}

              {submission.status === 'placeholder_notice' && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-amber-400/30 bg-amber-400/5 p-4 text-xs leading-relaxed text-[#A4A7B5]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#F5F7FA]">
                        Contact email not configured yet
                      </p>
                      <p className="mt-1">
                        This message was validated, not sent — no email address is set in{' '}
                        <code className="text-[#35D6E8]">profileData.socials.email</code> inside{' '}
                        <code className="text-[#F5F7FA]">src/data/portfolio.ts</code> yet. Add your
                        email (or connect a form backend such as Formspree) before publishing.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopyDraft(submission.draftText)}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#292B38] bg-[#10121B] px-3 py-1.5 text-xs font-medium text-[#F5F7FA] hover:border-[#35D6E8]/50"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-[#35D6E8]" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? 'Copied formatted draft' : 'Copy formatted draft'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
