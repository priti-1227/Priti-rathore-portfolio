"use client"

import type { FormEvent } from "react"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Check, Copy, LoaderCircle, Mail, MapPin, Phone, Sparkles, Undo2, X } from "lucide-react"
import Magnetic from "@/components/magnetic"

const contactEmail = "priti704607@gmail.com"
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? ""
const accessKeyPlaceholder = "your_web3forms_access_key_here"
const isAccessKeyConfigured = accessKey !== "" && accessKey !== accessKeyPlaceholder

const quickDrafts = [
  {
    id: "hire",
    label: "Hire",
    subject: "SWE Opportunity at [Company Name]",
    message:
      "Hi Priti, your work at ISRO (SAC) and Tecblic stood out to me. We're hiring for a [Role Title] at [Company Name]—would love to schedule a quick intro chat. What's a good time for you this week?",
  },
  {
    id: "referral",
    label: "Referral",
    subject: "Referral for [Role Title] at [Company Name]",
    message:
      "Hi Priti, I think your React, Node.js, and Python experience fits the [Role Title] opening at [Company Name]. Happy to put in a referral—just reply with the job link and your latest resume.",
  },
  {
    id: "get-in-touch",
    label: "Get in Touch",
    subject: "Quick Hello — Let's Connect",
    message:
      "Hi Priti, really liked your portfolio—especially the monitoring work at ISRO. Would love to connect about [topic / project] whenever you have a few minutes.",
  },
] as const

type QuickDraftId = (typeof quickDrafts)[number]["id"]
type ContactIntent = "recruiter" | "referral"
type Feedback = { type: "success" | "error"; message: string } | null
type SubmissionStatus = "idle" | "sending" | "success" | "error"

interface Web3FormsResult {
  success: boolean
  message?: string
}

function isWeb3FormsResult(value: unknown): value is Web3FormsResult {
  if (typeof value !== "object" || value === null) return false

  const result = value as Record<string, unknown>
  return (
    typeof result.success === "boolean" &&
    (result.message === undefined || typeof result.message === "string")
  )
}

export default function Contact() {
  const [intent, setIntent] = useState<ContactIntent>("recruiter")
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>("idle")
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle")
  const [subjectValue, setSubjectValue] = useState("")
  const [messageValue, setMessageValue] = useState("")
  const [activeDraft, setActiveDraft] = useState<QuickDraftId | null>(null)
  const [undoMessage, setUndoMessage] = useState<string | null>(null)
  const [undoActiveDraft, setUndoActiveDraft] = useState<QuickDraftId | null>(null)
  const [draftCopyStatus, setDraftCopyStatus] = useState<"idle" | "copied" | "failed">("idle")
  const [draftFlash, setDraftFlash] = useState(false)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const draftFlashTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isSubmitting = submissionStatus === "sending"

  useEffect(() => {
    return () => {
      if (draftFlashTimeout.current) clearTimeout(draftFlashTimeout.current)
    }
  }, [])

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      title: "Email",
      value: contactEmail,
      link: `mailto:${contactEmail}`,
    },
    {
      icon: <Phone className="h-6 w-6 text-primary" />,
      title: "Phone",
      value: "+91 7046073566",
      link: "tel:+917046073566",
    },
    {
      icon: <MapPin className="h-6 w-6 text-primary" />,
      title: "Location",
      value: "Ahmedabad, Gujarat",
      link: "https://maps.google.com/?q=Ahmedabad,Gujarat",
    },
  ]

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!isAccessKeyConfigured) {
      setSubmissionStatus("error")
      setFeedback({
        type: "error",
        message: "The online form is not configured yet. Please email me directly at priti704607@gmail.com.",
      })
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const subject = String(formData.get("subject") ?? "").trim()
    const message = String(formData.get("message") ?? "").trim()

    if (!name || !email || !subject || !message) {
      setSubmissionStatus("error")
      setFeedback({ type: "error", message: "Please complete each field before sending." })
      return
    }

    const intentLabel = intent === "recruiter" ? "Recruiter outreach" : "Referral"
    setSubmissionStatus("sending")
    setFeedback(null)

    let response: Response
    try {
      response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: "Portfolio Contact Form",
          name,
          email,
          subject,
          message: `Intent: ${intentLabel}\n\n${message}`,
        }),
      })
    } catch {
      setSubmissionStatus("error")
      setFeedback({
        type: "error",
        message: "Unable to reach the email service. Please try again or email me directly.",
      })
      return
    }

    let result: unknown
    try {
      result = await response.json()
    } catch {
      setSubmissionStatus("error")
      setFeedback({
        type: "error",
        message: "The email service returned an unreadable response. Please email me directly.",
      })
      return
    }

    if (!response.ok || !isWeb3FormsResult(result) || !result.success) {
      setSubmissionStatus("error")
      const message =
        isWeb3FormsResult(result) && result.message
          ? result.message
          : "Your message could not be sent. Please try again or email me directly."
      setFeedback({ type: "error", message })
      return
    }

    form.reset()
    setSubjectValue("")
    setMessageValue("")
    setActiveDraft(null)
    setUndoMessage(null)
    setUndoActiveDraft(null)
    setIntent("recruiter")
    setSubmissionStatus("success")
    setFeedback({ type: "success", message: "Thanks — your message has been sent. I’ll be in touch soon." })
  }

  const handleQuickDraft = (draft: (typeof quickDrafts)[number]) => {
    setUndoMessage(messageValue)
    setUndoActiveDraft(activeDraft)
    setMessageValue(draft.message)
    setActiveDraft(draft.id)
    setDraftCopyStatus("idle")

    const isPresetSubject = quickDrafts.some((quickDraft) => quickDraft.subject === subjectValue)
    if (!subjectValue.trim() || isPresetSubject) {
      setSubjectValue(draft.subject)
    }

    if (draftFlashTimeout.current) clearTimeout(draftFlashTimeout.current)
    setDraftFlash(true)
    draftFlashTimeout.current = setTimeout(() => {
      setDraftFlash(false)
      draftFlashTimeout.current = null
    }, 700)

    const placeholder = draft.message.match(/\[[^\]]+\]/)
    requestAnimationFrame(() => {
      const textarea = messageRef.current
      if (!textarea) return

      textarea.focus()
      if (placeholder) {
        const start = draft.message.indexOf(placeholder[0])
        textarea.setSelectionRange(start, start + placeholder[0].length)
      }
    })
  }

  const handleUndoDraft = () => {
    if (undoMessage === null) return

    setMessageValue(undoMessage)
    setActiveDraft(undoActiveDraft)
    setUndoMessage(null)
    setUndoActiveDraft(null)
    setDraftCopyStatus("idle")
  }

  const handleCopyDraft = async () => {
    if (!navigator.clipboard) {
      setDraftCopyStatus("failed")
      return
    }

    try {
      await navigator.clipboard.writeText(messageValue)
      setDraftCopyStatus("copied")
    } catch {
      setDraftCopyStatus("failed")
    }
  }

  const handleClearDraft = () => {
    setMessageValue("")
    setActiveDraft(null)
    setUndoMessage(null)
    setUndoActiveDraft(null)
    setDraftCopyStatus("idle")
  }

  const handleCopyEmail = async () => {
    if (!navigator.clipboard) {
      setCopyStatus("failed")
      return
    }

    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopyStatus("copied")
    } catch {
      setCopyStatus("failed")
    }
  }

  return (
    <div className="w-full bg-gradient-to-b from-muted/20 to-background">
      <section id="contact" className="py-8 sm:py-10 lg:py-10">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="space-y-4">
            <div className="space-y-1.5 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold sm:text-4xl lg:text-4xl">Get In Touch</h2>
              <p className="text-base text-muted-foreground sm:text-lg">
                Hiring for a Software Engineer who actually ships? Let&apos;s talk.
              </p>
              <p className="mx-auto max-w-2xl text-sm text-muted-foreground">
                I&apos;m open to full-time SDE / Full Stack roles, referrals, and meaningful engineering collaborations. Send a quick note below—it goes straight to my inbox.
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(230px,0.78fr)] lg:gap-5">
              <div>
                <div className="glass-hover rounded-2xl p-4 sm:p-5">
                  {!isAccessKeyConfigured && (
                    <p className="mb-3 rounded-lg border border-violet/25 bg-violet/[0.08] px-3 py-2 text-xs text-muted-foreground" role="status">
                      Online form setup is pending. You can email me directly at{" "}
                      <a className="font-medium text-cyan underline underline-offset-4" href={`mailto:${contactEmail}`}>
                        {contactEmail}
                      </a>
                      . Add your Web3Forms key to <code>.env.local</code> and rebuild to enable submissions.
                    </p>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-3" aria-busy={isSubmitting}>
                    {/* <fieldset className="space-y-2" disabled={isSubmitting}>
                      <legend className="text-sm font-semibold">What brings you here?</legend>
                      <div className="flex flex-wrap gap-2" role="group" aria-label="Message intent">
                        {(
                          [
                            ["recruiter", "Recruiter"],
                            ["referral", "Referral"],
                          ] as const
                        ).map(([value, label]) => (
                          <button
                            key={value}
                            type="button"
                            aria-pressed={intent === value}
                            onClick={() => setIntent(value)}
                            className={`min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                              intent === value
                                ? "border-cyan/50 bg-cyan/10 text-cyan"
                                : "border-border text-muted-foreground hover:border-cyan/30 hover:text-foreground"
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </fieldset> */}

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="space-y-1">
                        <label htmlFor="name" className="text-xs font-semibold sm:text-sm">Name</label>
                        <Input id="name" name="name" autoComplete="name" placeholder="Your name" required className="h-9 bg-background/50 border-border" />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="email" className="text-xs font-semibold sm:text-sm">Email</label>
                        <Input id="email" name="email" type="email" autoComplete="email" placeholder="Your email" required className="h-9 bg-background/50 border-border" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="subject" className="text-xs font-semibold sm:text-sm">Subject</label>
                      <Input
                        id="subject"
                        name="subject"
                        placeholder="Subject of your message"
                        required
                        className="h-9 bg-background/50 border-border"
                        value={subjectValue}
                        onChange={(event) => setSubjectValue(event.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="message" className="text-xs font-semibold sm:text-sm">Message</label>
                      <div
                        className={`overflow-hidden rounded-lg border bg-background/50 transition-[border-color,box-shadow] duration-300 focus-within:border-cyan/50 focus-within:ring-2 focus-within:ring-cyan/20 ${
                          draftFlash
                            ? "border-cyan shadow-[0_0_18px_hsl(var(--cyan)/0.28)]"
                            : "border-border"
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-1.5 border-b border-border/70 px-2 py-1.5">
                          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                            <Sparkles className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                            Quick drafts
                          </span>
                          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quick draft suggestions">
                            {quickDrafts.map((draft) => (
                              <button
                                key={draft.id}
                                type="button"
                                aria-pressed={activeDraft === draft.id}
                                disabled={isSubmitting}
                                onClick={() => handleQuickDraft(draft)}
                                className={`min-h-8 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                                  activeDraft === draft.id
                                    ? "border-cyan/50 bg-cyan/10 text-cyan"
                                    : "border-border text-muted-foreground hover:border-cyan/30 hover:text-foreground"
                                }`}
                              >
                                {draft.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        {activeDraft && (
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-3 py-2">
                            <p className="text-xs text-muted-foreground" role="status" aria-live="polite">
                              Draft ready — review &amp; edit before sending
                            </p>
                            <div className="flex flex-wrap items-center gap-1">
                              <button
                                type="button"
                                onClick={handleUndoDraft}
                                disabled={undoMessage === null || isSubmitting}
                                aria-label="Undo draft insertion"
                                className="inline-flex min-h-9 items-center gap-1 rounded-md px-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Undo
                              </button>
                              <button
                                type="button"
                                onClick={handleCopyDraft}
                                disabled={!messageValue || isSubmitting}
                                aria-label="Copy message draft"
                                className="inline-flex min-h-9 items-center gap-1 rounded-md px-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                {draftCopyStatus === "copied" ? (
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                                {draftCopyStatus === "copied" ? "Copied" : "Copy"}
                              </button>
                              <button
                                type="button"
                                onClick={handleClearDraft}
                                disabled={isSubmitting}
                                aria-label="Clear message draft"
                                className="inline-flex min-h-9 items-center gap-1 rounded-md px-2 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                                Clear
                              </button>
                            </div>
                            {draftCopyStatus === "failed" && (
                              <p className="basis-full text-xs text-destructive" role="status">
                                Copy unavailable. Please select the message text above.
                              </p>
                            )}
                          </div>
                        )}
                        <Textarea
                          ref={messageRef}
                          id="message"
                          name="message"
                          placeholder="How can I help?"
                          className="min-h-[96px] resize-y rounded-none border-0 bg-transparent px-3 py-2 focus-visible:ring-0 focus-visible:ring-offset-0 sm:min-h-[112px]"
                          required
                          value={messageValue}
                          onChange={(event) => {
                            setMessageValue(event.target.value)
                            setDraftCopyStatus("idle")
                          }}
                        />
                      </div>
                    </div>
                    <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
                    <Magnetic className="flex w-full">
                      <Button
                        type="submit"
                        disabled={!isAccessKeyConfigured || isSubmitting}
                        className="w-full rounded-lg bg-gradient-to-r from-primary to-accent font-semibold text-white hover:shadow-lg hover:shadow-primary/30"
                      >
                        {isSubmitting ? (
                          <>
                            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                            Sending…
                          </>
                        ) : (
                          "Send Message"
                        )}
                      </Button>
                    </Magnetic>
                    {feedback && (
                      <p
                        className={`text-sm ${feedback.type === "success" ? "text-cyan" : "text-destructive"}`}
                        role={feedback.type === "error" ? "alert" : "status"}
                        aria-live="polite"
                      >
                        {feedback.message}
                      </p>
                    )}
                    <noscript>
                      <p className="mt-2 text-center text-sm text-muted-foreground">
                        Please enable JavaScript to use the form, or email me directly.
                      </p>
                    </noscript>
                  </form>
                </div>
              </div>

              <div className="space-y-2.5">
                {contactInfo.map((info, index) => (
                  <div key={index} className="glass-hover flex items-center gap-3 rounded-xl px-3 py-2.5">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary [&_svg]:h-4 [&_svg]:w-4">
                      {info.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-foreground">{info.title}</h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="mt-0.5 block truncate text-xs text-muted-foreground transition-colors hover:text-primary"
                          target={info.title === "Location" ? "_blank" : undefined}
                          rel={info.title === "Location" ? "noopener noreferrer" : undefined}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">{info.value}</p>
                      )}
                      {info.title === "Email" && (
                        <div className="mt-1.5">
                          <Button type="button" variant="outline" size="sm" className="h-7 px-2.5 text-xs" onClick={handleCopyEmail}>
                            {copyStatus === "copied" ? (
                              <Check className="mr-2 h-4 w-4" />
                            ) : (
                              <Copy className="mr-2 h-4 w-4" />
                            )}
                            {copyStatus === "copied" ? "Copied" : "Copy Email"}
                          </Button>
                          {copyStatus === "failed" && (
                            <p className="mt-2 text-xs text-muted-foreground" role="status">
                              Copy unavailable. Please select the email address above.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                <div className="glass-hover rounded-xl px-3 py-2.5">
                  <h3 className="mb-1 text-sm font-semibold text-foreground">Connect with me</h3>
                  <p className="mb-2 text-xs text-muted-foreground">Find me on these platforms</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" className="glass hover:glass-hover h-9 w-9 rounded-lg" asChild>
                      <a href="https://github.com/priti-1227" target="_blank" rel="noopener noreferrer">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                          >
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                            <path d="M9 18c-4.51 2-5-2-7-2"></path>
                          </svg>
                          <span className="sr-only">GitHub</span>
                        </a>
                      </Button>
                    <Button variant="outline" size="icon" className="glass hover:glass-hover h-9 w-9 rounded-lg" asChild>
                      <a href="https://www.linkedin.com/in/priti-rathore-987683237" target="_blank" rel="noopener noreferrer">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                          >
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                            <rect width="4" height="12" x="2" y="9"></rect>
                            <circle cx="4" cy="4" r="2"></circle>
                          </svg>
                          <span className="sr-only">LinkedIn</span>
                        </a>
                      </Button>
                    <Button variant="outline" size="icon" className="glass hover:glass-hover h-9 w-9 rounded-lg" asChild>
                      <a href="mailto:priti704607@gmail.com">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                          >
                            <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                          </svg>
                          <span className="sr-only">Email</span>
                        </a>
                      </Button>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
