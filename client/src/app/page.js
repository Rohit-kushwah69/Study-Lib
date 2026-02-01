"use client"; // Required for interactivity (useState)

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle,
  Menu,
  X, // Need X for closing menu
  LayoutDashboard,
  Users,
  CreditCard,
  ShieldCheck,
  Clock,
  Smartphone,
  Library,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-emerald-50/50 font-sans text-slate-900 selection:bg-emerald-100 selection:text-emerald-700">
      <main className="flex flex-col">
        {/* --- Centered Hero Section --- */}
        <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-32">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-emerald-50 via-white to-white"></div>
          {/* Main Container */}
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col items-center text-center">
              {/* Badge */}
              <div className="mb-8 inline-flex items-center rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                <span className="flex h-2 w-2 rounded-full bg-emerald-600 mr-2 animate-pulse"></span>
                v1.0 is now live for India
              </div>

              {/* Headline */}
              <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl leading-[1.15]">
                All-in-One{" "}
                <span className="text-emerald-600">Study Library</span>{" "}
                Management Software
              </h1>

              {/* Subheadline */}
              <p className="mt-6 max-w-2xl text-lg text-slate-600">
                Manage students, seats, staff attendance, fees, and reports from
                a single powerful dashboard. Designed specifically for modern
                study libraries.
              </p>

              {/* Buttons */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row justify-center w-full sm:w-auto">
                <Link
                  href="/register"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-emerald-600 px-8 text-base font-semibold text-white shadow-lg shadow-emerald-200 transition-transform hover:scale-105 hover:bg-emerald-700 cursor-pointer"
                >
                  Start Free Trial
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-8 text-base font-semibold text-slate-900 transition-colors hover:bg-slate-50 hover:text-emerald-600 hover:border-emerald-200 cursor-pointer"
                >
                  Book a Demo
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-500" /> No
                  Credit Card Required
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-500" /> Secure
                  Cloud Based
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-500" /> 24/7
                  Support
                </span>
              </div>

              {/* Dashboard Mockup (Visual Anchor) */}
              <div className="relative mt-16 w-full max-w-5xl group">
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-emerald-100 to-transparent opacity-50 blur transition duration-500 group-hover:opacity-75"></div>
                <div className="relative rounded-xl border border-slate-200 bg-white p-2 shadow-2xl shadow-emerald-900/10">
                  <div className="aspect-video overflow-hidden rounded-lg bg-slate-50 relative">
                    {/* Abstract Dashboard UI */}
                    <div className="absolute inset-0 flex flex-col p-4 md:p-8">
                      {/* Top Nav */}
                      <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
                        <div className="flex gap-4">
                          <div className="h-6 w-6 rounded bg-emerald-600"></div>
                          <div className="h-6 w-32 rounded bg-slate-200"></div>
                        </div>
                        <div className="flex gap-2">
                          <div className="h-8 w-8 rounded-full bg-slate-200"></div>
                        </div>
                      </div>

                      {/* Content Grid */}
                      <div className="flex gap-6 h-full">
                        {/* Sidebar */}
                        <div className="hidden md:block w-48 rounded-lg bg-white border border-slate-100 shadow-sm p-4 space-y-3">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <div
                              key={i}
                              className="h-4 w-3/4 bg-slate-100 rounded"
                            ></div>
                          ))}
                        </div>

                        {/* Main Area */}
                        <div className="flex-1 flex flex-col gap-6">
                          {/* Stats Row */}
                          <div className="grid grid-cols-3 gap-4">
                            <div className="h-24 rounded-lg bg-emerald-50 border border-emerald-100 p-4">
                              <div className="h-8 w-8 bg-emerald-200 rounded mb-2"></div>
                              <div className="h-4 w-16 bg-emerald-200/50 rounded"></div>
                            </div>
                            <div className="h-24 rounded-lg bg-white border border-slate-100 p-4"></div>
                            <div className="h-24 rounded-lg bg-white border border-slate-100 p-4"></div>
                          </div>
                          {/* Big Chart Area */}
                          <div className="flex-1 rounded-lg bg-white border border-slate-100 shadow-sm p-4 flex items-end gap-2 px-8 pb-8">
                            {[40, 60, 45, 70, 80, 50, 90].map((h, i) => (
                              <div
                                key={i}
                                style={{ height: `${h}%` }}
                                className="flex-1 bg-emerald-500 rounded-t-sm opacity-80 hover:opacity-100 transition-opacity"
                              ></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Floating Badge */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                      <span className="flex items-center gap-2 rounded-full bg-white/90 px-6 py-3 text-sm font-bold shadow-xl text-emerald-800 backdrop-blur-md border border-white/50">
                        <LayoutDashboard size={18} /> Dashboard Preview
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Who is Study Lib For? --- */}
        <section id="solutions" className="py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Built for the Entire Ecosystem
              </h2>
              <p className="mt-4 text-lg text-slate-600">
                Study Lib isn&apos;t just for admins—it connects everyone.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {/* Library Owners */}
              <div className="group rounded-2xl border border-slate-100 bg-slate-50 p-8 transition-all hover:bg-white hover:shadow-xl hover:shadow-emerald-100/50 hover:-translate-y-1 hover:border-emerald-100">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-200">
                  <LayoutDashboard />
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900">
                  For Library Owners
                </h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 text-emerald-600 shrink-0"
                    />{" "}
                    Full business control
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 text-emerald-600 shrink-0"
                    />{" "}
                    Seat & Shift Allocation
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 text-emerald-600 shrink-0"
                    />{" "}
                    Revenue & Fee Reports
                  </li>
                </ul>
              </div>

              {/* Students */}
              <div className="group rounded-2xl border border-slate-100 bg-slate-50 p-8 transition-all hover:bg-white hover:shadow-xl hover:shadow-emerald-100/50 hover:-translate-y-1 hover:border-emerald-100">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-200">
                  <Users />
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900">
                  For Students
                </h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 text-emerald-500 shrink-0"
                    />{" "}
                    Personal Dashboard
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 text-emerald-500 shrink-0"
                    />{" "}
                    Fee Status & Receipts
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 text-emerald-500 shrink-0"
                    />{" "}
                    Attendance History
                  </li>
                </ul>
              </div>

              {/* Staff */}
              <div className="group rounded-2xl border border-slate-100 bg-slate-50 p-8 transition-all hover:bg-white hover:shadow-xl hover:shadow-emerald-100/50 hover:-translate-y-1 hover:border-emerald-100">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-600 text-white shadow-lg shadow-teal-200">
                  <ShieldCheck />
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900">
                  For Staff
                </h3>
                <ul className="space-y-3 text-slate-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 text-teal-600 shrink-0"
                    />{" "}
                    Mark Attendance
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 text-teal-600 shrink-0"
                    />{" "}
                    Manage Student Queries
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle
                      size={18}
                      className="mt-0.5 text-teal-600 shrink-0"
                    />{" "}
                    Daily Activity Logs
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* --- Features Grid --- */}
        <section id="features" className="py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
              <span className="text-emerald-600 font-bold uppercase tracking-wider text-xs">
                Features
              </span>
              <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                Everything You Need to Run Smoothly
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Users,
                  title: "Student Management",
                  desc: "Digital profiles with photos, ID proofs, and contact details.",
                },
                {
                  icon: LayoutDashboard,
                  title: "Seat Allocation",
                  desc: "Visual seat map. Drag and drop to assign shifts (Morning/Evening).",
                },
                {
                  icon: CreditCard,
                  title: "Fee Tracking",
                  desc: "Track pending dues, send reminders via WhatsApp/SMS, and generate receipts.",
                },
                {
                  icon: Clock,
                  title: "Biometric/QR Attendance",
                  desc: "Touchless entry or manual marking. Real-time in/out logs.",
                },
                {
                  icon: Smartphone,
                  title: "Mobile Responsive",
                  desc: "Access your library data from anywhere, on any device.",
                },
                {
                  icon: ShieldCheck,
                  title: "Role-Based Access",
                  desc: "Secure logins for Admins, Staff, and Students with specific permissions.",
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:border-emerald-200 hover:shadow-md transition-all group"
                >
                  <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <feature.icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- How It Works --- */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900">
                Get Started in 3 Simple Steps
              </h2>
            </div>

            <div className="relative grid gap-8 md:grid-cols-3">
              {/* Connector Line (Desktop) */}
              <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-100 -z-10"></div>

              {[
                {
                  num: "01",
                  title: "Create Account",
                  desc: "Sign up for a free trial. No technical setup required.",
                },
                {
                  num: "02",
                  title: "Setup Library",
                  desc: "Define your seats, shifts, and fee structure.",
                },
                {
                  num: "03",
                  title: "Add Students",
                  desc: "Onboard students and start managing automatically.",
                },
              ].map((step, i) => (
                <div key={i} className="text-center bg-white p-4">
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50 border-8 border-white shadow-lg mb-6 text-emerald-600">
                    <span className="text-3xl font-bold">{step.num}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Pricing --- */}
        <section id="pricing" className="py-24 bg-slate-50 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900">
                Simple, Transparent Pricing
              </h2>
              <p className="mt-4 text-slate-600">
                Choose the plan that fits your library size.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3 max-w-5xl mx-auto">
              {/* Starter */}
              <div className="rounded-2xl bg-white p-8 border border-slate-200 shadow-sm flex flex-col hover:border-emerald-300 transition-colors duration-300">
                <h3 className="text-lg font-semibold text-slate-900">
                  Starter
                </h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-bold text-slate-900">
                    ₹499
                  </span>
                  <span className="text-slate-500">/month</span>
                </div>
                <p className="text-sm text-slate-600 mb-6">
                  Perfect for small libraries just starting out.
                </p>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "Up to 50 Students",
                    "Basic Dashboard",
                    "Fee Management",
                    "Email Support",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center text-sm text-slate-700"
                    >
                      <CheckCircle
                        size={16}
                        className="text-emerald-600 mr-2"
                      />{" "}
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="w-full rounded-lg border border-emerald-600 py-3 text-sm font-semibold text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer">
                  Start Free Trial
                </button>
              </div>

              {/* Professional */}
              <div className="relative rounded-2xl bg-emerald-900 p-8 border border-emerald-800 shadow-xl flex flex-col transform scale-105 z-10">
                <div className="absolute top-0 right-0 -mt-3 mr-3 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white uppercase tracking-wide shadow-md">
                  Popular
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Professional
                </h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-bold text-white">₹999</span>
                  <span className="text-emerald-200">/month</span>
                </div>
                <p className="text-sm text-emerald-200 mb-6">
                  For growing libraries needing automation.
                </p>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "Unlimited Students",
                    "Staff Login Access",
                    "WhatsApp Notifications",
                    "Advanced Reports",
                    "Priority Support",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center text-sm text-emerald-100"
                    >
                      <CheckCircle
                        size={16}
                        className="text-emerald-400 mr-2"
                      />{" "}
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="w-full rounded-lg bg-emerald-500 py-3 text-sm font-semibold text-white hover:bg-emerald-600 transition-colors shadow-lg cursor-pointer">
                  Start Free Trial
                </button>
              </div>

              {/* Enterprise */}
              <div className="rounded-2xl bg-white p-8 border border-slate-200 shadow-sm flex flex-col hover:border-emerald-300 transition-colors duration-300">
                <h3 className="text-lg font-semibold text-slate-900">
                  Enterprise
                </h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-bold text-slate-900">
                    Custom
                  </span>
                </div>
                <p className="text-sm text-slate-600 mb-6">
                  For multi-branch chains.
                </p>
                <ul className="space-y-4 mb-8 flex-1">
                  {[
                    "Multi-Branch Support",
                    "Custom Branding",
                    "API Access",
                    "Dedicated Account Manager",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center text-sm text-slate-700"
                    >
                      <CheckCircle
                        size={16}
                        className="text-emerald-600 mr-2"
                      />{" "}
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="w-full rounded-lg border border-emerald-600 py-3 text-sm font-semibold text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* --- Contact Us (Replaces FAQ) --- */}
        <section id="contact" className="py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Contact Info */}
              <div>
                <span className="text-emerald-600 font-bold uppercase tracking-wider text-xs">
                  Contact Us
                </span>
                <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl mb-6">
                  Let’s Start a Conversation
                </h2>
                <p className="text-lg text-slate-600 mb-10">
                  Have questions about setting up Study Lib for your library?
                  Our team is ready to help you digitize your operations.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 h-12 w-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Email Us</h4>
                      <p className="text-slate-600 text-sm mb-1">
                        Our friendly team is here to help.
                      </p>
                      <a
                        href="mailto:support@studylib.in"
                        className="text-emerald-600 font-semibold hover:underline"
                      >
                        support@studylib.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="shrink-0 h-12 w-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Visit Us</h4>
                      <p className="text-slate-600 text-sm mb-1">
                        Come say hello at our office HQ.
                      </p>
                      <p className="text-slate-900 font-medium">
                        123 Tech Park, Sector 5, Bangalore, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="shrink-0 h-12 w-12 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Call Us</h4>
                      <p className="text-slate-600 text-sm mb-1">
                        Mon-Fri from 9am to 6pm.
                      </p>
                      <a
                        href="tel:+919876543210"
                        className="text-emerald-600 font-semibold hover:underline"
                      >
                        +91 98765 43210
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm">
                <form className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label
                        htmlFor="first-name"
                        className="text-sm font-semibold text-slate-900"
                      >
                        First name
                      </label>
                      <input
                        id="first-name"
                        className="w-full rounded-lg border-slate-200 px-4 py-2.5 text-sm focus:border-emerald-500 focus:ring-emerald-500 outline-none border transition-colors"
                        placeholder="Rahul"
                        type="text"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="last-name"
                        className="text-sm font-semibold text-slate-900"
                      >
                        Last name
                      </label>
                      <input
                        id="last-name"
                        className="w-full rounded-lg border-slate-200 px-4 py-2.5 text-sm focus:border-emerald-500 focus:ring-emerald-500 outline-none border transition-colors"
                        placeholder="Sharma"
                        type="text"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="text-sm font-semibold text-slate-900"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      className="w-full rounded-lg border-slate-200 px-4 py-2.5 text-sm focus:border-emerald-500 focus:ring-emerald-500 outline-none border transition-colors"
                      placeholder="rahul@example.com"
                      type="email"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-semibold text-slate-900"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      className="w-full rounded-lg border-slate-200 px-4 py-2.5 text-sm focus:border-emerald-500 focus:ring-emerald-500 outline-none border transition-colors min-h-30"
                      placeholder="Tell us about your library..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700 cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* --- CTA Footer --- */}
        <section className="py-24 bg-emerald-300 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl font-bold text-white sm:text-4xl mb-6">
              Ready to Digitize Your Study Library?
            </h2>
            <p className="text-emerald-100 mb-10 text-lg max-w-2xl mx-auto">
              Join hundreds of library owners who have simplified their
              management with Study Lib.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="bg-white text-emerald-600 px-8 py-3.5 rounded-full font-bold hover:bg-emerald-50 transition-colors shadow-lg cursor-pointer"
              >
                Start Free Trial
              </Link>
              <Link
                href="/demo"
                className="bg-transparent border border-white text-white px-8 py-3.5 rounded-full font-bold hover:bg-white/10 transition-colors cursor-pointer"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
