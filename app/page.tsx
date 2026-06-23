"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Compass, 
  ShieldCheck, 
  Award, 
  Truck, 
  HeartPulse, 
  Send, 
  Search, 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  Plus, 
  X, 
  ArrowRight, 
  Star, 
  Building2, 
  Sliders, 
  Settings2, 
  Activity, 
  Menu, 
  MessageSquare,
  Sparkles,
  Info,
  ChevronDown,
  ClipboardList
} from "lucide-react";

import heroShowcase from "../src/assets/images/dana_hero_showcase_1782052423236.jpg";
import clinicalVentilator from "../src/assets/images/clinical_ventilator_1782052455496.jpg";
import ambulanceInterior from "../src/assets/images/ambulance_interior_1782052480706.jpg";
import hospitalBed from "../src/assets/images/hospital_bed_1782052498481.jpg";
import defibrillatorAed from "../src/assets/images/defibrillator_aed_1782052519107.jpg";
import ambulanceAssembly from "../src/assets/images/ambulance_assembly_1782052540288.jpg";

// Types for components
interface PartnerShip {
  name: string;
  year: string;
  ambulances: number | string;
  details: string;
  category: "drilling" | "hospital" | "other";
}

interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  specs: string[];
  description: string;
  isPopular?: boolean;
}

// Website logo component using the PNG logo asset from public/logo.png
const DanaLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <img
    src="/logo.png"
    className={className}
    alt="Dana Al Bahar logo"
    loading="eager"
    decoding="sync"
  />
);

// Equipment List Mock Database
const EQUIPMENT_DATABASE: EquipmentItem[] = [
  // Respiratory
  { id: "r1", name: "Heavy Duty Ventilator S9", category: "Respiratory Equipment", description: "Advanced high-acuity respiratory ventilator designed for critical ICU support and mobile emergency backup.", specs: ["Dual ventilation modes", "Integrated 10hr backup battery", "High resolution breathing diagnostics"], isPopular: true },
  { id: "r2", name: "Oxygen Concentrator O2-Max", category: "Respiratory Equipment", description: "Medical-grade 10L oxygen concentrator delivering pure, unfiltered vital support for continuous therapeutic care.", specs: ["96% oxygen concentration purity", "Ultra-quiet compressor system", "Adaptive flow digital controller"] },
  { id: "r3", name: "High-Flow Nebulizer Neb-X", category: "Respiratory Equipment", description: "Rapid aerosolization drug delivery nebulizer for swift respiratory remediation in acute care clinics.", specs: ["Variable particle spray sizing", "Continuous medication vessel", "Pediatric and Adult mask attachments"] },
  { id: "r4", name: "CPAP/BiPAP DreamFit System", category: "Respiratory Equipment", description: "Intelligent sleep apnea and emergency auxiliary pressure regulator with auto-adjusting airway algorithms.", specs: ["Resistive mask feedback loops", "Pristine heated tube technology", "Cloud monitoring compliance telemetry"] },
  { id: "r5", name: "Emergency Oxygen Rescue Kit", category: "Respiratory Equipment", description: "Fully integrated field regulator, breathing kit, and rugged aluminum tank setup for first-responder EMS trucks.", specs: ["Variable flow control dial (0.5 to 15L)", "Pneumatic high-pressure shockproof casing", "Manual resuscitation bag included"] },

  // Emergency & Critical Care
  { id: "e1", name: "LifeRescue Cardiac Defibrillator (AED)", category: "Emergency & Critical Care", description: "Smart automated external defibrillator featuring live voice instructions, high-energy biphasic shocks, and pediatric options.", specs: ["Dual-phase power correction technology", "Pediatric configuration switcher", "Immediate CPR cadence voice coach"], isPopular: true },
  { id: "e2", name: "Emergency Suction Unit Suct-5", category: "Emergency & Critical Care", description: "High-vacuum portable suction machine engineered for rapid liquid clearway in emergency field situations.", specs: ["Rugged oil-free vacuum piston", "1000ml autoclavable canister", "Analog vacuum regulation gauge"] },
  { id: "e3", name: "Intelligent Infusion Pump Syring-X", category: "Emergency & Critical Care", description: "Digital double-barrel micro-dose syringe pump for high precision critical fluid or anesthetic administration.", specs: ["0.1 ml/h flow micro-accuracy steps", "Dual-axis occlusion pressure warnings", "Built-in patient weight-based drug library"] },
  { id: "e4", name: "CrashRescue Trauma Trolley", category: "Emergency & Critical Care", description: "Heavy-duty modular EMS crash cart equipped with quick-locking drawers, IV pole, and oxygen tank clamps.", specs: ["Stainless steel secure frame rails", "Central locking key system", "Removable clinical organizing tray partitions"] },

  // Hospital Furniture
  { id: "f1", name: "ICU Multi-Section Electric Bed", category: "Hospital Furniture", description: "Digital high-comfort medical bed with multi-position adjustments, integrated scales, and electronic nurse panel control.", specs: ["Trendelenburg electronic adjustments", "Dual side remote controllers", "Antimicrobial surface coating"], isPopular: true },
  { id: "f2", name: "Pristine Ward Electric Bed", category: "Hospital Furniture", description: "Affordable and elegant dual-motor electric bed designed to maximize comfort in normal medical recovery wards.", specs: ["Adjustable backrest & leg section panels", "Central braking safety wheels", "Foldable powder-coated protective rails"] },
  { id: "f3", name: "Clinical Examination Couch", category: "Hospital Furniture", description: "Durable medical couch featuring manual backrest tilt, high-density padding, and easy-clean leatherette surface.", specs: ["Dual density medical foam stuffing", "Heavy duty steel tube footlegs", "Integrated paper roll dispenser rod"] },
  { id: "f4", name: "Overbed Patient Table OBT-4", category: "Hospital Furniture", description: "Sleek sliding height-adjustable table for patient dining and reading, suitable for all standard hospital beds.", specs: ["Gas-spring assisted height adjust lever", "Spill-proof molded absolute bounds", "Lockable smooth caster wheels"] },
  { id: "f5", name: "Anti-Stain Bedside Protective Cabinet", category: "Hospital Furniture", description: "Premium storage unit featuring a pull-out dining tray, drawer, and lower cupboard with safe lock mechanisms.", specs: ["Integrated heavy towel hanger bars", "Hidden safety medication locker unit", "Waterproof composite top paneling"] },

  // Patient Monitoring & Diagnostics
  { id: "m1", name: "Multi-Parameter 12\" Patient Monitor", category: "Patient Monitoring & Diagnostics", description: "High-definition multi-lead patient monitor for tracking ECG, SpO2, Non-Invasive Blood Pressure, Temperature, and Respiration.", specs: ["Large 12-inch color touch screen", "3-channel real-time waveform trace", "Programmable audiotone warning signals"], isPopular: true },
  { id: "m2", name: "Digital 12-Channel ECG Machine", category: "Patient Monitoring & Diagnostics", description: "Dynamic electrocardiograph with automatic analysis, integrated high-density thermal printing, and digital storage.", specs: ["Multi-lead display system analysis", "High-speed internal digital grid printer", "Rechargeable high capacity Li-ion power"] },
  { id: "m3", name: "Vital Signs Field Monitor Pro", category: "Patient Monitoring & Diagnostics", description: "A compact, lightweight vital signs monitor designed for swift spot-checks in clinical and mobile triage centers.", specs: ["Dynamic neonatal & adult modes", "Quick-measure temp probe in under 3s", "Shock resistant protective bumpers"] },
  { id: "m4", name: "Fingertip Medical Pulse Oximeter", category: "Patient Monitoring & Diagnostics", description: "High-accuracy personal pulse oximeter supporting dynamic waveform display and instant oxygen alarm alerts.", specs: ["Rotatable multi-view color screen", "Medical grade SpO2 sensor accuracy", "Compact dual AAA power configuration"] },

  // Mobility & Rehabilitation
  { id: "mo1", name: "Ultra-Lightweight Ergonomic Wheelchair", category: "Mobility & Rehabilitation", description: "Durable fold-away aluminum wheelchair with cushion seats, padded flip-back armrests, and dynamic hand brakes.", specs: ["High tensile quick-fold aluminum", "Removable comfort seat pads", "All-terrain rear inflation wheels"] },
  { id: "mo2", name: "Patient Rehabilitation Lift Pro", category: "Mobility & Rehabilitation", description: "Heavy-duty hydraulic hoist system designed for safe, effortless transfer of non-weight-bearing clinical patients.", specs: ["Dual-arc steel load support bars", "Manual hydraulic height leverage pump", "Comfortable soft mesh sling pad included"] },
  { id: "mo3", name: "Adjustable Pediatric Walker Frame", category: "Mobility & Rehabilitation", description: "Four-wheel assistive rehabilitation walker frame with variable drag control and interactive rest seating.", specs: ["Adjustable chest/forearm support pads", "Solid non-marking puncture-proof tires", "Rear wheel lock brake controls"] },

  // Surgical & Clinical Equipment
  { id: "s1", name: "Universal Operating Table SurgiTech", category: "Surgical & Clinical Equipment", description: "Advanced electro-hydraulic surgical table configured for precise positioning in generalized or cardiothoracic operations.", specs: ["360 degree base rotation locks", "X-ray transparent tabletop panels", "Independent head/leg section articulators"] },
  { id: "s2", name: "High-Lux LED Surgical Ceiling Light", category: "Surgical & Clinical Equipment", description: "Variable focus shadowless surgical lighting with cool-beam illumination and multiple luminance scales.", specs: ["160,000 Lux peak beam density", "Endomode ambient light switcher", "Sterilizable focus positioning handle"] },

  // Home Healthcare Products
  { id: "h1", name: "Premium Comfort Adult Diapers Case", category: "Home Healthcare Products", description: "Hypoallergenic ultra-high absorption adult protection diapers for severe incontinence management.", specs: ["Double layer leak defense barrier", "Wetness dynamic indicator lines", "Stretchable repositionable secure tape tabs"] },
  { id: "h2", name: "SoftTouch Quilted Underpads (Pack)", category: "Home Healthcare Products", description: "High absorption fluid defense sheets protecting beds and furniture with non-irritating woven textures.", specs: ["Waterproof backing slide barrier", "Fast absorbent gel core technology", "Gentle skin-safe soft top layer"] },

  // Consumables & Disposables
  { id: "c1", name: "Medical Nitrile Gloves Box (100pcs)", category: "Consumables & Disposables", description: "Powder-free, medical-grade exam gloves offering superlative feedback tactile sensitivity and chemical defense.", specs: ["Exceptional structural tear strength", "Micro-textured grip fingertips", "Hypoallergenic non-latex composition"] },
  { id: "c2", name: "3-Ply Surgical Earloop Masks Box", category: "Consumables & Disposables", description: "High fluid filtering surgical face masks offering excellent breathability and nose-bridge molding.", specs: ["Certified BFE & PFE > 98%", "Ultrasonic welded soft ear loops", "Fluid-resistant outer barrier layer"] }
];

// Ambulance conversion models
const AMBULANCE_MODELS = [
  {
    type: "Type I",
    title: "Heavy-Duty Modular Ambulance",
    chassis: "F-350 / F-450 Custom Truck Chassis",
    description: "Built for harsh desert oilfields and drilling site emergency transport. Features a square modular cabin transfer system mounted onto a powerful, high-performance truck chassis.",
    features: [
      "Heavy duty 4x4 offroad capability ideal for drilling sites",
      "Full climate insulated box keeping interior under 22°C (Kuwait proof)",
      "High volume dual action oxygen manifold rail system",
      "Advanced shock-absorption stretcher mount platform"
    ],
    image: ambulanceAssembly.src
  },
  {
    type: "Type II",
    title: "Vivid Van-Type City Ambulance",
    chassis: "Toyota HiAce / Ford Transit Custom Van",
    description: "Designed for rapid emergency action and swift transport through dense metropolitan traffic in Kuwait. Focused on agility, fuel efficiency, and compact design.",
    features: [
      "Streamlined aerodynamic low-roof or high-roof dimensions",
      "Easy-slide double action side doors for direct access",
      "Engineered compact oxygen cylinder storage locks",
      "Dynamic emergency strobe and lighting warning network"
    ],
    image: heroShowcase.src
  },
  {
    type: "Type III",
    title: "Modular Integrated Cutaway Box",
    chassis: "Chevrolet Express / GMC Savana Cutaway",
    description: "Offers maximum room and seamless cab-to-compartment flow. Combines a modular ambulance box structure configured onto a cutaway van chassis for general city and clinical fleets.",
    features: [
      "Open pathway partition allowing direct cab-cabin walk-through",
      "Expansive space for secondary critical telemetry setup",
      "Integrated heavy life-support electronic inverter system",
      "Exterior integrated access bins for fast response gear"
    ],
    image: ambulanceInterior.src
  }
];

// Partnerships and Fleet History Data
const PARTNERSHIPS_DATA: PartnerShip[] = [
  { name: "Burgan Drilling", year: "2020", ambulances: 5, details: "Supplied heavy duty off-road Type I ambulances to remote drilling sites.", category: "drilling" },
  { name: "Nabor Drilling", year: "2021 - 2022", ambulances: 3, details: "Delivered emergency response fleet support units and expanded high-mobility rescue vehicles for remote oil rig zones.", category: "drilling" },
  { name: "Kuwait Drilling", year: "2022 - 2023", ambulances: 6, details: "Completed robust custom conversion frameworks and critical life-support field units for high-risk exploration sectors.", category: "drilling" },
  { name: "Grey Wolf", year: "2023", ambulances: 2, details: "Designed compact medical transit vehicles for industrial staff.", category: "drilling" },
  { name: "John Energy", year: "Continuous", ambulances: "Conversion Sync", details: "Integration and medical hardware conversions.", category: "drilling" },
  { name: "Sinopec", year: "2023", ambulances: 5, details: "Supplied 5 high-spec emergency response rigs for extensive desert fields.", category: "drilling" },
  { name: "Sinoterva", year: "Continuous", ambulances: "Custom Fitouts", details: "Interior cabinetry and life-support modules.", category: "drilling" },
  { name: "Action Drilling", year: "Service", ambulances: "Rental Fleet", details: "Continuous customized rental ambulances and maintenance support.", category: "drilling" },
  { name: "GNDC", year: "Ongoing", ambulances: "Fleet Support", details: "Emergency transport solutions for specialized staff.", category: "drilling" },
  
  // Hospital Partners
  { name: "Dar Al Shifa Hospital", year: "Clinical Partner", ambulances: "Hospital Fleet", details: "Delivered high-care ICU beds, monitors, and transport fixtures.", category: "hospital" },
  { name: "Al Salam Hospital", year: "Clinical Partner", ambulances: "ICU Equip", details: "Integrated patient monitoring systems and emergency trolleys.", category: "hospital" },
  { name: "Al Mosad Hospital", year: "Clinical Partner", ambulances: "Rapid Care", details: "Supplied essential ventilators, oxygen therapy, and furniture.", category: "hospital" },
  { name: "Kuwait Hospital", year: "Clinical Partner", ambulances: "Equipment Sync", details: "Full fitting of wards with electric state-of-the-art beds.", category: "hospital" },
  { name: "Metro Medical", year: "Clinical Partner", ambulances: "Consumables", details: "Regular supplier of essential medical disposables and diagnostic devices.", category: "hospital" }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All Products");
  
  // Contact form state
  const [contactName, setContactName] = useState<string>("");
  const [contactEmail, setContactEmail] = useState<string>("");
  const [contactPhone, setContactPhone] = useState<string>("");
  const [contactMessage, setContactMessage] = useState<string>("");
  const [contactTopic, setContactTopic] = useState<string>("General Medical Equipment");
  const [formSuccess, setFormSuccess] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  // Field-specific validation errors state
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    phone?: string;
    email?: string;
    message?: string;
  }>({});

  // Unique categories helper
  const categoryFilters = [
    "All Products",
    "Respiratory Equipment",
    "Emergency & Critical Care",
    "Hospital Furniture",
    "Patient Monitoring & Diagnostics",
    "Mobility & Rehabilitation",
    "Surgical & Clinical Equipment",
    "Home Healthcare Products",
    "Consumables & Disposables"
  ];

  // Filtered equipment database
  const filteredEquipment = EQUIPMENT_DATABASE.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === "All Products" || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  // Contact Page Form Submit via FormSubmit.co AJAX with field-specific validation
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset previous errors
    setFieldErrors({});
    setSubmissionError(null);

    const errors: { name?: string; phone?: string; email?: string; message?: string } = {};

    // Validate Name
    if (!contactName.trim()) {
      errors.name = "Full Name is required.";
    } else if (contactName.trim().length < 3) {
      errors.name = "Full Name must be at least 3 characters long.";
    }

    // Validate Phone (At least 8 numeric digits)
    const phoneDigits = contactPhone.replace(/\D/g, "");
    if (!contactPhone.trim()) {
      errors.phone = "Mobile / WhatsApp Number is required.";
    } else if (phoneDigits.length < 8) {
      errors.phone = "Please enter a valid active phone number (at least 8 digits).";
    }

    // Validate Email (Optional, but if given, must be a standard format)
    if (contactEmail.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(contactEmail.trim())) {
        errors.email = "Please enter a valid email address (e.g. name@example.com).";
      }
    }

    // Validate Detailed Message
    if (!contactMessage.trim()) {
      errors.message = "Detailed message is required to submit your inquiry.";
    } else if (contactMessage.trim().length < 10) {
      errors.message = "Please write a more detailed message (minimum 10 characters).";
    }

    // Stop if there are any validation errors
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/danaalbaharmed@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          "Sender Name": contactName,
          "Mobile/WhatsApp": contactPhone,
          "Email Address": contactEmail || "Not Provided",
          "Inquiry Category": contactTopic,
          "Detailed Message": contactMessage || "No message",
          "_subject": `New Contact Inquiry: ${contactTopic} - ${contactName}`,
          "_replyto": contactEmail || undefined,
        })
      });

      if (!response.ok) {
        throw new Error("The form submission service returned an error. Please check your connection and try again.");
      }

      await response.json();
      setFormSuccess(true);
      
      setTimeout(() => {
        setContactName("");
        setContactEmail("");
        setContactPhone("");
        setContactMessage("");
        setFormSuccess(false);
      }, 7000);
    } catch (err: any) {
      setSubmissionError(err?.message || "There was a network transmission error. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between" id="app-root">
      
      {/* Top Professional Urgent Highlight / Announcement Bar */}
      <div className="bg-slate-900 text-slate-100 text-xs py-2 px-4 border-b border-slate-800" id="announcement-bar">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="hidden md:flex items-center gap-2 font-mono text-[11px] text-sky-400">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-sky-500 animate-pulse" />
            <span>SPECIALIZED RESPIRATORY & EMS DISTRIBUTOR • KUWAIT</span>
          </div>
          <div className="flex items-center gap-5 text-slate-400">
            <a href="tel:+96599904905" className="flex items-center gap-1 hover:text-sky-400 transition">
              <Phone className="w-3.5 h-3.5 text-[#0ea5e9]" />
              <span>+965 99904905</span>
            </a>
            <span className="hidden md:inline text-slate-700">|</span>
            <a href="mailto:danaalbaharmed@gmail.com" className="flex items-center gap-1 hover:text-sky-400 transition">
              <Mail className="w-3.5 h-3.5 text-[#0ea5e9]" />
              <span>danaalbaharmed@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Responsive Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur shadow-sm border-b border-slate-200" id="site-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          
          {/* Majestic Logo Branding */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => { setActiveTab("home"); window.scrollTo(0,0); }}
            id="brand-logo-container"
          >
            <DanaLogo className="w-12 h-12 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-tight text-slate-900 tracking-tight group-hover:text-[#0ea5e9] transition">
                DANA AL BAHAR
              </span>
              <span className="text-[10px] font-mono tracking-widest text-[#0ea5e9] uppercase leading-none mt-0.5 font-bold">
                Medical & Ambulance Solutions
              </span>
            </div>
          </div>

          {/* Desktop Responsive Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-1" id="desktop-nav">
            {[
              { id: "home", label: "Home" },
              { id: "about", label: "About" },
              { id: "services", label: "Services" },
              { id: "contact", label: "Contact" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); window.scrollTo(0,0); }}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition duration-200 flex items-center gap-1.5 ${
                  activeTab === tab.id 
                    ? "text-[#0284c7] font-semibold" 
                    : "text-slate-600 hover:text-[#0284c7] hover:bg-[#f0f9ff]"
                }`}
                id={`nav-${tab.id}`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="active-navigation-pill" 
                    className="absolute inset-0 bg-[#0ea5e9]/10 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Cart Icon & Mobile menu button */}
          <div className="flex items-center gap-3" id="header-actions">
            
            {/* Mobile Navigation Trigger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl border border-[#E2E8DF] hover:bg-[#F0F4EE] text-[#2D332F] focus:outline-none"
              aria-label="Toggle navigation menu"
              id="mobile-menu-trigger"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-white border-t border-[#E2E8DF] overflow-hidden shadow-inner uppercase"
              id="mobile-nav-panel"
            >
              <div className="px-5 py-4 flex flex-col gap-2 font-mono text-xs">
                {[
                  { id: "home", label: "Home" },
                  { id: "about", label: "About" },
                  { id: "services", label: "Services" },
                  { id: "contact", label: "Contact" }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                      window.scrollTo(0,0);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg flex justify-between items-center transition ${
                      activeTab === tab.id 
                        ? "bg-[#f0f9ff] text-[#0284c7] font-bold" 
                        : "text-slate-600 hover:bg-[#f0f9ff]"
                    }`}
                    id={`mobile-nav-btn-${tab.id}`}
                  >
                    <span>{tab.label}</span>
                    <ChevronRight className="w-4 h-4 text-[#0284c7]" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Tabbed Layout Pages */}
      <main className="flex-grow" id="main-content">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: HOME PAGE */}
          {activeTab === "home" && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col"
              id="home-view"
            >
              {/* Premium Luxury Hero Section */}
              <section className="relative py-20 px-6 overflow-hidden bg-[#0a192f] text-white" id="hero-banner">
                {/* Visual geometric accent background */}
                <div className="absolute inset-0 opacity-10 mix-blend-color-dodge bg-[radial-gradient(#0ea5e9_1px,transparent_1px)] [background-size:24px_24px]" />
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#0ea5e9]/10 rounded-full blur-3xl -z-10" />

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                  <div className="lg:col-span-7 flex flex-col text-left">
                    
                    {/* Tiny premium badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/25 w-fit mb-6 text-sky-300 font-mono text-xs font-semibold">
                      <ShieldCheck className="w-4 h-4 text-sky-400" />
                      <span>HEALTHCARE AND INDUSTRIAL EMERGENCY SOLUTIONS</span>
                    </div>

                    <h1 className="font-display font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight" id="hero-title">
                      High-Quality Medical Equipment & Special <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-[#7dd3fc] italic">Ambulance Assembly</span>
                    </h1>
                    
                    <p className="mt-6 text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
                      Dana Al Bahar specializes in clinical respiratory ventilation systems, emergency life-saving equipment, and field ambulance conversions tailored for hospitals and rigorous oilfield drilling zones in Kuwait.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => { setActiveTab("services"); window.scrollTo(0,0); }}
                        className="px-8 py-4 rounded-xl bg-[#0ea5e9] hover:bg-[#0284c7] font-bold transition flex items-center justify-center gap-2 group text-white shadow-lg shadow-sky-500/10 cursor-pointer"
                        id="hero-cta-explore"
                      >
                        Explore Catalog
                        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                      </button>
                      <button
                        onClick={() => { setActiveTab("contact"); window.scrollTo(0,0); }}
                        className="px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 font-bold border border-slate-700 transition flex items-center justify-center gap-2 text-white cursor-pointer"
                        id="hero-cta-contact"
                      >
                        Contact Our Team
                      </button>
                    </div>

                  </div>

                  {/* Right Column: Custom Clean Corporate Medical Image Panel */}
                  <div className="lg:col-span-5 relative" id="hero-visual-container">
                    <div className="relative rounded-3xl overflow-hidden h-96 w-full shadow-2xl border border-slate-700/50">
                      <img 
                        src={heroShowcase.src} 
                        alt="Dana Al Bahar Medical Equipment" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent p-6 flex flex-col justify-end text-left">
                        <span className="text-[10px] font-mono text-sky-400 font-bold uppercase">CERTIFIED MEDICAL HARDWARE</span>
                        <h4 className="font-display font-serif font-bold text-lg text-white mt-1">Kuwait Rig & Clinic Ready</h4>
                        <p className="text-slate-400 text-xs mt-1">Providing state-of-the-art emergency support and ambulance services companies trust across Kuwait.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Three Pillared Core Differentiators */}
              <section className="py-16 px-6 max-w-7xl mx-auto" id="pillars-highlights">
                <div className="text-center max-w-3xl mx-auto mb-12">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0ea5e9]">
                    Why Dana Al Bahar
                  </span>
                  <h2 className="font-display font-serif font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2">
                    Delivering Critical Life Safety & Emergency Infrastructure
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-4 leading-normal">
                    We combine precision-engineered products with dynamic Kuwait field mechanical conversions that exceed demanding healthcare and safety specifications.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Pillar 1 */}
                  <div className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-slate-200 shadow-sm hover:shadow-md transition duration-200 text-left flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-[#f0f9ff] flex items-center justify-center text-[#0ea5e9] mb-6">
                        <HeartPulse className="w-6 h-6" />
                      </div>
                      <h3 className="font-display font-bold text-xl text-slate-900">Respiratory Pioneers</h3>
                      <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                        Continuous ventilators, oxygen therapy generators, respiratory masks, and nebulizers. Supporting compromised breathing in home-care and hospital patients.
                      </p>
                    </div>
                    <button
                      onClick={() => { setSelectedCategory("Respiratory Equipment"); setActiveTab("services"); window.scrollTo(0,0); }}
                      className="mt-6 text-[#0ea5e9] hover:text-[#0284c7] text-xs font-bold font-mono tracking-wider flex items-center gap-1 group cursor-pointer"
                    >
                      EXPLORE RESPIRATORY <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>

                  {/* Pillar 2 */}
                  <div className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-slate-200 shadow-sm hover:shadow-md transition duration-200 text-left flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-[#f0f9ff] flex items-center justify-center text-[#0ea5e9] mb-6">
                        <Truck className="w-6 h-6" />
                      </div>
                      <h3 className="font-display font-bold text-xl text-slate-900">Custom Ambulance Conversions</h3>
                      <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                        Heavy engineering for F-350 trucks or HiAce vans. Interior clinical fiberglass layouts, advanced lighting networks, oxygen conduits, and integrated storage bins.
                      </p>
                    </div>
                    <button
                      onClick={() => { setSelectedCategory("All Products"); setActiveTab("services"); window.scrollTo(0,0); }}
                      className="mt-6 text-[#0ea5e9] hover:text-[#0284c7] text-xs font-bold font-mono tracking-wider flex items-center gap-1 group cursor-pointer"
                    >
                      EXPLORE AMBULANCES <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>

                  {/* Pillar 3 */}
                  <div className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-slate-200 shadow-sm hover:shadow-md transition duration-200 text-left flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-[#f0f9ff] flex items-center justify-center text-[#0ea5e9] mb-6">
                        <Award className="w-6 h-6" />
                      </div>
                      <h3 className="font-display font-bold text-xl text-slate-900">Drilling & EMS Approved</h3>
                      <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                        Supplying Burgan, Kuwait Drilling, and Sinopec on harsh rig fields. Designed for temperature extremes of up to 55°C, ensuring continuous climate control.
                      </p>
                    </div>
                    <button
                      onClick={() => { setActiveTab("about"); window.scrollTo(0,0); }}
                      className="mt-6 text-[#0ea5e9] hover:text-[#0284c7] text-xs font-bold font-mono tracking-wider flex items-center gap-1 group cursor-pointer"
                    >
                      VIEW RECENT FLEETS <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </section>

              {/* Showcase Image Row matching logo and colors (Facility & Workshop Branding) */}
              <section className="bg-slate-100/50 border-y border-slate-200 py-16 px-6" id="facility-showcase">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left block describing the Kuwait workshop and assembly standards */}
                  <div className="lg:col-span-5 text-left">
                    <span className="text-xs font-mono font-bold text-[#0ea5e9] uppercase tracking-wider block">
                      Local Assembly & Custom Craft
                    </span>
                    <h2 className="font-display font-serif font-extrabold text-3xl text-slate-950 mt-2 leading-tight">
                      High-Precision Kuwait Workshops
                    </h2>
                    <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed">
                      Our dynamic maintenance facility specializes in medical gas planning, vehicle safety conversions, custom interior cabinetry, and diagnostic calibrations. All devices undergo tests mirroring international EMS protocols.
                    </p>
                    
                    {/* Specific details points */}
                    <div className="mt-8 flex flex-col gap-3 font-mono text-xs text-slate-700">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#0ea5e9] mt-0.5 shrink-0" />
                        <span>Dynamic temperature insulation using fire-retardant composites.</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#0ea5e9] mt-0.5 shrink-0" />
                        <span>Stable oxygen storage networks optimized for vibration dampening.</span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#0ea5e9] mt-0.5 shrink-0" />
                        <span>Certified electrical inverters supplying constant ICU ventilator loops.</span>
                      </div>
                    </div>

                    <div className="mt-8">
                      <a
                        href="https://maps.google.com/?q=29.315943,47.932209"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#0ea5e9] font-bold hover:text-[#0284c7] text-sm transition"
                      >
                        <MapPin className="w-4 h-4" />
                        <span>View workshop coordinates: 29.315943, 47.932209</span>
                      </a>
                    </div>
                  </div>

                  {/* Right side visual collage of medical equipment categories */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="relative rounded-2xl overflow-hidden h-60 bg-slate-950 group shadow border border-slate-200">
                      <img 
                        src={clinicalVentilator.src} 
                        alt="Advanced respiratory instruments" 
                        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-transparent flex items-end p-5">
                        <div>
                          <span className="text-[10px] font-mono text-sky-400 font-bold uppercase block">PRODUCT DIRECTIVE</span>
                          <span className="font-display font-semibold text-white text-base">Continuous ICU Ventilators</span>
                        </div>
                      </div>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden h-60 bg-slate-950 group shadow border border-slate-200">
                      <img 
                        src={ambulanceInterior.src} 
                        alt="High-spec custom ambulance conversion" 
                        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-transparent flex items-end p-5">
                        <div>
                          <span className="text-[10px] font-mono text-sky-400 font-bold uppercase block">ASSEMBLY SHOWCASE</span>
                          <span className="font-display font-semibold text-white text-base">Ambulance Interior Fits</span>
                        </div>
                      </div>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden h-60 bg-slate-950 group shadow border border-slate-200">
                      <img 
                        src={hospitalBed.src} 
                        alt="Premium Hospital Ward Furniture" 
                        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-transparent flex items-end p-5">
                        <div>
                          <span className="text-[10px] font-mono text-sky-400 font-bold uppercase block">WARD MOBILIZATION</span>
                          <span className="font-display font-semibold text-white text-base">ICU beds & Cardiac Monitors</span>
                        </div>
                      </div>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden h-60 bg-slate-950 group shadow border border-slate-200">
                      <img 
                        src={defibrillatorAed.src} 
                        alt="Trauma responders gear" 
                        className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-transparent flex items-end p-5">
                        <div>
                          <span className="text-[10px] font-mono text-sky-400 font-bold uppercase block">EMERGENCY FIRST RESPONSE</span>
                          <span className="font-display font-semibold text-white text-base">Defibrillator & AED Devices</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </section>

              {/* Quick interactive Ambulance Visualizer Section */}
              <section className="py-16 px-6 max-w-7xl mx-auto text-left" id="ambulance-visualizer">
                <div className="mb-10 text-center lg:text-left">
                  <span className="text-xs font-mono font-bold text-[#0ea5e9] block uppercase">Explore Our Ambulance Engineering</span>
                  <h2 className="font-display font-serif font-extrabold text-3xl text-slate-900 mt-2">Ambulance Manufacturing Specifications</h2>
                  <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl">
                    Dana Al Bahar designs and manufactures Type I, II, and III configurations conforming to regional healthcare standards. See how we fit-out based on chassis type:
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {AMBULANCE_MODELS.map((model, idx) => (
                    <div key={idx} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md duration-200">
                      <div>
                        <div className="h-44 relative bg-slate-950 overflow-hidden">
                          <img 
                            src={model.image} 
                            alt={model.title} 
                            className="w-full h-full object-cover opacity-90 hover:scale-105 duration-300 transition-transform" 
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-3 left-3">
                            <span className="px-2.5 py-1 rounded bg-white/95 text-[#0ea5e9] text-[10px] font-mono font-bold uppercase block w-fit shadow-sm">
                              {model.type}
                            </span>
                          </div>
                        </div>

                        <div className="p-6">
                          <h3 className="font-display font-bold text-xl text-slate-950">{model.title}</h3>
                          <p className="text-xs font-mono text-slate-500 mt-1 mr-auto text-left">Chassis: {model.chassis}</p>
                          <p className="text-slate-600 text-xs mt-3 leading-relaxed text-left">{model.description}</p>
                          
                          <div className="mt-5 space-y-2">
                            {model.features.map((feat, fIdx) => (
                              <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#0ea5e9] mt-0.5 shrink-0" />
                                <span className="text-left">{feat}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
                        <button
                          onClick={() => {
                            setActiveTab("contact");
                            setContactTopic(`${model.type} Ambulance Custom Project`);
                            window.scrollTo(0,0);
                          }}
                          className="w-full py-2 bg-[#0ea5e9] hover:bg-[#0284c7] text-white rounded text-xs font-semibold tracking-wider transition uppercase cursor-pointer"
                        >
                          Request Custom Design Quote
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Action Call Banner */}
              <section className="bg-slate-900 border border-slate-800 text-white rounded-3xl p-8 sm:p-12 mb-16 mx-6 max-w-7xl lg:mx-auto text-center sm:text-left relative overflow-hidden" id="dynamic-contact-cta">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8">
                  <div className="max-w-xl text-left">
                    <span className="text-xs font-mono text-sky-400 font-bold uppercase tracking-widest block">
                      OFFICIAL ENQUIRIES
                    </span>
                    <h2 className="font-display font-serif font-bold text-2xl sm:text-3xl text-white mt-2">
                      Ready to discuss your ambulance or clinical equipment project?
                    </h2>
                    <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
                      Connect with our Khaitan office today. Get custom technical specs, pricing models, rental quotes, and fleet conversion consultation from our certified technicians.
                    </p>
                  </div>
                  <div>
                    <button
                      onClick={() => { setActiveTab("contact"); window.scrollTo(0,0); }}
                      className="px-8 py-3.5 rounded-xl bg-white text-slate-950 hover:bg-slate-50 font-bold tracking-wider transition flex items-center gap-2 cursor-pointer shadow-lg"
                      id="contact-cta-trigger"
                    >
                      <Phone className="w-5 h-5 text-[#0ea5e9]" />
                      <span>Contact Us Now</span>
                    </button>
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* TAB 2: DETAILED CATALOG & CHANNELS */}
          {activeTab === "services" && (
            <motion.div
              key="services-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
              id="services-view"
            >
              <div className="text-center max-w-3xl mx-auto mb-10">
                <span className="text-xs font-mono font-bold text-[#0ea5e9] uppercase block">Certified Products Catalog</span>
                <h1 className="font-display font-serif font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2">
                  Specialized Medical Equipment Finder
                </h1>
                <p className="text-slate-600 text-sm sm:text-base mt-3">
                  Dana Al Bahar provides medical supplies to healthcare centers across Kuwait. Select a category or search our certified inventories to view and enquire about our products.
                </p>
              </div>

              {/* Interface Search and Filter Control */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between mb-8" id="catalog-controls">
                
                {/* Search Bar */}
                <div className="relative w-full md:max-w-md">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search equipment by name or details..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/20 focus:border-[#0ea5e9] bg-slate-50"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Print total found */}
                <div className="text-xs font-mono text-slate-500 uppercase shrink-0">
                  Showing {filteredEquipment.length} Clinical Solutions
                </div>

              </div>

              {/* Categories Sidebar & Content Grid layout */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8" id="catalog-grid-layout">
                
                {/* Categories filtering list */}
                <div className="lg:col-span-1 flex flex-col gap-1 text-left" id="categories-sidebar">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase px-3 mb-2 block">
                    Product Divisions
                  </span>
                  {categoryFilters.map((cat, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition cursor-pointer ${
                        selectedCategory === cat
                          ? "bg-[#0ea5e9] text-white"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                      id={`category-filter-btn-${idx}`}
                    >
                      {cat}
                    </button>
                  ))}

                  {/* Contact assistance box */}
                  <div className="mt-8 p-5 bg-slate-50 border border-slate-200 rounded-2xl text-xs">
                    <span className="font-display font-semibold text-slate-900 block">Need custom specifications?</span>
                    <p className="text-slate-600 mt-2 leading-relaxed">
                      If you require custom configurations not listed in our standard product inventory, let us assemble it for you.
                    </p>
                    <button 
                      onClick={() => setActiveTab("contact")}
                      className="mt-4 font-bold text-[#0ea5e9] hover:text-[#0284c7] flex items-center gap-1 cursor-pointer"
                    >
                      Contact us directly <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Interactive Equipment List */}
                <div className="lg:col-span-3">
                  {filteredEquipment.length === 0 ? (
                    <div className="bg-white border rounded-2xl p-12 text-center" id="no-results-box">
                      <HeartPulse className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                      <h3 className="font-display font-bold text-lg text-slate-900">No matching clinical products found</h3>
                      <p className="text-slate-500 text-sm mt-1">Try refining your search keyword or switching category filters.</p>
                      <button
                        onClick={() => { setSearchQuery(""); setSelectedCategory("All Products"); }}
                        className="mt-4 px-4 py-2 bg-slate-900 text-white text-xs rounded font-bold transition uppercase cursor-pointer"
                      >
                        Reset Search Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="products-cards-grid">
                      {filteredEquipment.map((item) => {
                        return (
                          <div 
                            key={item.id} 
                            className="p-6 bg-white rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all duration-200 flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex justify-between items-start gap-4">
                                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">
                                  {item.category}
                                </span>
                              </div>

                              <h3 className="font-display font-bold text-lg text-slate-950 mt-2 text-left">
                                    {item.name}
                              </h3>
                              <p className="text-slate-600 text-xs mt-2 text-left leading-relaxed">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>

              {/* Bottom ambulance services details section */}
              <div className="mt-16 bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-left shadow-sm" id="ambulance-other-services">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#0ea5e9] uppercase block">Ambulance Services & Life cycle support</span>
                    <h2 className="font-display font-serif font-extrabold text-2xl sm:text-3xl text-slate-900 mt-2">
                      Professional Fleet Conversion & Specialized Care
                    </h2>
                    <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                      Beyond high performance ambulance manufacturing, Dana Al Bahar secures deep mechanical support and conversion lifecycle support for Kuwaiti companies. Our emergency services include:
                    </p>

                    <div className="mt-6 space-y-4">
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-lg bg-[#f0f9ff] flex items-center justify-center shrink-0">
                          <Sliders className="w-5 h-5 text-[#0ea5e9]" />
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-slate-900 text-sm">Interior Fit-Out & Conversions</h4>
                          <p className="text-xs text-slate-500 mt-1">Fiberglass medical lining, storage cabinet configurations and anti-microbial treatments.</p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-lg bg-[#f0f9ff] flex items-center justify-center shrink-0">
                          <CompactingBoxIcon className="w-5 h-5 text-[#0ea5e9]" />
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-slate-900 text-sm">Oxygen Supply Conduits Integration</h4>
                          <p className="text-xs text-slate-500 mt-1">Multi-cylinder brackets, visual digital gauges and copper layout systems.</p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-lg bg-[#f0f9ff] flex items-center justify-center shrink-0">
                          <Settings2 className="w-5 h-5 text-[#0ea5e9]" />
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-slate-900 text-sm">Ambulance Rental & Fleet Care</h4>
                          <p className="text-xs text-slate-500 mt-1">We supply complete rental fleets & maintenance for clinics, hospitals, and heavy offroad extraction.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden h-96 bg-slate-950">
                    <img 
                      src={ambulanceAssembly.src} 
                      alt="Ambulance Conversion Workspace" 
                      className="w-full h-full object-cover opacity-85" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-8 flex flex-col justify-end text-left">
                      <span className="text-[10px] font-mono text-sky-300 font-bold uppercase">FLEET SUCCESS LOGISTICS</span>
                      <h3 className="font-display font-serif font-bold text-xl text-white mt-1">Rig Field Readiness</h3>
                      <p className="text-xs text-slate-300 mt-2 max-w-sm leading-relaxed">
                        Our technicians are experts in adapting Ford, Toyota, and Chevrolet heavy chassis to perform efficiently in tough Kuwait sand fields.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          )}

          {/* TAB 3: HISTORY & FLEET REGISTRY (About Us) */}
          {activeTab === "about" && (
            <motion.div
              key="about-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left"
              id="about-view"
            >
              {/* Header about */}
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-xs font-mono font-bold text-[#0ea5e9] uppercase block">Dana Al Bahar Profile</span>
                <h1 className="font-display font-serif font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2">
                  Our Legacy, Capabilities & Partnerships
                </h1>
                <p className="text-slate-600 text-sm sm:text-base mt-3">
                  Dana Al Bahar is committed to equipping clinics, hospitals, and heavy industrial oil fields across Kuwait with high-caliber clinical devices. Explore our historical milestones and partnership trust roster.
                </p>
              </div>

              {/* History Text Block and Logo Highlight */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16" id="about-intro">
                <div className="lg:col-span-7 space-y-5">
                  <h3 className="font-display font-serif font-bold text-2xl text-slate-950">
                    Specialized Kuwait Ambulance Fabrication & Supply Engine
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Dana Al Bahar Medical Equipment Company has emerged as a cornerstone of emergency medical product distribution and custom vehicle conversion in Kuwait. Our dedicated engineers design vehicles that adhere to strict EMS standards while responding to Kuwait&apos;s intense climate demand.
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    We maintain an unwavering focus on patient safety. This commitment is supported by our specialized partnership history with Kuwait&apos;s heavy drilling sectors (Burgan Drilling, Kuwait Drilling, Sinopec) and critical health care clinics (Dar Al Shifa, Al Salam) which select Dana Al Bahar to implement high-reliability rescue networks.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] font-mono text-slate-400 uppercase">OFFICE SPECIFICATION</span>
                      <span className="block font-display font-bold text-slate-900 text-sm mt-1">Office Number 7, Lawyer Complex</span>
                      <span className="text-xs text-[#0ea5e9]">Khaitan, Kuwait</span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-[10px] font-mono text-slate-400 uppercase">CONTACT BACKUP</span>
                      <span className="block font-display font-bold text-slate-900 text-sm mt-1">+965 99904905</span>
                      <span className="text-xs text-[#0ea5e9]">Active Mobile Support</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-8 text-white relative overflow-hidden flex flex-col items-center shadow-lg">
                  <div className="absolute inset-0 bg-[radial-gradient(#0ea5e9_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
                  <DanaLogo className="w-40 h-40 animate-pulse mb-6" />
                  <span className="text-xs font-mono text-sky-300 uppercase tracking-widest font-bold block mb-1">DANA AL BAHAR MEDICAL</span>
                  <p className="text-xs text-slate-300 font-mono text-center max-w-xs leading-relaxed">
                    Corporate Registry • Specialized Respiratory Diagnostics • Custom Industrial Off-Road Trauma Fleet Conversion
                  </p>
                </div>
              </div>

              {/* Interactive Timeline of Partnerships (Burgan Drilling, Nabor, Kuwait Drilling, Grey Wolf, Sinopec, etc.) */}
              <div className="mb-16" id="partnership-timeline">
                <div className="mb-8">
                  <span className="text-xs font-mono font-bold text-[#0ea5e9] uppercase block">Verified Fleet Success Records</span>
                  <h3 className="font-display font-serif font-bold text-2xl text-slate-950 mt-1">Ambulance Service & Partnerships Registry</h3>
                  <p className="text-slate-600 text-xs sm:text-sm mt-1">
                    An overview of the ambulances supplied and dynamic maintenance partnerships we have implemented:
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="partnerships-cards-grid">
                  {PARTNERSHIPS_DATA.map((partner, pIdx) => (
                    <div key={pIdx} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow duration-150 text-left flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center">
                          <span className="px-2 py-0.5 rounded bg-[#f0f9ff] text-[#0ea5e9] text-[10px] font-mono font-bold uppercase block w-fit">
                            {partner.category === "drilling" ? "Drilling Sector" : "Healthcare / Client"}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500 bg-slate-50 px-2.5 py-1 rounded border border-slate-100/50 font-semibold">
                            {partner.year}
                          </span>
                        </div>

                        <h4 className="font-display font-bold text-lg text-slate-900 mt-3">{partner.name}</h4>
                      </div>
                      
                      <div>
                        <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center">
                          <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Fleet Supplied</span>
                          <span className="font-sans text-xs font-bold text-[#0ea5e9] bg-sky-50 px-2.5 py-0.5 rounded border border-sky-100/60 font-mono">
                            {partner.ambulances} {typeof partner.ambulances === 'number' ? 'Units' : ''}
                          </span>
                        </div>

                        <p className="text-slate-600 text-xs mt-3 leading-relaxed">
                          {partner.details}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}

          {/* TAB 4: CONTACT PAGE WITH KHAlTAN MAP */}
          {activeTab === "contact" && (
            <motion.div
              key="contact-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left"
              id="contact-view"
            >
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-xs font-mono font-bold text-[#0ea5e9] uppercase block">Reach Our Administration</span>
                <h1 className="font-display font-serif font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2">
                  Contact Dana Al Bahar Team
                </h1>
                <p className="text-slate-600 text-sm mt-3">
                  Have inquiries about specialized ambulance design conversions, respiratory equipment rentals, or bulk clinical tables ordering? Fill out the secure form or connect directly with our Khaitan office.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="contact-split-layout">
                
                {/* Left Form Column */}
                <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-display font-serif font-bold text-xl text-slate-900 mb-6 font-bold">Send An Official Request</h3>

                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col">
                        <label className={`text-[10px] font-mono font-bold uppercase mb-1 ${fieldErrors.name ? "text-rose-500" : "text-slate-400"}`}>Your Full Name *</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="e.g. Abdullah Al-Sabah"
                          className={`px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:ring-1 transition-all duration-150 ${
                            fieldErrors.name 
                              ? "border border-rose-400 bg-rose-50/10 focus:ring-rose-400 focus:border-rose-400 text-rose-950" 
                              : "border border-slate-200 focus:ring-[#0ea5e9]/20 focus:border-[#0ea5e9]"
                          }`}
                        />
                        {fieldErrors.name && (
                          <span className="text-[10px] text-rose-500 mt-1 font-mono font-bold">
                            ⚠️ {fieldErrors.name}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col">
                        <label className={`text-[10px] font-mono font-bold uppercase mb-1 ${fieldErrors.phone ? "text-rose-500" : "text-slate-400"}`}>Mobile / WhatsApp Number *</label>
                        <input
                          type="tel"
                          required
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="e.g. +965 99904905"
                          className={`px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:ring-1 transition-all duration-150 ${
                            fieldErrors.phone 
                              ? "border border-rose-400 bg-rose-50/10 focus:ring-rose-400 focus:border-rose-400 text-rose-950" 
                              : "border border-slate-200 focus:ring-[#0ea5e9]/20 focus:border-[#0ea5e9]"
                          }`}
                        />
                        {fieldErrors.phone && (
                          <span className="text-[10px] text-rose-500 mt-1 font-mono font-bold">
                            ⚠️ {fieldErrors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col">
                        <label className={`text-[10px] font-mono font-bold uppercase mb-1 ${fieldErrors.email ? "text-rose-500" : "text-slate-400"}`}>Email Address</label>
                        <input
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="e.g. procure@clinic.com"
                          className={`px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:ring-1 transition-all duration-150 ${
                            fieldErrors.email 
                              ? "border border-rose-400 bg-rose-50/10 focus:ring-rose-400 focus:border-rose-400 text-rose-950" 
                              : "border border-slate-200 focus:ring-[#0ea5e9]/20 focus:border-[#0ea5e9]"
                          }`}
                        />
                        {fieldErrors.email && (
                          <span className="text-[10px] text-rose-500 mt-1 font-mono font-bold">
                            ⚠️ {fieldErrors.email}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col">
                        <label className="text-[10px] font-mono font-bold text-slate-400 uppercase mb-1">What topic is your enquiry about?</label>
                        <select
                          value={contactTopic}
                          onChange={(e) => setContactTopic(e.target.value)}
                          className="px-4 py-2.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#0ea5e9]/20 focus:border-[#0ea5e9] bg-white cursor-pointer"
                        >
                          <option value="General Medical Equipment">General Medical Equipment</option>
                          <option value="Respiratory Ventilators / Concentrators">Respiratory Ventilators / Concentrators</option>
                          <option value="Ambulance Custom Conversions">Ambulance Custom Conversions</option>
                          <option value="Ambulance Rental Programs">Ambulance Rental Programs</option>
                          <option value="Other Enquiries">Other Enquiries</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <label className={`text-[10px] font-mono font-bold uppercase mb-1 ${fieldErrors.message ? "text-rose-500" : "text-slate-400"}`}>Detailed Message *</label>
                      <textarea
                        rows={4}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Please write detail specifications, quantity, or specific vehicle chassis requirements..."
                        className={`px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:ring-1 transition-all duration-150 ${
                          fieldErrors.message 
                            ? "border border-rose-400 bg-rose-50/10 focus:ring-rose-400 focus:border-rose-400 text-rose-950" 
                            : "border border-slate-200 focus:ring-[#0ea5e9]/20 focus:border-[#0ea5e9]"
                        }`}
                      />
                      {fieldErrors.message && (
                        <span className="text-[10px] text-rose-500 mt-1 font-mono font-bold">
                          ⚠️ {fieldErrors.message}
                        </span>
                      )}
                    </div>

                    {submissionError && (
                      <div className="p-4 rounded-xl bg-rose-50 text-rose-800 border border-rose-100 text-xs mt-3 font-mono">
                        {submissionError}
                      </div>
                    )}

                    {formSuccess ? (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-100 flex items-start gap-3 mt-4 text-xs"
                      >
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold block">Thank you, {contactName || "Abdullah"}!</span>
                          <span>Your proposal message has been securely submitted to Dana Al Bahar Medical. Our procurement team will contact your number at {contactPhone || "+965 99904905"} very shortly!</span>
                        </div>
                      </motion.div>
                    ) : (
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full sm:w-auto px-8 py-3 bg-[#0ea5e9] hover:bg-[#0284c7] text-white rounded-lg font-bold transition uppercase tracking-wider text-xs cursor-pointer flex items-center justify-center gap-2 min-w-[170px] ${
                          isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-1 h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            <span>Sending...</span>
                          </>
                        ) : (
                          "Submit Enquiry"
                        )}
                      </button>
                    )}
                  </form>
                </div>

                {/* Right Coordinates Info Column */}
                <div className="lg:col-span-5 flex flex-col gap-6" id="contact-info-column">
                  
                  {/* Business Card details */}
                  <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between h-72">
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
                    
                    <div>
                      <DanaLogo className="w-12 h-12 mb-4" />
                      <h4 className="font-display font-serif font-bold text-lg text-white">Dana Al Bahar Medical Equipment Company</h4>
                      <p className="text-[10px] text-slate-400 font-mono uppercase mt-1">Lawyer Complex, Khaitan, Kuwait</p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-slate-800 font-mono text-xs">
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-sky-400" />
                        <a href="tel:+96599904905" className="hover:underline text-slate-200 font-bold">+965 99904905</a>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="w-4 h-4 text-sky-400" />
                        <a href="mailto:danaalbaharmed@gmail.com" className="hover:underline text-slate-200">danaalbaharmed@gmail.com</a>
                      </div>
                      <div className="flex items-center gap-3 text-slate-300">
                        <MapPin className="w-4 h-4 text-sky-400" />
                        <span>Office Number 7, Lawyer Complex</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>



      {/* Corporate Modern Footer including detailed branding metadata */}
      <footer className="bg-slate-950 text-slate-200/70 py-16 px-6 border-t border-slate-800" id="site-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Logo brand and details */}
          <div className="lg:col-span-4 text-left">
            <div className="flex items-center gap-3">
              <DanaLogo className="w-12 h-12" />
              <div className="flex flex-col">
                <span className="font-display font-serif font-semibold text-lg text-white leading-none tracking-tight">
                  DANA AL BAHAR
                </span>
                <span className="text-[9px] font-mono tracking-widest text-sky-400 uppercase leading-none mt-1">
                  MEDICAL EQUIPMENT & ASSEMBLY
                </span>
              </div>
            </div>
            
            <p className="mt-5 text-xs text-slate-300 leading-relaxed max-w-sm">
              Dedicated to delivering certified high-quality medical equipment to meet the goals of healthcare professionals and ensure patient safety throughout the State of Kuwait.
            </p>

            <div className="mt-6 flex flex-col gap-2 font-mono text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400" />
                <span>Office 7, Lawyer Complex, Khaitan, Kuwait</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-400" />
                <span>+965 99904905</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400" />
                <span>danaalbaharmed@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2 text-left">
            <h4 className="font-mono text-[11px] font-bold text-sky-400 uppercase tracking-widest mb-4">
              Sections
            </h4>
            <div className="flex flex-col gap-2.5 text-xs font-medium">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About" },
                { id: "services", label: "Services" },
                { id: "contact", label: "Contact" }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); window.scrollTo(0,0); }}
                  className="w-fit text-slate-300 hover:text-white transition cursor-pointer text-left font-sans"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Core medical units */}
          <div className="lg:col-span-3 text-left">
            <h4 className="font-mono text-[11px] font-bold text-sky-400 uppercase tracking-widest mb-4">
              Products divisions
            </h4>
            <div className="flex flex-col gap-2.5 text-xs font-mono">
              <button onClick={() => { setSelectedCategory("Respiratory Equipment"); setActiveTab("services"); }} className="w-fit hover:text-white text-slate-300 transition uppercase text-left cursor-pointer">
                Respiratory Equipment
              </button>
              <button onClick={() => { setSelectedCategory("Emergency & Critical Care"); setActiveTab("services"); }} className="w-fit hover:text-white text-slate-300 transition uppercase text-left cursor-pointer">
                Emergency & Critical Care
              </button>
              <button onClick={() => { setSelectedCategory("Hospital Furniture"); setActiveTab("services"); }} className="w-fit hover:text-white text-slate-300 transition uppercase text-left cursor-pointer">
                Hospital Furniture
              </button>
              <button onClick={() => { setSelectedCategory("Patient Monitoring & Diagnostics"); setActiveTab("services"); }} className="w-fit hover:text-white text-slate-300 transition uppercase text-left cursor-pointer">
                Patient Monitoring & Diagnostics
              </button>
              <button onClick={() => { setSelectedCategory("Mobility & Rehabilitation"); setActiveTab("services"); }} className="w-fit hover:text-white text-slate-300 transition uppercase text-left cursor-pointer">
                Mobility & Rehab
              </button>
            </div>
          </div>

          {/* Certificate statement */}
          <div className="lg:col-span-3 text-left">
            <h4 className="font-mono text-[11px] font-bold text-sky-400 uppercase tracking-widest mb-4">
              Assurance Certs
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              DVB devices conform with standard healthcare procurement standards. Our specialized vehicles undergo dynamic engineering checks for oil-field deployment.
            </p>
            <div className="flex flex-wrap gap-2">
            </div>
          </div>

        </div>

        {/* Outer footer credit */}
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 font-mono">
          &copy; {new Date().getFullYear()} Dana Al Bahar Medical Equipment Company. All rights reserved. Registered Office lawyer complex khaitan, Kuwait.
        </div>
      </footer>

    </div>
  );
}

// Helpers missing lucide or icons
const Trash2Icon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" x2="10" y1="11" y2="17" />
    <line x1="14" x2="14" y1="11" y2="17" />
  </svg>
);

const CompactingBoxIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="8" x="2" y="3" rx="2" />
    <rect width="20" height="8" x="2" y="13" rx="2" />
  </svg>
);
