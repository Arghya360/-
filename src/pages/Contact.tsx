import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const contactCards = [
  { icon: Mail, title: "Email Support", value: "support@madhuprangan.com", sub: "Email Support", color: "text-primary" },
  { icon: Phone, title: "Phone Support", value: "+880 1234-567890", sub: "Phone Support", color: "text-primary" },
  { icon: MapPin, title: "Our Address", value: "Khulna, Sundarbans Region, Bangladesh", sub: "Visit our store anytime.", color: "text-primary" },
  { icon: Clock, title: "Business Hours", value: "Sat – Thu: 9AM – 8PM", sub: "Friday: 10AM – 6PM", color: "text-primary" },
];

const socials = [
  { icon: Facebook, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Youtube, href: "#" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Contact Info Cards */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactCards.map((card) => (
            <div key={card.title} className="border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <card.icon size={24} className={card.color} />
              </div>
              <h3 className="font-semibold text-foreground text-sm mb-1">{card.title}</h3>
              <p className="text-primary font-medium text-sm">{card.value}</p>
              <p className="text-muted-foreground text-xs mt-1">{card.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Get in Touch + Form */}
      <section className="max-w-6xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left - Contact Details */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-3">Get in Touch</h2>
            <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
              Whether you have a question about our pure honey products, need help with an order, or just want to say hello — we're here for you.
            </p>

            <div className="space-y-5">
              {[
                { icon: Mail, label: "Email", value: "support@madhuprangan.com", sub: "Email Support" },
                { icon: Phone, label: "Phone", value: "+880 1234-567890", sub: "Phone Support" },
                { icon: MapPin, label: "Address", value: "Khulna, Sundarbans Region, Bangladesh" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">{item.label}</h4>
                    <p className="text-primary text-sm">{item.value}</p>
                    {item.sub && <p className="text-muted-foreground text-xs">{item.sub}</p>}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h4 className="text-primary font-semibold text-sm mb-3">Follow Us</h4>
              <div className="flex gap-3">
                {socials.map((s, i) => (
                  <a key={i} href={s.href} className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                    <s.icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="border border-border rounded-xl p-8">
            <h3 className="text-xl font-bold text-foreground mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-foreground font-medium mb-1 block">Your Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-border rounded-lg px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm text-foreground font-medium mb-1 block">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-border rounded-lg px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-foreground font-medium mb-1 block">Subject</label>
                <input
                  type="text"
                  placeholder="How can we help?"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
                  required
                />
              </div>
              <div>
                <label className="text-sm text-foreground font-medium mb-1 block">Message</label>
                <textarea
                  rows={5}
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-border rounded-lg px-4 py-2.5 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                Send Message <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-2xl font-bold text-foreground text-center mb-2">Find Us on the Map</h2>
        <p className="text-muted-foreground text-center text-sm mb-6">Visit our store or get directions</p>
        <div className="rounded-xl overflow-hidden border border-border">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117925.35683512968!2d89.4948!3d22.8456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ff901d7ae0e5e5%3A0x39FF901D7AE0E5E5!2sKhulna%2C%20Bangladesh!5e0!3m2!1sen!2sbd!4v1680000000000!5m2!1sen!2sbd"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Madhu Prangan Location"
          />
        </div>
        <div className="text-center mt-4">
          <a
            href="https://maps.google.com/?q=Khulna,Bangladesh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-2.5 rounded-full text-sm transition-colors"
          >
            <MapPin size={16} /> Get Directions
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
