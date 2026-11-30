import { FaUsers, FaHome, FaStar, FaHandshake, FaChartLine, FaShieldAlt, FaPlay } from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';
import { useSiteData } from './SiteDataContext';

export default function About() {
  const { getSection } = useSiteData();
  const content = getSection('about', {
    heroTitle: 'About Quarter',
    heroSubtitle: 'Building Dreams, Creating Legacies',
    heroImage: 'https://images.unsplash.com/photo-1609550681228-e79523be3e3e?q=80&w=1074&auto=format&fit=crop',
    whoHeading: 'Who We Are',
    whoParagraphs: [
      "Quarter is more than just a real estate company—we're your partners in one of life's most important decisions. We've built our reputation on trust, expertise, and unwavering commitment to our clients' success.",
      "With over 15 years of experience navigating the property market, we've helped hundreds of families find their perfect homes and investors discover profitable opportunities. Our approach combines deep market knowledge with genuine care for every client we serve.",
      "At Quarter, we believe in building relationships that last long after the keys change hands. We're not just selling properties—we're helping people achieve their dreams and build their future.",
    ],
    officeImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop',
    valuesHeading: 'Our Core Values',
    valuesIntro: 'The principles that guide everything we do at Quarter and ensure exceptional results for every client',
    values: [
      { title: 'Integrity First', description: 'We operate with complete transparency and honesty in every transaction, ensuring you always know where you stand.' },
      { title: 'Client-Centered', description: 'Your goals are our priority. We listen carefully and tailor our approach to meet your unique needs and vision.' },
      { title: 'Market Excellence', description: 'Deep local knowledge combined with cutting-edge market analysis to give you a competitive advantage.' },
      { title: 'Premium Service', description: 'White-glove service from start to finish, making your real estate journey smooth and stress-free.' },
    ],
    missionHeading: 'Our Mission',
    missionImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&h=600&fit=crop',
    missionParagraphs: [
      "At Quarter, our mission is to revolutionize the real estate experience by providing personalized, professional service that puts our clients' dreams first. We're committed to leveraging our expertise, market insights, and innovative strategies to deliver exceptional outcomes.",
      "Every property tells a story, and we're here to help you write yours. Whether you're buying your first home, selling a treasured property, or building an investment portfolio, the Quarter team is with you every step of the way.",
    ],
    whyHeading: 'Why Choose Quarter',
    whyIntro: "We're not just another real estate company. Here's what sets us apart",
    whyCards: [
      { title: 'Local Expertise', description: 'Deep understanding of local markets, neighborhoods, and property values that gives you a competitive edge.' },
      { title: 'Trusted Relationships', description: 'We build lasting partnerships based on trust, transparency, and a genuine commitment to your success.' },
      { title: 'Proven Results', description: 'Track record of successful transactions and satisfied clients who trust us with their biggest investments.' },
    ],
    ctaHeading: 'Ready to Get Started?',
    ctaDescription: "Let's discuss how Quarter can help you achieve your real estate goals",
    ctaButton: 'Contact Us Today',
  });
  if (content.enabled === false) return null;

  const valueIcons = [FaShieldAlt, FaUsers, FaChartLine, FaStar];
  const whyIcons = [FaHome, FaHandshake, FaStar];
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/918084872966', '_blank');
  };

  return (
    <div className="w-full bg-white">
      {/* Hero Section with Overlay */}
      <div 
        className='relative w-full h-96 flex justify-center items-center bg-cover bg-center'
        style={{
          backgroundImage: `url('${content.heroImage}')`
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-white text-5xl lg:text-6xl font-bold mb-4">{content.heroTitle}</h1>
          <p className="text-white text-xl lg:text-2xl font-light">{content.heroSubtitle}</p>
        </div>
      </div>

   
      {/* Who We Are Section */}
      <div className="w-full py-20 px-4 bg-gray-50">
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>   
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
                {content.whoHeading}
              </h2>
              {content.whoParagraphs.map((paragraph) => <p key={paragraph} className="mb-6 text-lg leading-relaxed text-gray-600">{paragraph}</p>)}
              <div className="flex items-center gap-3 text-orange-500">
                <MdVerified className="text-3xl" />
                <span className="text-gray-700 font-semibold text-lg">Certified Real Estate Professionals</span>
              </div>
            </div>
            <div className="relative">
              <img
                src={content.officeImage}
                alt="Quarter office"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-900 rounded-xl -z-10"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-orange-500 rounded-xl -z-10"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="w-full py-20 px-4">
         <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>   
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">{content.valuesHeading}</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {content.valuesIntro}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.values.map((value, index) => {
              const ValueIcon = valueIcons[index % valueIcons.length];
              return (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                <div className="text-orange-500 mb-4">
                  <ValueIcon className="text-4xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            );})}
          </div>
        </div>
      </div>

      {/* Our Mission Section */}
      <div className="w-full py-20 px-4 bg-gray-50">
         <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>   
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <img
                src={content.missionImage}
                alt="Team meeting"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
                {content.missionHeading}
              </h2>
              {content.missionParagraphs.map((paragraph) => <p key={paragraph} className="mb-6 text-lg leading-relaxed text-gray-600">{paragraph}</p>)}
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Quarter */}
      <div className="w-full py-20 px-4">
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>   
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">{content.whyHeading}</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {content.whyIntro}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {content.whyCards.map((card, index) => {
              const WhyIcon = whyIcons[index % whyIcons.length];
              return <div key={card.title} className="rounded-xl border border-orange-100 bg-gradient-to-br from-orange-50 to-white p-8">
                <WhyIcon className="mb-4 text-5xl text-orange-500" />
                <h3 className="mb-3 text-2xl font-bold text-gray-800">{card.title}</h3>
                <p className="leading-relaxed text-gray-600">{card.description}</p>
              </div>;
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="w-full py-20 px-4 bg-sky-950 to-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {content.ctaHeading}
          </h2>
          <p className="text-white text-xl mb-8 font-light">
            {content.ctaDescription}
          </p>
          <button 
          onClick={handleWhatsAppClick}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg px-12 py-4 rounded-full transition-colors shadow-lg">
            {content.ctaButton}
          </button>
        </div>
      </div>
    </div>
  );
}