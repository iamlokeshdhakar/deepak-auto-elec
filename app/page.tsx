"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const content = {
    en: {
      nav: {
        about: "About",
        services: "Services",
        products: "Products",
        owner: "Owner",
        contact: "Contact",
      },
      hero: {
        title: "Deepak Auto Electrical",
        tagline: "Your Trusted Partner for Auto Electrical & Battery Solutions",
        subtitle: "Serving Sultanpur Since 1999",
        location: "Sultanpur, Madhya Pradesh",
        callNow: "Call Now",
        visitUs: "Get in Touch",
      },
      about: {
        title: "About Us",
        subtitle: "Building Trust Since 1999",
        text1:
          "Welcome to Deepak Auto Electrical, Sultanpur, Madhya Pradesh — trusted since 1999 for quality and service.",
        text2:
          "We specialize in auto electrical work, car, tractor, and truck wiring, and battery, inverter, and solar systems. As authorized dealers of Exide, Livguard, and Tata, we provide durable batteries and power solutions. We also offer solar panels, inverters, and complete solar setups for homes and shops. From alternators, horns, lights, bulbs, and wiring to self and battery repairs, we’re your one-stop shop for all automotive and solar needs in Sultanpur.",
        years: "Years",
        experience: "of Excellence",
      },
      services: {
        title: "Services",
        subtitle: "What We Do",
        list: [
          {
            name: "Auto Electrical",
            desc: "Expert wiring and electrical repairs for cars, tractors, and trucks",
          },
          {
            name: "Battery Services",
            desc: "Sales and replacement of Exide, Livguard, and Tata batteries",
          },
          {
            name: "Solar Installation",
            desc: "Complete solar panel and inverter system installation",
          },
          {
            name: "Alternator Repair",
            desc: "Professional testing and repair services",
          },
          {
            name: "Motor Service",
            desc: "Starter motor repair and replacement",
          },
          {
            name: "Maintenance",
            desc: "Battery health checks and distilled water filling",
          },
        ],
      },
      products: {
        title: "Products",
        subtitle: "Quality Brands",
        brands: "Trusted Battery Brands We Stock",
        description:
          "We stock a wide range of batteries from leading brands including Livguard, Exide, Amaron, Sega, Tata, Microtek, and many more trusted names.",
      },
      whyUs: {
        title: "Why Choose Us",
        reasons: [
          { title: "25+ Years Experience", desc: "Trusted since 1999" },
          { title: "Honest Pricing", desc: "No hidden charges" },
          { title: "Expert Service", desc: "Skilled technicians" },
          { title: "Genuine Products", desc: "Authorized dealers" },
          { title: "Quick Service", desc: "Minimal waiting time" },
          { title: "Local Trust", desc: "Community approved" },
        ],
        testimonials: {
          title: "Client Testimonials",
          list: [
            {
              name: "Ramesh Kumar",
              text: "Very honest people. Fixed my tractor electrical problem quickly and charged fairly.",
              location: "Sultanpur",
            },
            {
              name: "Suresh Patel",
              text: "Installed solar panels for my home. Working perfectly for 2 years now. Great service!",
              location: "Near Sultanpur",
            },
            {
              name: "Vijay Singh",
              text: "Best battery shop in the area. Genuine Exide batteries at good prices.",
              location: "Sultanpur",
            },
          ],
        },
      },
      contact: {
        title: "Get in Touch",
        subtitle: "Let's discuss your needs",
        phone: "Phone",
        address: "Address",
        addressText: "Front of Idea Tower, Main Road, Sultanpur 464986",
        hours: "Hours",
        hoursText: "Monday - Sunday: 9:00 AM - 9:00 PM",
        form: {
          name: "Name",
          phone: "Phone Number",
          message: "Message",
          submit: "Send Message",
        },
        directions: "Get Directions",
      },
      footer: {
        rights: "All rights reserved",
      },
    },
    hi: {
      nav: {
        about: "हमारे बारे में",
        services: "सेवाएं",
        products: "उत्पाद",
        owner: "मालिक",
        contact: "संपर्क करें",
      },
      hero: {
        title: "दीपक ऑटो इलेक्ट्रिकल",
        tagline: "ऑटो इलेक्ट्रिकल और बैटरी समाधान के लिए आपका भरोसेमंद साथी",
        subtitle: "1999 से सुल्तानपुर की सेवा में",
        location: "सुल्तानपुर, मध्य प्रदेश",
        callNow: "कॉल करें",
        visitUs: "संपर्क करें",
      },
      about: {
        title: "हमारे बारे में",
        subtitle: "1999 से विश्वास निर्माण",
        text1:
          "25 वर्षों से अधिक समय से, हम सुल्तानपुर और आसपास के क्षेत्रों में ऑटो इलेक्ट्रिकल और सोलर पावर समाधान के लिए भरोसेमंद विकल्प रहे हैं।",
        text2:
          "गुणवत्ता, ईमानदार मूल्य निर्धारण और विशेषज्ञ सेवा के प्रति हमारी प्रतिबद्धता ने हमें क्षेत्र में एक घरेलू नाम बना दिया है।",
        years: "साल",
        experience: "का उत्कृष्टता",
      },
      services: {
        title: "सेवाएं",
        subtitle: "हम क्या करते हैं",
        list: [
          {
            name: "ऑटो इलेक्ट्रिकल",
            desc: "कार, ट्रैक्टर और ट्रक के लिए विशेषज्ञ वायरिंग और मरम्मत",
          },
          {
            name: "बैटरी सेवाएं",
            desc: "एक्साइड, लिवगार्ड और टाटा बैटरी की बिक्री",
          },
          {
            name: "सोलर इंस्टालेशन",
            desc: "संपूर्ण सोलर पैनल और इन्वर्टर सिस्टम",
          },
          {
            name: "अल्टरनेटर रिपेयर",
            desc: "व्यावसायिक टेस्टिंग और मरम्मत",
          },
          {
            name: "मोटर सर्विस",
            desc: "स्टार्टर मोटर मरम्मत और बदलाव",
          },
          {
            name: "रखरखाव",
            desc: "बैटरी हेल्थ चेक और वॉटर फिलिंग",
          },
        ],
      },
      products: {
        title: "उत्पाद",
        subtitle: "गुणवत्तापूर्ण ब्रांड",
        brands: "विश्वसनीय बैटरी ब्रांड जो हमारे पास उपलब्ध हैं",
        description:
          "हमारे पास लिवगार्ड, एक्साइड, अमेरॉन, सेगा, टाटा, माइक्रोटेक और कई अन्य विश्वसनीय ब्रांडों की बैटरियों की विस्तृत श्रृंखला उपलब्ध है।",
      },
      whyUs: {
        title: "हमें क्यों चुनें",
        reasons: [
          { title: "25+ साल का अनुभव", desc: "1999 से भरोसेमंद" },
          { title: "ईमानदार कीमत", desc: "कोई छिपा शुल्क नहीं" },
          { title: "विशेषज्ञ सेवा", desc: "कुशल तकनीशियन" },
          { title: "असली उत्पाद", desc: "अधिकृत डीलर" },
          { title: "तेज सेवा", desc: "न्यूनतम प्रतीक्षा" },
          { title: "स्थानीय विश्वास", desc: "समुदाय द्वारा अनुमोदित" },
        ],
        testimonials: {
          title: "ग्राहक प्रशंसापत्र",
          list: [
            {
              name: "रमेश कुमार",
              text: "बहुत ईमानदार लोग। मेरे ट्रैक्टर की इलेक्ट्रिकल समस्या जल्दी ठीक की।",
              location: "सुल्तानपुर",
            },
            {
              name: "सुरेश पटेल",
              text: "मेरे घर के लिए सोलर पैनल लगाए। 2 साल से सही काम कर रहे हैं।",
              location: "सुल्तानपुर के पास",
            },
            {
              name: "विजय सिंह",
              text: "इलाके की सबसे अच्छी बैटरी की दुकान। अच्छी कीमत पर असली बैटरी।",
              location: "सुल्तानपुर",
            },
          ],
        },
      },
      contact: {
        title: "संपर्क करें",
        subtitle: "आइए अपनी ऑटो इलेक्ट्रिकल जरूरतों पर चर्चा करें",
        phone: "फोन",
        address: "पता",
        addressText: "आइडिया टावर के सामने, मुख्य रोड, सुल्तानपुर 464986",
        hours: "समय",
        hoursText: "सोमवार - रविवार: सुबह 9:00 - रात 9:00",
        form: {
          name: "नाम",
          phone: "फोन नंबर",
          message: "संदेश",
          submit: "संदेश भेजें",
        },
        directions: "दिशा निर्देश",
      },
      footer: {
        rights: "सर्वाधिकार सुरक्षित",
      },
    },
  };

  const t = content[language];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="text-2xl font-light tracking-tight text-gray-900">
              {t.hero.title}
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("about")}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                {t.nav.about}
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                {t.nav.services}
              </button>
              <button
                onClick={() => scrollToSection("products")}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                {t.nav.products}
              </button>
              <button
                onClick={() => scrollToSection("owner")}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                {t.nav.owner}
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
              >
                {t.nav.contact}
              </button>

              {/* Desktop Language Toggle */}
              <button
                onClick={() => setLanguage(language === "en" ? "hi" : "en")}
                className="hidden md:block text-sm px-4 py-2 border border-gray-200 rounded-full hover:border-gray-900 transition-colors"
              >
                {language === "en" ? "हिंदी" : "English"}
              </button>
            </div>

            {/* Mobile Language Toggle & Menu */}
            <div className="flex md:hidden items-center space-x-3">
              <button
                onClick={() => setLanguage(language === "en" ? "hi" : "en")}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-full hover:bg-blue-700 transition-colors shadow-md"
              >
                🌐 {language === "en" ? "हिंदी" : "English"}
              </button>
              <button
                className="text-gray-900"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-left text-gray-600 hover:text-gray-900"
                >
                  {t.nav.about}
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-left text-gray-600 hover:text-gray-900"
                >
                  {t.nav.services}
                </button>
                <button
                  onClick={() => scrollToSection("products")}
                  className="text-left text-gray-600 hover:text-gray-900"
                >
                  {t.nav.products}
                </button>
                <button
                  onClick={() => scrollToSection("owner")}
                  className="text-left text-gray-600 hover:text-gray-900"
                >
                  {t.nav.owner}
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-left text-gray-600 hover:text-gray-900"
                >
                  {t.nav.contact}
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <div className="inline-block mb-6 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full text-xs tracking-wider uppercase text-blue-700 font-medium">
              {t.hero.location}
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-gray-900 mb-6 leading-[1.1]">
              {t.hero.tagline}
            </h1>
            <p className="text-2xl md:text-3xl text-blue-600 font-light mb-12 tracking-tight">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+919754828765"
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white text-sm tracking-wide hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
              >
                {t.hero.callNow}
              </a>
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-900 text-gray-900 text-sm tracking-wide hover:bg-gray-900 hover:text-white transition-colors"
              >
                {t.hero.visitUs}
              </button>
              <a
                href="https://wa.me/919754828765"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-green-600 text-white text-sm tracking-wide hover:bg-green-700 transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-xs tracking-widest uppercase text-blue-600 mb-4 font-medium">
                {t.about.title}
              </div>
              <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6 leading-tight">
                {t.about.subtitle}
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {t.about.text1}
              </p>
              <p className="text-gray-600 leading-relaxed">{t.about.text2}</p>
            </div>

            <div className="relative">
              <div className="aspect-square bg-linear-to-br from-blue-50 to-indigo-100 relative overflow-hidden border border-blue-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl md:text-9xl font-light text-blue-600">
                      25+
                    </div>
                    <div className="text-xl text-gray-700 mt-2 font-light">
                      {t.about.years}
                      <br />
                      {t.about.experience}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <div className="text-xs tracking-widest uppercase text-blue-600 mb-4 font-medium">
              {t.services.subtitle}
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900">
              {t.services.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.services.list.map((service, index) => (
              <div
                key={index}
                className="group border border-gray-200 p-8 hover:border-blue-600 hover:bg-blue-50/50 transition-all"
              >
                <div className="text-xs tracking-widest uppercase text-blue-600 mb-4 font-medium">
                  0{index + 1}
                </div>
                <h3 className="text-2xl font-light text-gray-900 mb-4">
                  {service.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <div className="text-xs tracking-widest uppercase text-blue-600 mb-4 font-medium">
              {t.products.subtitle}
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-6">
              {t.products.title}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {t.products.description}
            </p>
          </div>

          <div className="space-y-8">
            <div className="text-sm font-medium text-gray-900 mb-6">
              {t.products.brands}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              <div className="aspect-video border-2 border-red-200 flex items-center justify-center p-4 bg-white hover:border-red-500 transition-colors">
                <div className="text-lg font-light tracking-wider text-red-600">
                  EXIDE
                </div>
              </div>
              <div className="aspect-video border-2 border-blue-200 flex items-center justify-center p-4 bg-white hover:border-blue-500 transition-colors">
                <div className="text-lg font-light tracking-wider text-blue-600">
                  LIVGUARD
                </div>
              </div>
              <div className="aspect-video border-2 border-orange-200 flex items-center justify-center p-4 bg-white hover:border-orange-500 transition-colors">
                <div className="text-lg font-light tracking-wider text-orange-600">
                  AMARON
                </div>
              </div>
              <div className="aspect-video border-2 border-green-200 flex items-center justify-center p-4 bg-white hover:border-green-500 transition-colors">
                <div className="text-lg font-light tracking-wider text-green-600">
                  SEGA
                </div>
              </div>
              <div className="aspect-video border-2 border-purple-200 flex items-center justify-center p-4 bg-white hover:border-purple-500 transition-colors">
                <div className="text-lg font-light tracking-wider text-purple-600">
                  TATA
                </div>
              </div>
              <div className="aspect-video border-2 border-indigo-200 flex items-center justify-center p-4 bg-white hover:border-indigo-500 transition-colors">
                <div className="text-lg font-light tracking-wider text-indigo-600">
                  MICROTEK
                </div>
              </div>
              <div className="aspect-video border-2 border-pink-200 flex items-center justify-center p-4 bg-white hover:border-pink-500 transition-colors">
                <div className="text-lg font-light tracking-wider text-pink-600">
                  UNO MINDA
                </div>
              </div>
              <div className="aspect-video border-2 border-gray-300 flex items-center justify-center p-4 bg-white hover:border-gray-600 transition-colors">
                <div className="text-sm font-light tracking-wider text-gray-600 text-center">
                  & MORE
                </div>
              </div>
            </div>
          </div>

          {/* Product Categories */}
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-gray-200 p-6 bg-white">
              <h3 className="text-lg font-light text-gray-900 mb-2">
                {language === "en" ? "Batteries" : "बैटरी"}
              </h3>
              <p className="text-sm text-gray-600">
                {language === "en"
                  ? "Car, Tractor, Truck & Inverter Batteries"
                  : "कार, ट्रैक्टर, ट्रक और इन्वर्टर बैटरी"}
              </p>
            </div>
            <div className="border border-gray-200 p-6 bg-white">
              <h3 className="text-lg font-light text-gray-900 mb-2">
                {language === "en" ? "Inverters" : "इन्वर्टर"}
              </h3>
              <p className="text-sm text-gray-600">
                {language === "en"
                  ? "Home & Commercial Power Backup"
                  : "घर और व्यावसायिक पावर बैकअप"}
              </p>
            </div>
            <div className="border border-gray-200 p-6 bg-white">
              <h3 className="text-lg font-light text-gray-900 mb-2">
                {language === "en" ? "Solar Systems" : "सोलर सिस्टम"}
              </h3>
              <p className="text-sm text-gray-600">
                {language === "en"
                  ? "Complete Solar Panel Installation"
                  : "संपूर्ण सोलर पैनल इंस्टालेशन"}
              </p>
            </div>
            <div className="border border-gray-200 p-6 bg-white">
              <h3 className="text-lg font-light text-gray-900 mb-2">
                {language === "en" ? "Auto Parts" : "ऑटो पार्ट्स"}
              </h3>
              <p className="text-sm text-gray-600">
                {language === "en"
                  ? "Electrical Parts & Accessories"
                  : "इलेक्ट्रिकल पार्ट्स और एक्सेसरीज"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900">
              {t.whyUs.title}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mb-20">
            {t.whyUs.reasons.map((reason, index) => (
              <div key={index}>
                <h3 className="text-xl font-light text-gray-900 mb-2">
                  {reason.title}
                </h3>
                <p className="text-gray-600">{reason.desc}</p>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div>
            <div className="text-xs tracking-widest uppercase text-blue-600 mb-12 font-medium">
              {t.whyUs.testimonials.title}
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {t.whyUs.testimonials.list.map((testimonial, index) => (
                <div
                  key={index}
                  className="border-l-4 border-blue-600 pl-6 bg-blue-50/30 py-6"
                >
                  <p className="text-gray-600 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                  <div className="text-sm">
                    <div className="font-medium text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-500">{testimonial.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Owner Section */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-xs tracking-widest uppercase text-blue-600 mb-4 font-medium">
              Meet the Owner
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-12 leading-tight">
              {language === "en"
                ? "Meet Shobharam Dhakad"
                : "शोभाराम धाकड़ से मिलें"}
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="aspect-square rounded-2xl overflow-hidden mb-6 max-w-md mx-auto shadow-lg">
                  <Image
                    src="/pic.jpg"
                    alt="Shobharam Dhakad - Owner"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="order-1 md:order-2 text-left">
                <h3 className="text-3xl font-light text-gray-900 mb-6">
                  {language === "en"
                    ? "Shobharam Dhakad - Founder & Expert"
                    : "शोभाराम धाकड़ - संस्थापक और विशेषज्ञ"}
                </h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {language === "en"
                    ? "With over 25 years of experience in auto electrical work, Shobharam Dhakad has built Deepak Auto Electrical into Sultanpur's most trusted service center. His expertise in batteries, wiring, and solar systems has helped thousands of customers keep their vehicles and homes running smoothly."
                    : "25 साल से अधिक के ऑटो इलेक्ट्रिकल काम के अनुभव के साथ, शोभाराम धाकड़ ने दीपक ऑटो इलेक्ट्रिकल को सुल्तानपुर का सबसे भरोसेमंद सेवा केंद्र बनाया है। बैटरी, वायरिंग और सोलर सिस्टम में उनकी विशेषज्ञता ने हजारों ग्राहकों को अपने वाहनों और घरों को सुचारू रूप से चलाने में मदद की है।"}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-600">
                    <span className="mr-3">⭐</span>
                    <span>
                      {language === "en"
                        ? "25+ Years Experience"
                        : "25+ साल का अनुभव"}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="mr-3">🔧</span>
                    <span>
                      {language === "en"
                        ? "Auto Electrical Specialist"
                        : "ऑटो इलेक्ट्रिकल विशेषज्ञ"}
                    </span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <span className="mr-3">🤝</span>
                    <span>
                      {language === "en"
                        ? "Trusted by Local Community"
                        : "स्थानीय समुदाय द्वारा भरोसेमंद"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-6 lg:px-8 bg-linear-to-br from-blue-50 to-indigo-50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-xs tracking-widest uppercase text-blue-600 mb-4 font-medium">
              {t.contact.title}
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-12 leading-tight">
              {t.contact.subtitle}
            </h2>

            <div className="space-y-8 text-left max-w-xl mx-auto">
              <div className="bg-white p-8 border border-gray-200">
                <div className="text-xs tracking-widest uppercase text-blue-600 mb-3 font-medium">
                  {t.contact.phone}
                </div>
                <a
                  href="tel:+919754828765"
                  className="text-3xl font-light text-gray-900 hover:text-blue-600 transition-colors block mb-6"
                >
                  +91 97548 28765
                </a>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="tel:+919754828765"
                    className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white text-sm tracking-wide hover:bg-blue-700 transition-colors"
                  >
                    📞 {t.hero.callNow}
                  </a>
                  <a
                    href="https://wa.me/919754828765"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white text-sm tracking-wide hover:bg-green-700 transition-colors"
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>

              <div className="bg-white p-8 border border-gray-200">
                <div className="text-xs tracking-widest uppercase text-blue-600 mb-3 font-medium">
                  {t.contact.address}
                </div>
                <p className="text-lg text-gray-900 mb-4">
                  {t.contact.addressText}
                </p>
                <a
                  href="https://maps.google.com/?q=Front+of+Idea+Tower+Main+Road+Sultanpur+464986"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 font-medium mb-6"
                >
                  🗺️ {t.contact.directions}
                </a>

                {/* Embedded Google Maps */}
                <div className="mt-6">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.8626185769267!2d77.93222577523252!3d23.138696325184004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397e9dcd7e303d21%3A0x1d49f6868b1d5c1f!2sDeepak%20Auto%20Electrical%20Shop!5e0!3m2!1sen!2sin!4v1761302532702!5m2!1sen!2sin"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-lg"
                  ></iframe>
                </div>
              </div>

              <div className="bg-white p-8 border border-gray-200">
                <div className="text-xs tracking-widest uppercase text-blue-600 mb-3 font-medium">
                  {t.contact.hours}
                </div>
                <p className="text-lg text-gray-900 whitespace-pre-line">
                  {t.contact.hoursText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-2xl font-light tracking-tight text-gray-900">
              {t.hero.title}
            </div>
            <div className="flex gap-8 text-sm text-gray-600">
              <a href="tel:+919754828765" className="hover:text-gray-900">
                +91 97548 28765
              </a>
              <a
                href="https://wa.me/919754828765"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-900"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-100 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} {t.hero.title}. {t.footer.rights}.
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919754828765"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-14 h-14 bg-green-600 text-white flex items-center justify-center rounded-full shadow-lg shadow-green-300 hover:bg-green-700 transition-all hover:scale-110 z-50"
        aria-label="WhatsApp"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </div>
  );
}
