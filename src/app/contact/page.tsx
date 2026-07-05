"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import PageWrapper from "@/components/PageWrapper";

// Dynamically import ContactCanvas to prevent SSR errors
const ContactCanvas = dynamic(() => import("@/components/canvas/ContactCanvas"), {
  ssr: false,
});

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "immersive-3d",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", service: "immersive-3d", message: "" });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <PageWrapper className="contact-layout container">
      {/* Left Column: Info & 3D Element */}
      <motion.div
        className="contact-info-col"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <span className="section-tag" style={{ display: "block", marginBottom: "16px" }}>Get in Touch</span>
          <h1 className="section-title gradient-text" style={{ fontSize: "3.2rem", marginBottom: "20px" }}>
            Let's build <br />something epic.
          </h1>
          <p>
            Have a project in mind or want to explore how our 3D web technologies can improve your conversions? Send us a message and our team will get back to you within 24 hours.
          </p>
        </div>

        {/* 3D wireframe knot container */}
        <div className="contact-canvas-container">
          <ContactCanvas />
        </div>
      </motion.div>

      {/* Right Column: Glassmorphic Form */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <form onSubmit={handleSubmit} className="contact-form glass-panel">
          <div className="form-group">
            <label htmlFor="name" className="form-label">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              placeholder="Your email address"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="service" className="form-label">Requested Solution</label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="form-input"
              style={{ background: "#0c0a1b", color: "#f3f1f8" }}
            >
              <option value="immersive-3d">Immersive 3D Website</option>
              <option value="next-gen-saas">Next-Gen SaaS Platform</option>
              <option value="premium-ecommerce">Premium E-Commerce Store</option>
              <option value="corporate-portal">Corporate Web Platform</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">Project Details</label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Tell us about your project requirements..."
              value={formData.message}
              onChange={handleChange}
              className="form-textarea"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || isSubmitted}
            className="interactive-hover-btn wide"
            style={{ width: "100%" }}
          >
            <span className="btn-text-initial">
              {isSubmitting ? "Sending..." : isSubmitted ? "Message Sent" : "Send Message"}
            </span>
            <div className="btn-circle-bg"></div>
            <div className="btn-hover-content">
              <span>{isSubmitting ? "Sending..." : isSubmitted ? "Message Sent" : "Send Message"}</span>
              <Send size={16} className="btn-arrow" />
            </div>
          </button>

          {isSubmitted && (
            <motion.p
              className="submit-status-success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Thank you! We've received your request and will reach out shortly.
            </motion.p>
          )}
        </form>
      </motion.div>
    </PageWrapper>
  );
}
