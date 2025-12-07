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
          Name
          <input name="name" placeholder="Your name" required />
        </label>

        <label>
          Email
          <input type="email" name="email" placeholder="you@company.com" required />
        </label>

        <label>
          Budget (optional)
          <input name="budget" placeholder="$2k–$5k, $10k+, etc." />
        </label>

        <label>
          Project details
          <textarea
            name="message"
            placeholder="What are you building? Any timeline or tech preferences?"
            required
          />
        </label>

        <button
          type="submit"
          className="btn btn-primary full-width"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Sending..." : "Send message 📩"}
        </button>

        {status === "success" && (
          <p className="form-hint success">Thanks! I&apos;ll get back to you.</p>
        )}
        {status === "error" && (
          <p className="form-hint error">Something went wrong. Try again later.</p>
        )}
      </form>
    </div>
  )
}
