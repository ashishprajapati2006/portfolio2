import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, type FormEvent, type ChangeEvent } from "react";
import { toast } from "sonner";
import { MdEmail } from "react-icons/md";
import { FaLinkedin, FaGithub } from "react-icons/fa";

import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { slideIn } from "../utils/motion";
import {
  type ContactFormData,
  type ContactFormErrors,
  validateContactForm,
} from "../utils/validation";

type ContactFieldProps = {
  id: keyof ContactFormData;
  label: string;
  type?: "text" | "email" | "textarea";
  value: string;
  error: string;
  placeholder: string;
  title: string;
  disabled: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
};

const ContactField = ({
  id,
  label,
  type = "text",
  value,
  error,
  placeholder,
  title,
  disabled,
  onChange,
}: ContactFieldProps) => {
  const inputClass =
    "bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border border-transparent focus:border-[#915ecc] focus:ring-1 focus:ring-[#915ecc] transition-all duration-300 font-medium disabled:bg-tertiary/20 disabled:text-white/60 disabled:cursor-not-allowed";

  return (
    <label htmlFor={id} className="flex flex-col">
      <span className="text-white font-medium mb-3">{label}</span>
      {type === "textarea" ? (
        <textarea
          rows={6}
          name={id}
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          title={title}
          disabled={disabled}
          aria-disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputClass} disabled:resize-none`}
        />
      ) : (
        <input
          type={type}
          name={id}
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          title={title}
          disabled={disabled}
          aria-disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputClass}
        />
      )}

      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="text-red-400 mt-2 text-sm"
            id={`${id}-error`}
            role="alert"
            aria-live="assertive"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
};

// Contact
export const Contact = () => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [honey, setHoney] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validation = validateContactForm(form);
    setErrors(validation.errors);
    if (!validation.isValid) return;

    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          honey,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        toast.success(data.message || "Thanks for contacting me.");
        setForm({ name: "", email: "", message: "" });
        setHoney("");
      } else {
        toast.error(data.error || "Something went wrong.");
      }
    } catch (error) {
      console.error("[CONTACT_SUBMIT_ERROR]: ", error);
      toast.error("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SectionWrapper idName="contact">
      <div className="xl:mt-12 xl:flex-row flex-col-reverse flex gap-10 overflow-hidden">
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className="flex-[0.75] card-3d p-8 rounded-2xl"
        >
          <p className={styles.sectionSubText}>Get in touch</p>
          <h3 className={styles.sectionHeadText}>Contact.</h3>

          {/* Direct Links */}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href="mailto:ashish2772006@gmail.com"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-tertiary border border-white/10 hover:border-[#915eff]/50 text-white-100 hover:text-white text-xs sm:text-sm transition-colors"
            >
              <MdEmail className="text-[#915eff] text-base" />
              <span>ashish2772006@gmail.com</span>
            </a>
            <a
              href="https://www.linkedin.com/in/ashishprajapati27"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-tertiary border border-white/10 hover:border-[#915eff]/50 text-white-100 hover:text-white text-xs sm:text-sm transition-colors"
            >
              <FaLinkedin className="text-[#38BDF8] text-base" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/ashishprajapati2006"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-tertiary border border-white/10 hover:border-[#915eff]/50 text-white-100 hover:text-white text-xs sm:text-sm transition-colors"
            >
              <FaGithub className="text-white text-base" />
              <span>GitHub</span>
            </a>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-6"
            noValidate
          >
            <ContactField
              id="name"
              label="Your Name*"
              value={form.name}
              error={errors.name}
              placeholder="John Doe"
              title="What's your name?"
              disabled={loading}
              onChange={handleChange}
            />

            <ContactField
              id="email"
              type="email"
              label="Your Email*"
              value={form.email}
              error={errors.email}
              placeholder="johndoe@email.com"
              title="What's your email?"
              disabled={loading}
              onChange={handleChange}
            />

            <ContactField
              id="message"
              type="textarea"
              label="Your Message*"
              value={form.message}
              error={errors.message}
              placeholder="Hello there!"
              title="What do you want to say?"
              disabled={loading}
              onChange={handleChange}
            />

            <motion.button
              type="submit"
              title={loading ? "Sending..." : "Send"}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-tertiary py-3 px-8 outline-none w-fit text-white font-bold shadow-md shadow-primary rounded-xl disabled:bg-tertiary/40 disabled:text-white/60 disabled:cursor-not-allowed flex items-center justify-center gap-3 transition-all duration-300 border border-transparent focus:border-[#915ecc] focus:ring-1 focus:ring-[#915ecc]"
              disabled={loading}
              aria-disabled={loading}
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Sending...</span>
                </>
              ) : (
                <span>Send</span>
              )}
            </motion.button>

            {/* Hidden honeypot field for spam protection */}
            <div style={{ display: "none" }} aria-hidden="true">
              <input
                type="text"
                name="honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                tabIndex={-1}
                autoComplete="new-password"
              />
            </div>
          </form>
        </motion.div>

        {/* Earth Model */}
        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
        >
          <EarthCanvas />
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
