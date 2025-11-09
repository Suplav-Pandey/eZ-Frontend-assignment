"use client"

import { forwardRef, useState } from "react"
import { useForm } from "react-hook-form"
import { CheckCircle, AlertCircle, Mail, Phone, MapPin } from "lucide-react"

const Contact = forwardRef((props, ref) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  })

  const [submitStatus, setSubmitStatus] = useState(null)
  const [errorMessage, setErrorMessage] = useState("")

  const onSubmit = async (data) => {
    try {
      setErrorMessage("")
      // Submit form data to backend API
      const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
        }),
      })

      if (response.status === 200 || response.ok) {
        setSubmitStatus("success")
        reset()
        setTimeout(() => setSubmitStatus(null), 5000)
      } else {
        const errorData = await response.json().catch(() => ({}))
        setSubmitStatus("error")
        setErrorMessage(errorData.message || "Failed to submit form. Please try again.")
        setTimeout(() => setSubmitStatus(null), 5000)
      }
    } catch (error) {
      console.error("Form submission error:", error)
      setSubmitStatus("error")
      setErrorMessage("An error occurred. Please try again.")
      setTimeout(() => setSubmitStatus(null), 5000)
    }
  }

  return (
    <section id="contact" ref={ref} className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold text-[#1C3454] text-center mb-4">Get In Touch</h3>
        <p className="text-center text-[#1C3454]/60 mb-12">Have a project in mind? We'd love to hear about it.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="flex flex-col items-center text-center p-6 bg-[#F9EDE9] rounded-lg">
            <Mail className="text-[#E85C0D] mb-3" size={32} />
            <h4 className="font-semibold text-[#1C3454] mb-2">Email</h4>
            <p className="text-[#1C3454]/60 text-sm">info@vfilms.com</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-[#F9EDE9] rounded-lg">
            <Phone className="text-[#E85C0D] mb-3" size={32} />
            <h4 className="font-semibold text-[#1C3454] mb-2">Phone</h4>
            <p className="text-[#1C3454]/60 text-sm">+1 (555) 123-4567</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-[#F9EDE9] rounded-lg">
            <MapPin className="text-[#E85C0D] mb-3" size={32} />
            <h4 className="font-semibold text-[#1C3454] mb-2">Location</h4>
            <p className="text-[#1C3454]/60 text-sm">Gurugram, India</p>
          </div>
        </div>

        {submitStatus === "success" && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <CheckCircle className="text-green-600 shrink-0" size={24} />
            <div>
              <p className="font-semibold text-green-900">Form Submitted</p>
              <p className="text-green-700 text-sm">Thank you for reaching out. We'll get back to you soon!</p>
            </div>
          </div>
        )}

        {submitStatus === "error" && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="text-red-600 shrink-0" size={24} />
            <div>
              <p className="font-semibold text-red-900">Error</p>
              <p className="text-red-700 text-sm">{errorMessage}</p>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 bg-white p-8 rounded-lg shadow-sm border border-[#E85C0D]/10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-[#1C3454] mb-2">Name *</label>
              <input
                {...register("name", {
                  required: "Name is required",
                  minLength: { value: 2, message: "Name must be at least 2 characters" },
                })}
                className="w-full px-4 py-3 border border-[#1C3454]/20 rounded-lg focus:outline-none focus:border-[#E85C0D] focus:ring-2 focus:ring-[#E85C0D]/20 transition-all"
                placeholder="Your name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1C3454] mb-2">Email *</label>
              <input
                {...register("email", {
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+\.\S+$/i, message: "Invalid email format" },
                })}
                className="w-full px-4 py-3 border border-[#1C3454]/20 rounded-lg focus:outline-none focus:border-[#E85C0D] focus:ring-2 focus:ring-[#E85C0D]/20 transition-all"
                placeholder="your.email@example.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1C3454] mb-2">Phone *</label>
            <input
              {...register("phone", {
                required: "Phone number is required",
                pattern: { value: /^[0-9\s\-+$$$$]+$/, message: "Invalid phone format" },
              })}
              className="w-full px-4 py-3 border border-[#1C3454]/20 rounded-lg focus:outline-none focus:border-[#E85C0D] focus:ring-2 focus:ring-[#E85C0D]/20 transition-all"
              placeholder="Your phone number"
            />
            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1C3454] mb-2">Message *</label>
            <textarea
              {...register("message", {
                required: "Message is required",
                minLength: { value: 10, message: "Message must be at least 10 characters" },
                maxLength: { value: 1000, message: "Message cannot exceed 1000 characters" },
              })}
              rows="5"
              className="w-full px-4 py-3 border border-[#1C3454]/20 rounded-lg focus:outline-none focus:border-[#E85C0D] focus:ring-2 focus:ring-[#E85C0D]/20 transition-all resize-none"
              placeholder="Tell us about your project..."
            />
            <div className="flex justify-between mt-1">
              {errors.message && <p className="text-sm text-red-600">{errors.message.message}</p>}
              <p className="text-sm text-[#1C3454]/40 ml-auto">{watch("message")?.length || 0}/1000</p>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full px-8 py-4 bg-[#E85C0D] text-white rounded-lg font-semibold hover:bg-[#E85C0D]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-lg active:scale-95"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  )
})

Contact.displayName = "Contact"

export default Contact
