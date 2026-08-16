import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle, 
  Droplets, 
  Waves, 
  Settings,
  Truck,
  Camera,
  Wrench,
//  Zap,
  Calendar,
  Menu,
  X,
  Send,
  User,
  MessageSquare,
  MessageCircle
} from 'lucide-react';
// import SMSService, { SMS_CONFIG } from './utils/smsService'; // UNUSED - keeping for reference
import EmailService, { EMAIL_CONFIG } from './utils/emailService';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [waOpen, setWaOpen] = useState(false);
  const [callOpen, setCallOpen] = useState(false);
  const waRef = useRef<HTMLDivElement>(null);
  const callRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        waRef.current && !waRef.current.contains(event.target as Node) &&
        callRef.current && !callRef.current.contains(event.target as Node)
      ) {
        setWaOpen(false);
        setCallOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -80; // Adjust this value to match your navbar height
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   // Name validation
  //   //Full name validation, i.e. it has to have 2 names with spaces separated
  //   // const nameRegex = /^[A-Za-z]+(?: [A-Za-z]+)+$/;
  //   // - ^[A-Za-z]{3,}: The name must start with at least 3 alphabetic characters.
  //   // - (?: [A-Za-z]+)*: Allows for optional additional words separated by spaces, each with at least one letter.
  //   const nameRegex = /^[A-Za-z]{3,}(?: [A-Za-z]+)*$/;
  //   if (!nameRegex.test(formData.name.trim())) {
  //     // alert('Please enter your full name (first and last name, letters only).');
  //     alert('Please enter your name (Minimum 3 letters & letters only).');
  //     return;
  //   }
  //   // Phone number validation: only 10 digits
  //   const phoneRegex = /^\d{10}$/;
  //   if (!phoneRegex.test(formData.phone.trim())) {
  //     alert('Please enter a valid 10-digit phone number.');
  //     return;
  //   }
  //   setIsSubmitting(true);
    
  //   // Simulate form submission
  //   setTimeout(() => {
  //     alert('Thank you for your enquiry! We will contact you within 2-4 hours.');
  //     setFormData({
  //       name: '',
  //       phone: '',
  //       email: '',
  //       service: '',
  //       message: ''
  //     });
  //     setIsSubmitting(false);
  //   }, 1000);
  // };

// //* Form submission logic START
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     // Name validation
//     const nameRegex = /^[A-Za-z]{3,}(?: [A-Za-z]+)*$/;
//     if (!nameRegex.test(formData.name.trim())) {
//       alert('Please enter your name (Minimum 3 letters & letters only).');
//       return;
//     }
//     // Phone number validation: only 10 digits
//     const phoneRegex = /^\d{10}$/;
//     if (!phoneRegex.test(formData.phone.trim())) {
//       alert('Please enter a valid 10-digit phone number.');
//       return;
//     }
//     setIsSubmitting(true);
    
    // Send WhatsApp message to both numbers UPON SEND ENQUIRY
    // const whatsappMessage = `New Enquiry!\nName: ${formData.name}\nPhone: ${formData.phone}\nService: ${formData.service}`;
    // const encodedMessage = encodeURIComponent(whatsappMessage);
    // const whatsappNumbers = ['919581302244', '919900150594'];
    // whatsappNumbers.forEach(number => {
    //   window.open(`https://wa.me/${number}?text=${encodedMessage}`, '_blank');
    // });

    // Send notification message to mobile number 9900150496
    // fetch('https://www.fast2sms.com/dev/bulkV2', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     to: '9581302244',
    //     message: `New enquiry received:\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nMessage: ${formData.message}`
    //   })
    // });
    // // Send to Google Sheets (if needed)
    // fetch('YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     name: formData.name,
    //     phone: formData.phone,
    //     email: formData.email,
    //     service: formData.service,
    //     message: formData.message
    //   })
    // });

    // Send email to connect@h2osupport.in
    // fetch('smtp.hostinger.com', {
//     fetch('smtp.titan.email', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         to: 'connect@wasazo.com',
//         subject: 'New Enquiry from Website',
//         text: `
//           Name: ${formData.name}
//           Phone: ${formData.phone}
//           Email: ${formData.email}
//           Service: ${formData.service}
//           Message: ${formData.message}
//         `
//       })
//     });

//     setTimeout(() => {
//       alert('Thank you for your enquiry! We will contact you within 30 minutes.');
//       setFormData({
//         name: '',
//         phone: '',
//         email: '',
//         service: '',
//         message: ''
//       });
//       setIsSubmitting(false);
//     }, 1000);
//   };
// //* Form submission END HERE 
//* Form submission logic START
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('🟢 [APP FORM] Form submission started');
    console.log('🟢 [APP FORM] Form Data:', formData);
    
    // Name validation
    const nameRegex = /^[A-Za-z]{3,}(?: [A-Za-z]+)*$/;
    if (!nameRegex.test(formData.name.trim())) {
      alert('Please enter your name (Minimum 3 letters & letters only).');
      return;
    }
    // Phone number validation: only 10 digits
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(formData.phone.trim())) {
      alert('Please enter a valid 10-digit phone number.');
      return;
    }
    
    setIsSubmitting(true);
    try {
      console.log('🟢 [APP FORM] Validation passed');
      console.log('🟢 [APP FORM] EMAIL_CONFIG.RECIPIENT_EMAIL:', EMAIL_CONFIG.RECIPIENT_EMAIL);
      console.log('🟢 [APP FORM] EMAIL_CONFIG.SERVICE_ID:', EMAIL_CONFIG.SERVICE_ID);
      
      // Check if EmailJS is configured
      if (!EMAIL_CONFIG.PUBLIC_KEY || EMAIL_CONFIG.PUBLIC_KEY === '') {
        console.warn('⚠️ [APP FORM] EmailJS not configured. Using fallback method.');
        // Fallback: Show success message even without email
        alert('Thank you for your enquiry! We will contact you within 30 minutes.');
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: '',
          message: ''
        });
        return;
      }
      
      // Initialize Email service
      const emailService = new EmailService(
        EMAIL_CONFIG.SERVICE_ID,
        EMAIL_CONFIG.TEMPLATE_ID,
        EMAIL_CONFIG.PUBLIC_KEY
      );
      console.log('🟢 [APP FORM] Email Service initialized');
      
      // Send email notification
      console.log('🟢 [APP FORM] Sending email to', EMAIL_CONFIG.RECIPIENT_EMAIL);
      const emailSent = await emailService.sendEnquiryNotification(
        formData,
        EMAIL_CONFIG.RECIPIENT_EMAIL
      );
      
      console.log('🟢 [APP FORM] Email sent:', emailSent);
      
      if (emailSent) {
        console.log('✅ [APP FORM] Email sent successfully!');
        alert('Thank you for your enquiry! We will contact you within 30 minutes.');
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: '',
          message: ''
        });
      } else {
        console.error('🔴 [APP FORM] Email sending failed');
        alert('Your enquiry was received but email notification failed. We will still contact you. For urgent matters, please call +91 9985456798');
      }
    } catch (error) {
      console.error('🔴 [APP FORM] Error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      alert(`Error: ${errorMessage}\n\nPlease call us directly at +91 9985456798`);
    } finally {
      setIsSubmitting(false);
      console.log('🟢 [APP FORM] Form submission process completed');
    }
  };
//* Form submission END HERE 

  const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <button
      onClick={() => scrollToSection(href)}
      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
        activeSection === href
          ? 'text-blue-600 bg-blue-50'
          : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
      }`}
    >
      {children}
    </button>
  );

  const clients = [
    'Brigade', 'L&T', 'Tata', 'L&W', 'Prestige', 'Kalpataru Projects', 
    'Hospitals', 'Educational Institutions'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              {/* Replace Droplets icon with your logo image */}
              <img
                // src="/h2osupportlogoc.png" // Place the attached image in your public folder and use this path
                src="/wasazologoc.png" // Place the attached image in your public folder and use this path
                alt="WASAZO Professional Septic Tank and Water Sump Cleaning Services Bangalore Logo"
                // className="h-14 w-14 rounded-full shadow-lg object-cover"
                className="h-14 w-14 shadow-lg "
              />
              <span
              // className="text-4xl font-extrabold bg-clip-text bg-gradient-to-r drop-shadow-lg" 
              //       style={{ textShadow: '1px 1px 4px rgba(23, 180, 205, 0.7)' }}
                className="text-4xl font-extrabold drop-shadow-lg"
                style={{
                  background: 'linear-gradient(90deg, #0099F7 0%, #4F8CFF 50%, #38B6FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '2px 2px 8px rgba(0, 153, 247, 0.25)',
                  fontFamily: 'Gentona, Arial, Helvetica, sans-serif'
                }}
              >
                WASAZO
              </span>
              {/* Example: Try other fonts by changing fontFamily:
                 fontFamily: 'Poppins, Arial, Helvetica, sans-serif'
                 fontFamily: 'Roboto, Arial, Helvetica, sans-serif'
                 fontFamily: 'Pacifico, cursive'
                 fontFamily: 'Montserrat, Arial, Helvetica, sans-serif'
              */}
            </div>
            
            <div className="hidden md:flex space-x-2">
              <NavLink href="home">Home</NavLink>
              <NavLink href="about">About</NavLink>
              <NavLink href="services">Services</NavLink>
              <NavLink href="contact">Contact</NavLink>
            </div>

            <button
              className="md:hidden p-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-1">
              <NavLink href="home">Home</NavLink>
              <NavLink href="about">About</NavLink>
              <NavLink href="services">Services</NavLink>
              <NavLink href="contact">Contact</NavLink>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative pt-8 min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center"
        style={{
          backgroundImage: "url('/homepageJ.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Overlay to darken background */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
                Professional Septic Tank & Water Sump 
                <span className="text-white block" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>Cleaning Services </span>
              </h1>
              <p className="text-xl text-white mb-8 leading-relaxed" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                Complete septic tank cleaning, water sump maintenance, and swimming pool cleaning solutions for residential and commercial properties across Bangalore.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => scrollToSection('services')}
                  className="bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                  Our Services
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="border-2 border-blue-800 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
                  style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                  Get Quote
                </button>
              </div>
            </div>
              <ul className="font-bold text-gray-600 space-y-4">
                 <li className="flex items-start text-white"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                   {/* <CheckCircle className="h-8 w-8 text-black mr-2 mt-0.5 flex-shrink-0"style={{ color: '#b10000' }}/> */}
                   <CheckCircle className="h-8 w-8 text-white mr-2 mt-0.5 flex-shrink-0"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}/>
                   WATER TANK & SUMP CLEANING
                 </li>
                 <li className="flex items-start text-white"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                   <CheckCircle className="h-8 w-8 text-white mr-2 mt-0.5 flex-shrink-0"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}/>
                   SEPTIC TANK & PIT CLEANING
                 </li>
                 <li className="flex items-start text-white"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                   <CheckCircle className="h-8 w-8 text-white mr-2 mt-0.5 flex-shrink-0"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}/>
                   STP TANK CLEANING
                 </li>
                 <li className="flex items-start text-white"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                   <CheckCircle className="h-8 w-8 text-white mr-2 mt-0.5 flex-shrink-0"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}/>
                   DRAINAGE & CHAMBER CLEANING
                 </li>
                 <li className="flex items-start text-white"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                   <CheckCircle className="h-8 w-8 text-white mr-2 mt-0.5 flex-shrink-0"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}/>
                   SWIMMING POOL CLEANING
                 </li>
                 <li className="flex items-start text-white"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                   <CheckCircle className="h-8 w-8 text-white mr-2 mt-0.5 flex-shrink-0"style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}/>
                   WATERPROOFING SERVICES
                 </li>
              </ul>            
            {/* <div className="relative">
              <img 
                src="https://images.pexels.com/photos/6195129/pexels-photo-6195129.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Professional cleaning service" 
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-8 w-8 text-green-500" />
                  <div>
                    <p className="font-semibold text-gray-900">24/7 Emergency</p>
                    <p className="text-gray-600">Service Available</p>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
        {/* Optionally, add a semi-transparent overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/20 z-0"></div>
      </section>

      {/* About Section
      <section id="about" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose H2O Support?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are Bangalore's trusted cleaning service provider with years of experience and a commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-300 transform hover:scale-105">
              <CheckCircle className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Licensed & Insured</h3>
              <p className="text-gray-600">Fully certified professionals with comprehensive insurance coverage for your peace of mind.</p>
            </div>
            
            <div className="text-center p-8 rounded-xl bg-green-50 hover:bg-green-100 transition-all duration-300 transform hover:scale-105">
              <Zap className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">24/7 Emergency</h3>
              <p className="text-gray-600">Round-the-clock emergency services for urgent cleaning and unclogging needs.</p>
            </div>
            
            <div className="text-center p-8 rounded-xl bg-purple-50 hover:bg-purple-100 transition-all duration-300 transform hover:scale-105">
              <Settings className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Modern Equipment</h3>
              <p className="text-gray-600">State-of-the-art cleaning equipment and eco-friendly methods for best results.</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Services Section */}
      <section id="services" className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Our Professional Services</h2>
            <p className="text-xl text-gray-600">Complete cleaning solutions for all your water systems</p>
          </div>

          {/* Septic Tank Services */}
          <div className="mb-6">
            <div className="text-center mb-4">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Septic Tank Cleaning & Pumping Services</h3>
              <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <img 
//                  src="https://images.pexels.com/photos/8961342/pexels-photo-8961342.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  src='septic tank installation.PNG'
                  alt="Septic tank installation"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <Settings className="h-6 w-6 text-blue-600 mr-3" />
                    <h4 className="text-xl font-bold text-gray-900">Septic Tank Installation & Construction</h4>
                  </div>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Residential Septic Systems
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Commercial Septic Systems
                    </li>
                  </ul>
                </div>
                {/* Repair & Maintenance START here */}
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <Wrench className="h-6 w-6 text-blue-600 mr-3" />
                    <h4 className="text-xl font-bold text-gray-900">Repair & Maintenance</h4>
                  </div>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Drain Field Restoration
                    </li>
                    <li className="flex items-start">
                      <Camera className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      Camera Inspections for Leak Detection
                    </li>
                  </ul>
                </div>
                {/* Repair & Maintenance end here */}
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <img 
//                  src="https://images.pexels.com/photos/6195129/pexels-photo-6195129.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  src='Septic-Tank-Cleaning-services.jpg'
                  alt="Septic tank cleaning"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <Waves className="h-6 w-6 text-blue-600 mr-3" />
                    <h4 className="text-xl font-bold text-gray-900">Septic Tank Cleaning & Pumping</h4>
                  </div>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Routine Sludge Removal (3-5 years)
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Emergency Unclogging
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Chamber Cleaning & Drainage
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Sewage Cleaning
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Sanitary Pipe Blockage Removal
                    </li>
                  </ul>
                </div>
                {/* Waste Disposal & Transportation START here */}
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <Truck className="h-6 w-6 text-blue-600 mr-3" />
                    <h4 className="text-xl font-bold text-gray-900">Septic Waste Disposal & Transportation</h4>
                  </div>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Fecal Sludge Management (FSM)
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Partnerships with STPs
                    </li>
                  </ul>
                </div>
                {/* Waste Disposal & Transportation end here */}
              </div>
            </div>

            {/* <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <img 
                  src="https://images.pexels.com/photos/6195134/pexels-photo-6195134.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Septic tank repair"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <Wrench className="h-6 w-6 text-blue-600 mr-3" />
                    <h4 className="text-xl font-bold text-gray-900">Repair & Maintenance</h4>
                  </div>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Drain Field Restoration
                    </li>
                    <li className="flex items-start">
                      <Camera className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      Camera Inspections for Leak Detection
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <img 
                  src="https://images.pexels.com/photos/1267696/pexels-photo-1267696.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Waste disposal truck"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <Truck className="h-6 w-6 text-blue-600 mr-3" />
                    <h4 className="text-xl font-bold text-gray-900">Waste Disposal & Transportation</h4>
                  </div>
                  <ul className="text-gray-600 space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Fecal Sludge Management (FSM)
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Partnerships with STPs
                    </li>
                  </ul>
                </div>
              </div>
            </div> */}
          </div>

          {/* Water Sump and Tank Services */}
          <div className="mb-6">
            <div className="text-center mb-4">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Water Sump and Tank Services</h3>
              <div className="w-24 h-1 bg-green-600 mx-auto rounded-full"></div>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <img 
//                  src="https://images.pexels.com/photos/6195143/pexels-photo-6195143.jpeg?auto=compress&cs=tinysrgb&w=1200" 
//                  src="C:\Personal\Cleaning services\Website\images\tank cleaning.jpg"
                  src="tank cleaning.jpg"
                  alt="Professional Water Tank and Sump Cleaning Services in Bangalore - High Pressure Jet Washing by WASAZO"
                  className="w-full h-64 object-cover"
                />
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <Droplets className="h-8 w-8 text-green-600 mr-4" />
                    <h4 className="text-2xl font-bold text-gray-900">Residential & Commercial Water Sump Cleaning Services</h4>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-3">Cleaning Services:</h5>
                      <ul className="text-gray-600 space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          Sludge & Sediment Removal
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          High-Pressure Jet Washing
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          Complete Disinfection
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-3">Maintenance Plans:</h5>
                      <ul className="text-gray-600 space-y-2">
                        <li className="flex items-start">
                          <Calendar className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                          Regular AMC (Annual Maintenance Contracts)
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          Scheduled Maintenance Visits
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Swimming Pool Services */}
          <div>
            <div className="text-center mb-4">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Swimming Pool Cleaning Services</h3>
              <div className="w-24 h-1 bg-cyan-600 mx-auto rounded-full"></div>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <img 
//                  src="https://images.pexels.com/photos/261169/pexels-photo-261169.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                  src='Pool cleaning.webp'
                  alt="Professional Swimming Pool Cleaning Services in Bangalore - Residential and Commercial Pool Maintenance by WASAZO"
                  className="w-full h-64 object-cover"
                />
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <Waves className="h-8 w-8 text-cyan-600 mr-4" />
                    <h4 className="text-2xl font-bold text-gray-900">Residential & Commercial Swimming Pool Maintenance</h4>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-3">Regular Cleaning:</h5>
                      <ul className="text-gray-600 space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0" />
                          Weekly/Monthly Cleaning Contracts
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0" />
                          Skimming, Vacuuming & Brushing
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-3">Deep Cleaning:</h5>
                      <ul className="text-gray-600 space-y-2">
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0" />
                          Tile & Surface Cleaning
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-cyan-500 mr-2 mt-0.5 flex-shrink-0" />
                          Algae Removal & Stain Treatment
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Served Section */}
      {/* <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">CLIENTS SERVED</h2>
            <p className="text-lg text-gray-600">Trusted by leading organizations across Bangalore</p>
          </div>
          
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll space-x-12 items-center">
              {[...clients, ...clients].map((client, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 bg-gradient-to-r from-blue-50 to-cyan-50 px-8 py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  <span className="text-lg font-semibold text-gray-800 whitespace-nowrap">
                    {client}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* Contact Section */}
      <section id="contact" className="py-6 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-13">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Contact WASAZO ?</h2>
            <p className="text-xl text-gray-600">Get in touch for septic tank, water sump, and swimming pool cleaning services - 24/7 Emergency Services</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-15 rounded-2xl">
                {/* <h3 className="text-2xl font-bold text-gray-900 mb-6">Get a Free Quote</h3> */}
                <div className="space-y-6">
                  <div className="flex items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                    <Phone className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Call Us Now</p>
                      <a href="tel:9900150496" className="text-blue-600 hover:text-blue-700 transition-colors">
                        +91 9900150496
                      </a>
                      <span className="text-gray-500 mx-2">|</span>
                      {/* <br /> */}
                      <a href="tel:9900150594" className="text-blue-600 hover:text-blue-700 transition-colors">
                        +91 9900150594
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                    <MapPin className="h-6 w-6 text-green-600 mr-4 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Office Address</p>
                      <p className="text-gray-600">Talakaveri Layout, Amruthahalli, Bangalore</p>
                    </div>
                  </div>
                  
                  {/* <div className="flex items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                    <Zap className="h-6 w-6 text-purple-600 mr-4 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Emergency Service</p>
                      <p className="text-gray-600">24/7 Available</p>
                    </div>
                  </div> */}
        {/* About Us Section START here */}
        {/* <div id="about"
          className="text-center mb-10 scroll-mt-24" // Tailwind: adds margin-top when scrolling
        >
          <h2 className="text-xl font-bold text-gray-800 mb-2"> About Us, Why Choose WASAZO ?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We are Bangalore's trusted cleaning service provider with years of experience and a commitment to excellence.
          </p>
        </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Licensed & Certified</p>
                      <p className="text-gray-600">Fully qualified professionals with proper certifications</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Modern Equipment</p>
                      <p className="text-gray-600">Latest cleaning technology for efficient service</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Competitive Pricing</p>
                      <p className="text-gray-600">Transparent pricing with no hidden charges</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Customer Satisfaction</p>
                      <p className="text-gray-600">100% satisfaction guarantee on all services</p>
                    </div>
                  </div>
          {/* </div> */}
        {/* </div> */}
          <div className="text-center mb-10" id="about">
            <h2 className="text-xl font-bold text-gray-800 mb-2"> About Us, Why Choose WASAZO ?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We are Bangalore's trusted cleaning service provider with years of experience and a commitment to excellence.
            </p>
          </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Professional WasazoBuddy</p>
                      <p className="text-gray-600">Fully qualified professionals team</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Modern Equipment</p>
                      <p className="text-gray-600">Latest cleaning technology for efficient service</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Competitive Pricing</p>
                      <p className="text-gray-600">Transparent pricing with no hidden charges</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Customer Satisfaction</p>
                      <p className="text-gray-600">Best possible services with utmost precision</p>
                    </div>
                  </div>
          {/* </div> */}
        {/* </div> */}        
        {/* About Us Section ends here */}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white border-2 border-gray-200 p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-6">
                  <MessageSquare className="h-8 w-8 text-blue-600 mr-3" />
                  <h3 className="text-2xl font-bold text-gray-900">Send Enquiry</h3>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                    <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                    <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                      Service Required *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select a service</option>
                      <option value="septic-installation">Septic Tank Installation</option>
                      <option value="septic-cleaning">Septic Tank Cleaning & Pumping</option>
                      <option value="septic-repair">Septic Tank Repair & Maintenance</option>
                      <option value="septic-disposal">Septic Waste Disposal</option>
                      <option value="water-sump">Water Sump/Tank Cleaning</option>
                      <option value="swimming-pool">Swimming Pool Cleaning</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Message/Requirements
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={1}    // Show only one line
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-vertical"
                      placeholder="Please describe your requirements or any specific details..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2" />
                        Send Enquiry
                      </>
                    )}
                  </button>
                </form>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Quick Response:</strong> We typically respond to enquiries within 30 minutes during business hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>       {/* added to fix div close issue */}

      {/* About Section */}
      {/* <section id="about" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4"> ABOUT US ?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are Bangalore's trusted cleaning service provider with years of experience and a commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-blue-50 hover:bg-blue-100 transition-all duration-300 transform hover:scale-105">
              <CheckCircle className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Licensed & Insured</h3>
              <p className="text-gray-600">Fully certified professionals with comprehensive insurance coverage for your peace of mind.</p>
            </div>
            
            <div className="text-center p-8 rounded-xl bg-green-50 hover:bg-green-100 transition-all duration-300 transform hover:scale-105">
              <Zap className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">24/7 Emergency</h3>
              <p className="text-gray-600">Round-the-clock emergency services for urgent cleaning and unclogging needs.</p>
            </div>
            
            <div className="text-center p-8 rounded-xl bg-purple-50 hover:bg-purple-100 transition-all duration-300 transform hover:scale-105">
              <Settings className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Modern Equipment</h3>
              <p className="text-gray-600">State-of-the-art cleaning equipment and eco-friendly methods for best results.</p>
            </div>
          </div>
        </div>
      </section>

          <div className="mt-12">
              <div className="bg-gray-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose H2O Support?</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Licensed & Certified</p>
                      <p className="text-gray-600">Fully qualified professionals with proper certifications</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Modern Equipment</p>
                      <p className="text-gray-600">Latest cleaning technology for efficient service</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Competitive Pricing</p>
                      <p className="text-gray-600">Transparent pricing with no hidden charges</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Customer Satisfaction</p>
                      <p className="text-gray-600">100% satisfaction guarantee on all services</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-blue-600 rounded-xl text-white">
                  <h4 className="text-lg font-bold mb-2">Ready to Get Started?</h4>
                  <p className="mb-4">Call us now for immediate service or to schedule an appointment</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a 
                      href="tel:9900150496"
                      className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold text-center hover:bg-gray-100 transition-all duration-300"
                    >
                      Call Now: 9900150496
                    </a>
                    <a 
                      href="tel:9900150594"
                      className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold text-center hover:bg-gray-100 transition-all duration-300"
                    >
                      Call Now: 9900150594
                    </a>
                  </div>
                </div>
              </div>
          </div>
        </div> */}
      </section>

      {/* Clients Served Section */}
      <section className="py-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">CLIENTS SERVED</h2>
            <p className="text-lg text-gray-600">Trusted by leading organizations across Bangalore</p>
          </div>
          
          <div className="relative overflow-hidden">
            {/* Change 'animate-scroll' in .CSS file speed-up or slow down  */}
            <div className="flex animate-scroll space-x-12 items-center">
              {[...clients, ...clients].map((client, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 bg-gradient-to-r from-blue-50 to-cyan-50 px-8 py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-500 transform hover:scale-105"
                >
                  <span className="text-lg font-semibold text-gray-800 whitespace-nowrap">
                    {client}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* WhatsApp & Call Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-50">
        {/* WhatsApp Button */}
        <div className="relative group" ref={waRef}>
          <button
            className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center"
            title="Chat on WhatsApp"
            type="button"
            onClick={() => {
              setWaOpen((prev) => !prev);
              setCallOpen(false);
            }}
          >
            <MessageCircle className="h-6 w-6" />
            <span className="ml-2">WhatsApp</span>
          </button>
          {waOpen && (
            <div
              className="absolute right-0 bottom-full mb-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
            >
              <a
                href="https://wa.me/919900150496"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2 text-gray-800 hover:bg-green-100 hover:text-green-700 rounded-t-lg"
              >
                WhatsApp: 9900150496
              </a>
              <a
                href="https://wa.me/919900150594"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-2 text-gray-800 hover:bg-green-100 hover:text-green-700 rounded-b-lg"
              >
                WhatsApp: 9900150594
              </a>
            </div>
          )}
        </div>

        {/* Call Button */}
        <div className="relative group" ref={callRef}>
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center"
            title="Call Now"
            type="button"
            onClick={() => {
              setCallOpen((prev) => !prev);
              setWaOpen(false);
            }}
          >
            <Phone className="h-6 w-6" />
            <span className="ml-2">Call Now</span>
          </button>
          {callOpen && (
            <div
              className="absolute right-0 bottom-full mb-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
            >
              <a
                href="tel:9900150496"
                className="block px-4 py-2 text-gray-800 hover:bg-blue-100 hover:text-blue-700 rounded-t-lg"
              >
                Call: 9900150496
              </a>
              <a
                href="tel:9900150594"
                className="block px-4 py-2 text-gray-800 hover:bg-blue-100 hover:text-blue-700 rounded-b-lg"
              >
                Call: 9900150594
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-0">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Droplets className="h-8 w-8 text-blue-400" />
                <span className="text-xl font-bold">H2O Support</span>
              </div>
              <p className="text-gray-300 mb-4">
                Professional cleaning services for septic tanks, water sumps, and swimming pools in Bangalore.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-300">
                <li>Septic Tank Cleaning</li>
                <li>Water Sump Cleaning</li>
                <li>Swimming Pool Maintenance</li>
                <li>Emergency Services</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-300">
                <p>📞 +91 9900150496</p>
                <p>📞 +91 9900150594</p>
                <p>📍 Jakkur, Bangalore</p>
                <p>🕒 24/7 Emergency Service</p>
              </div>
            </div>
          </div> */}
          <div className="border-t border-gray-600 mt-1 pt-1 text-center text-gray-500">
            <p>&copy; 2025 WASAZO. All rights reserved. | Professional Cleaning Services in Bangalore</p>
          </div>
         </div> 
      </footer>
    </div>
  );
}

export default App;