import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const About = () => {
  const [contactInfo, setContactInfo] = useState({});
  const [socialLinks, setSocialLinks] = useState({});
  const [homeContent, setHomeContent] = useState({});

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/settings`);
      setContactInfo(response.data.contact_info || {});
      setSocialLinks(response.data.social_links || {});
      setHomeContent(response.data.home_content || {});
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="grain-overlay" />
      <Header />
      
      <main className="flex-1 pt-20">
        {/* Hero */}
        <div className="bg-[#2C4A3B] text-white py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4" data-testid="about-page-title">
              About Us
            </h1>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl">
              Learn more about Height Enterprises and our commitment to quality
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-20">
          {/* Story Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-[#2C4A3B]">
                Our Story
              </h2>
              <div className="space-y-4 text-[#5A5A5A] leading-relaxed">
                <p data-testid="about-description">
                  {homeContent.about_preview || 'Height Enterprises brings you a curated selection of premium products for your home and lifestyle needs.'}
                </p>
                <p>
                  We specialize in providing high-quality furniture, modern kitchen solutions, reliable hardware, stylish clothing, and various general products to meet all your home and lifestyle requirements.
                </p>
                <p>
                  Our commitment to excellence and customer satisfaction has made us a trusted name in the industry. We carefully select each product to ensure it meets our stringent quality standards.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1560448204-603b3fc33ddc?crop=entropy&cs=srgb&fm=jpg&q=85"
                  alt="About Height Enterprises"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-gray-100 mb-20">
            <h2 className="text-3xl font-bold text-[#2C4A3B] mb-8 text-center">
              Get In Touch
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {contactInfo.email && (
                <div className="text-center space-y-3" data-testid="contact-email-section">
                  <div className="w-16 h-16 mx-auto bg-[#2C4A3B]/10 rounded-full flex items-center justify-center">
                    <Mail className="w-8 h-8 text-[#2C4A3B]" />
                  </div>
                  <h3 className="font-semibold text-[#2C4A3B]">Email</h3>
                  <a href={`mailto:${contactInfo.email}`} className="text-[#5A5A5A] hover:text-[#2C4A3B] transition-colors">
                    {contactInfo.email}
                  </a>
                </div>
              )}
              {contactInfo.whatsapp && (
                <div className="text-center space-y-3" data-testid="contact-whatsapp-section">
                  <div className="w-16 h-16 mx-auto bg-[#2C4A3B]/10 rounded-full flex items-center justify-center">
                    <Phone className="w-8 h-8 text-[#2C4A3B]" />
                  </div>
                  <h3 className="font-semibold text-[#2C4A3B]">WhatsApp</h3>
                  <a href={`https://wa.me/${contactInfo.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-[#5A5A5A] hover:text-[#2C4A3B] transition-colors">
                    +{contactInfo.whatsapp}
                  </a>
                </div>
              )}
              {contactInfo.address && (
                <div className="text-center space-y-3" data-testid="contact-address-section">
                  <div className="w-16 h-16 mx-auto bg-[#2C4A3B]/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-8 h-8 text-[#2C4A3B]" />
                  </div>
                  <h3 className="font-semibold text-[#2C4A3B]">Address</h3>
                  <p className="text-[#5A5A5A]">{contactInfo.address}</p>
                </div>
              )}
            </div>
          </div>

          {/* Social Media & Marketplaces */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-[#2C4A3B] mb-8">
              Connect With Us
            </h2>
            
            {/* Social Media */}
            {(socialLinks.instagram || socialLinks.facebook || socialLinks.twitter) && (
              <div className="mb-12">
                <h3 className="text-lg font-semibold text-[#5A5A5A] mb-4">Follow us on social media</h3>
                <div className="flex items-center justify-center gap-4">
                  {socialLinks.instagram && (
                    <a
                      href={socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="about-instagram-link"
                      className="w-14 h-14 rounded-full bg-[#2C4A3B] text-white flex items-center justify-center hover:bg-[#1e3329] transition-all hover:-translate-y-1 shadow-lg"
                    >
                      <Instagram className="w-6 h-6" />
                    </a>
                  )}
                  {socialLinks.facebook && (
                    <a
                      href={socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="about-facebook-link"
                      className="w-14 h-14 rounded-full bg-[#2C4A3B] text-white flex items-center justify-center hover:bg-[#1e3329] transition-all hover:-translate-y-1 shadow-lg"
                    >
                      <Facebook className="w-6 h-6" />
                    </a>
                  )}
                  {socialLinks.twitter && (
                    <a
                      href={socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="about-twitter-link"
                      className="w-14 h-14 rounded-full bg-[#2C4A3B] text-white flex items-center justify-center hover:bg-[#1e3329] transition-all hover:-translate-y-1 shadow-lg"
                    >
                      <Twitter className="w-6 h-6" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Marketplaces */}
            {(socialLinks.flipkart || socialLinks.amazon || socialLinks.meesho || socialLinks.myntra) && (
              <div>
                <h3 className="text-lg font-semibold text-[#5A5A5A] mb-4">Shop on our marketplace partners</h3>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  {socialLinks.flipkart && (
                    <a
                      href={socialLinks.flipkart}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="about-flipkart-link"
                      className="px-8 py-3 rounded-full bg-white border-2 border-[#2C4A3B] text-[#2C4A3B] font-semibold hover:bg-[#2C4A3B] hover:text-white transition-all shadow-md"
                    >
                      Flipkart
                    </a>
                  )}
                  {socialLinks.amazon && (
                    <a
                      href={socialLinks.amazon}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="about-amazon-link"
                      className="px-8 py-3 rounded-full bg-white border-2 border-[#2C4A3B] text-[#2C4A3B] font-semibold hover:bg-[#2C4A3B] hover:text-white transition-all shadow-md"
                    >
                      Amazon
                    </a>
                  )}
                  {socialLinks.meesho && (
                    <a
                      href={socialLinks.meesho}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="about-meesho-link"
                      className="px-8 py-3 rounded-full bg-white border-2 border-[#2C4A3B] text-[#2C4A3B] font-semibold hover:bg-[#2C4A3B] hover:text-white transition-all shadow-md"
                    >
                      Meesho
                    </a>
                  )}
                  {socialLinks.myntra && (
                    <a
                      href={socialLinks.myntra}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="about-myntra-link"
                      className="px-8 py-3 rounded-full bg-white border-2 border-[#2C4A3B] text-[#2C4A3B] font-semibold hover:bg-[#2C4A3B] hover:text-white transition-all shadow-md"
                    >
                      Myntra
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
