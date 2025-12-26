"use client"

import { useState } from "react"

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  )

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus("loading")

    const form = e.currentTarget
    const formData = new FormData(form)
    const data = Object.fromEntries(formData.entries())

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error("Request failed")

      setStatus("success")
      form.reset()
    } catch (err) {
      console.error(err)
      setStatus("error")
    }
  }

  return (
    <div className="card">
      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          Your Name
          <input name="name" placeholder="Enter your full name" required />
        </label>

        <label>
          Email Address
          <input type="email" name="email" placeholder="your.email@company.com" required />
        </label>

        <label>
          Project Budget (optional)
          <input name="budget" placeholder="e.g., $5k-$10k, $15k+, or discuss" />
        </label>

        <label>
          Project Details
          <textarea
            name="message"
            placeholder="Tell us about your project: What are you building? Any specific requirements, timeline, or technology preferences?"
            required
          />
        </label>

        <button
          type="submit"
          className="btn btn-primary full-width"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Sending..." : "Send Message 📩"}
        </button>

        {status === "success" && (
          <p className="form-hint success">Thank you! We'll get back to you within 24 hours.</p>
        )}
        {status === "error" && (
          <p className="form-hint error">Something went wrong. Please try again or contact us directly.</p>
        )}
      </form>
    </div>
  )
}
