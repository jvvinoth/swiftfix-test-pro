"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { siteContent } from "@/lib/siteContent";
import { 
  Wrench, 
  Zap, 
  Paintbrush, 
  Hammer, 
  Calendar, 
  FileText, 
  CheckCircle2, 
  Star,
  Phone,
  Mail,
  MapPin,
  Clock
} from "lucide-react";
import { useState } from "react";

const iconMap = {
  wrench: Wrench,
  bolt: Zap,
  paintbrush: Paintbrush,
  hammer: Hammer,
  calendar: Calendar,
  document: FileText,
  check: CheckCircle2,
};

export default function Home() {
  const [selectedService, setSelectedService] = useState("");

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Wrench className="h-6 w-6 text-blue-900" />
            <span className="text-2xl font-bold text-blue-900">SwiftFix</span>
          </div>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#services" className="text-gray-700 hover:text-blue-900 transition">Services</a>
            <a href="#about" className="text-gray-700 hover:text-blue-900 transition">About</a>
            <a href="#process" className="text-gray-700 hover:text-blue-900 transition">How It Works</a>
            <a href="#testimonials" className="text-gray-700 hover:text-blue-900 transition">Testimonials</a>
            <a href="#contact">
              <Button className="bg-blue-900 hover:bg-blue-800">Book Now</Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-blue-900 text-white hover:bg-blue-800">
                {siteContent.hero.tagline}
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                {siteContent.hero.heading}
              </h1>
              <p className="text-lg md:text-xl text-gray-600">
                {siteContent.hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact">
                  <Button size="lg" className="bg-blue-900 hover:bg-blue-800 w-full sm:w-auto">
                    {siteContent.hero.ctaPrimary}
                  </Button>
                </a>
                <a href="#services">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-blue-900 text-blue-900 hover:bg-blue-50">
                    {siteContent.hero.ctaSecondary}
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={siteContent.hero.image}
                alt={siteContent.hero.imageAlt}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {siteContent.services.heading}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {siteContent.services.description}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteContent.services.list.map((service, index) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap];
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow border-2 hover:border-blue-900">
                  <CardHeader>
                    <div className="h-48 relative rounded-lg overflow-hidden mb-4">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-blue-900 rounded-lg">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {siteContent.about.heading}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {siteContent.about.description}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {siteContent.about.stats.map((stat, index) => (
              <Card key={index} className="text-center p-6 bg-white border-2">
                <div className="text-4xl md:text-5xl font-bold text-blue-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </Card>
            ))}
          </div>

          {/* Highlights */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src={siteContent.about.image}
                alt={siteContent.about.imageAlt}
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              {siteContent.about.highlights.map((highlight, index) => (
                <div key={index} className="space-y-2">
                  <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                    <CheckCircle2 className="h-6 w-6 text-blue-900" />
                    {highlight.title}
                  </h3>
                  <p className="text-gray-600 ml-8">{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {siteContent.process.heading}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {siteContent.process.description}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {siteContent.process.steps.map((step, index) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap];
              return (
                <div key={index} className="text-center space-y-4">
                  <div className="relative">
                    <div className="w-20 h-20 bg-blue-900 rounded-full flex items-center justify-center mx-auto">
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center border-4 border-white">
                      <span className="text-blue-900 font-bold">{step.number}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 md:py-24 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {siteContent.testimonials.heading}
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              {siteContent.testimonials.subheading}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {siteContent.testimonials.list.map((testimonial, index) => (
              <Card key={index} className="bg-white/10 backdrop-blur border-white/20 text-white">
                <CardHeader>
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <CardDescription className="text-blue-100 text-base italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="font-semibold">{testimonial.author}</div>
                  <div className="text-sm text-blue-200">{testimonial.role}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-blue-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {siteContent.cta.heading}
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {siteContent.cta.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact">
              <Button size="lg" className="bg-blue-900 hover:bg-blue-800 w-full sm:w-auto">
                {siteContent.cta.primaryButton}
              </Button>
            </a>
            <a href={`tel:${siteContent.contact.phone}`}>
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-blue-900 text-blue-900 hover:bg-blue-100">
                <Phone className="h-5 w-5 mr-2" />
                {siteContent.cta.secondaryButton}
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {siteContent.contact.heading}
              </h2>
              <p className="text-xl text-gray-600">
                {siteContent.contact.description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="p-6 border-2">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-900 rounded-lg">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Phone</h3>
                    <a href={`tel:${siteContent.contact.phone}`} className="text-gray-600 hover:text-blue-900">
                      {siteContent.contact.phone}
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-900 rounded-lg">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <a href={`mailto:${siteContent.contact.email}`} className="text-gray-600 hover:text-blue-900 break-all">
                      {siteContent.contact.email}
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-900 rounded-lg">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Location</h3>
                    <p className="text-gray-600">{siteContent.contact.address}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-2">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-900 rounded-lg">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Hours</h3>
                    <p className="text-gray-600">{siteContent.footer.hours}</p>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-8 border-2">
              <form
                action={`mailto:${siteContent.contact.email}`}
                method="post"
                encType="text/plain"
                className="space-y-6"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-700">
                      Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      placeholder={siteContent.contact.form.namePlaceholder}
                      required
                      className="border-gray-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder={siteContent.contact.form.emailPlaceholder}
                      required
                      className="border-gray-300"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                      Phone
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder={siteContent.contact.form.phonePlaceholder}
                      required
                      className="border-gray-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-medium text-gray-700">
                      Service Needed
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="flex h-10 w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
                      required
                    >
                      <option value="">{siteContent.contact.form.servicePlaceholder}</option>
                      {siteContent.services.list.map((service, index) => (
                        <option key={index} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-700">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder={siteContent.contact.form.messagePlaceholder}
                    required
                    className="min-h-[150px] border-gray-300"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-blue-900 hover:bg-blue-800">
                  {siteContent.contact.form.submitButton}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Wrench className="h-6 w-6 text-blue-400" />
                <span className="text-xl font-bold text-white">SwiftFix</span>
              </div>
              <p className="text-sm">{siteContent.footer.tagline}</p>
              <p className="text-sm">{siteContent.footer.description}</p>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                {siteContent.footer.services.map((service, index) => (
                  <li key={index}>
                    <a href="#services" className="text-sm hover:text-blue-400 transition">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {siteContent.footer.quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={`#${link.toLowerCase().replace(" ", "-")}`}
                      className="text-sm hover:text-blue-400 transition"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                  {siteContent.footer.location}
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Phone className="h-4 w-4 mt-1 flex-shrink-0" />
                  <a href={`tel:${siteContent.footer.phone}`} className="hover:text-blue-400 transition">
                    {siteContent.footer.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Mail className="h-4 w-4 mt-1 flex-shrink-0" />
                  <a href={`mailto:${siteContent.footer.email}`} className="hover:text-blue-400 transition break-all">
                    {siteContent.footer.email}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Clock className="h-4 w-4 mt-1 flex-shrink-0" />
                  {siteContent.footer.hours}
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>{siteContent.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
