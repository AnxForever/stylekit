"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin, MessagesSquare } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  CONTACT_CHANNELS,
  CONTACT_TOPICS,
  TEMPLATE_BASE,
  neuIn,
  neuOut,
  neuOutLg,
  neuSubtle,
  validateEmail,
  type NeuContactTopic,
} from "../_data";

type Topic = NeuContactTopic;

interface ContactForm {
  name: string;
  email: string;
  topic: Topic;
  message: string;
}

const EMPTY_FORM: ContactForm = {
  name: "",
  email: "",
  topic: CONTACT_TOPICS[0],
  message: "",
};

const CHANNEL_ICONS = [Mail, MessagesSquare, MapPin];

export default function NeumorphismContactPage() {
  const [formData, setFormData] = useState<ContactForm>(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitState, setSubmitState] = useState<
    "idle" | "loading" | "success"
  >("idle");

  function handleFieldChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name in formErrors && formErrors[name as keyof typeof formErrors]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errors = { name: "", email: "", message: "" };
    let valid = true;

    if (!formData.name.trim()) {
      errors.name = "Name is required.";
      valid = false;
    }
    if (!formData.email.trim()) {
      errors.email = "Email is required.";
      valid = false;
    } else if (!validateEmail(formData.email)) {
      errors.email = "Please enter a valid email address.";
      valid = false;
    }
    if (formData.message.trim().length < 10) {
      errors.message = "Tell us a little more (at least 10 characters).";
      valid = false;
    }

    setFormErrors(errors);
    if (!valid) return;

    setSubmitState("loading");
    setTimeout(() => {
      setSubmitState("success");
    }, 1200);
  }

  return (
    <TemplateChrome active="contact">
      <section className="py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-full ${neuIn} mb-8`}
            >
              <MessagesSquare className="w-3.5 h-3.5 text-indigo-600" />
              <span className="text-xs font-semibold text-indigo-600 tracking-wide uppercase">
                Talk to the team
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight tracking-tight">
              Tell us what you are
              <br />
              <span className="text-indigo-600">trying to ship.</span>
            </h1>
            <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
              Questions about plans, migration, or security reviews go straight
              to a person. Every message gets an answer within one business day.
            </p>
          </div>

          <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-6 items-start">
            {submitState === "success" ? (
              /* Success card */
              <div className={`p-10 rounded-3xl ${neuOutLg} text-center`}>
                <div
                  className={`w-16 h-16 mx-auto rounded-2xl ${neuIn} flex items-center justify-center mb-6`}
                >
                  <Check className="w-8 h-8 text-indigo-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  Message queued
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Thanks,{" "}
                  <span className="font-semibold text-gray-700">
                    {formData.name.trim()}
                  </span>
                  . A {formData.topic.toLowerCase()} specialist will reply to{" "}
                  <span className="font-semibold text-gray-700">
                    {formData.email}
                  </span>{" "}
                  within one business day.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitState("idle");
                      setFormData(EMPTY_FORM);
                    }}
                    className={`px-6 py-2.5 rounded-xl text-sm font-medium text-gray-600 ${neuSubtle} hover:shadow-[2px_2px_4px_#b8bcc2,-2px_-2px_4px_#ffffff] transition-all duration-200`}
                  >
                    Send another message
                  </button>
                  <Link
                    href={`${TEMPLATE_BASE}/features`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-indigo-600 bg-[#e0e5ec] shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] hover:shadow-[2px_2px_4px_#b8bcc2,-2px_-2px_4px_#ffffff] transition-all duration-200"
                  >
                    Browse features
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : (
              /* Form card */
              <form
                onSubmit={handleSubmit}
                noValidate
                className={`p-8 md:p-10 rounded-3xl ${neuOutLg}`}
              >
                <div className="space-y-5">
                  {/* Name field */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-600 mb-2"
                    >
                      Full name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleFieldChange}
                      placeholder="Jane Smith"
                      className={`w-full px-5 py-3.5 rounded-xl bg-[#e0e5ec] text-gray-800 text-sm placeholder:text-gray-400 focus:outline-none transition-shadow duration-200 ${
                        formErrors.name
                          ? "shadow-[inset_4px_4px_8px_#f0b8b8,inset_-4px_-4px_8px_#ffd4d4]"
                          : neuIn
                      }`}
                      aria-describedby={
                        formErrors.name ? "name-error" : undefined
                      }
                    />
                    {formErrors.name && (
                      <p
                        id="name-error"
                        className="mt-1.5 text-xs text-red-500 font-medium"
                      >
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  {/* Email field */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-600 mb-2"
                    >
                      Work email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleFieldChange}
                      placeholder="jane@company.com"
                      className={`w-full px-5 py-3.5 rounded-xl bg-[#e0e5ec] text-gray-800 text-sm placeholder:text-gray-400 focus:outline-none transition-shadow duration-200 ${
                        formErrors.email
                          ? "shadow-[inset_4px_4px_8px_#f0b8b8,inset_-4px_-4px_8px_#ffd4d4]"
                          : neuIn
                      }`}
                      aria-describedby={
                        formErrors.email ? "email-error" : undefined
                      }
                    />
                    {formErrors.email && (
                      <p
                        id="email-error"
                        className="mt-1.5 text-xs text-red-500 font-medium"
                      >
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  {/* Topic segmented control */}
                  <div>
                    <span
                      id="topic-label"
                      className="block text-sm font-medium text-gray-600 mb-2"
                    >
                      What is this about?
                    </span>
                    <div
                      role="group"
                      aria-labelledby="topic-label"
                      className={`flex flex-wrap gap-2 p-2 rounded-2xl ${neuIn}`}
                    >
                      {CONTACT_TOPICS.map((topic) => {
                        const isActive = formData.topic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() =>
                              setFormData((prev) => ({ ...prev, topic }))
                            }
                            className={`flex-1 min-w-[7rem] px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                              isActive
                                ? `${neuOut} text-indigo-600 bg-[#e0e5ec]`
                                : "text-gray-500 hover:text-gray-700"
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message field */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-600 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleFieldChange}
                      placeholder="A sentence or two about your team and what you need."
                      className={`w-full px-5 py-3.5 rounded-xl bg-[#e0e5ec] text-gray-800 text-sm placeholder:text-gray-400 focus:outline-none resize-none transition-shadow duration-200 ${
                        formErrors.message
                          ? "shadow-[inset_4px_4px_8px_#f0b8b8,inset_-4px_-4px_8px_#ffd4d4]"
                          : neuIn
                      }`}
                      aria-describedby={
                        formErrors.message ? "message-error" : undefined
                      }
                    />
                    {formErrors.message && (
                      <p
                        id="message-error"
                        className="mt-1.5 text-xs text-red-500 font-medium"
                      >
                        {formErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={submitState === "loading"}
                    className={`w-full py-4 rounded-xl font-semibold text-sm transition-all duration-200 ${
                      submitState === "loading"
                        ? `${neuIn} text-gray-400 cursor-not-allowed`
                        : "bg-indigo-600 text-white shadow-[6px_6px_12px_#b8bcc2,-6px_-6px_12px_#ffffff] hover:shadow-[4px_4px_8px_#b8bcc2,-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_6px_rgba(79,70,229,0.4)]"
                    }`}
                  >
                    {submitState === "loading" ? (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                        Sending your message...
                      </span>
                    ) : (
                      "Send message"
                    )}
                  </button>
                </div>

                <p className="mt-4 text-center text-xs text-gray-400">
                  This demo form stays in your browser. See our{" "}
                  <Link
                    href={`${TEMPLATE_BASE}/legal#privacy`}
                    className="underline hover:text-gray-600"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            )}

            {/* Contact channels */}
            <div className="space-y-5">
              {CONTACT_CHANNELS.map((channel, index) => {
                const Icon = CHANNEL_ICONS[index] ?? Mail;
                return (
                  <div
                    key={channel.label}
                    className={`p-5 rounded-2xl ${neuOut}`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl mb-3 flex items-center justify-center ${neuIn}`}
                    >
                      <Icon className="w-4 h-4 text-indigo-600" />
                    </div>
                    <p className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mb-1.5">
                      {channel.label}
                    </p>
                    <p className="text-sm font-semibold text-gray-800 break-words">
                      {channel.value}
                    </p>
                    <p className="mt-1 text-xs text-gray-500 leading-relaxed">
                      {channel.note}
                    </p>
                  </div>
                );
              })}

              <div className={`p-5 rounded-2xl ${neuOutLg}`}>
                <p className="text-sm font-semibold text-gray-800 mb-2">
                  Prefer a plan comparison first?
                </p>
                <Link
                  href={`${TEMPLATE_BASE}/pricing`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:gap-3 transition-all duration-200"
                >
                  View pricing <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </TemplateChrome>
  );
}
