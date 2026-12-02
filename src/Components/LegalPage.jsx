import { useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';

const policies = {
  'privacy-policy': {
    title: 'Privacy Policy',
    intro: 'This policy explains how Quarter Service handles information when you visit our website or contact us about real estate services.',
    sections: [
      {
        title: 'Information you provide',
        paragraphs: [
          'When you submit an inquiry, request a quote, or contact us, you may provide details such as your name, email address, phone number, property preferences, and the message you send.',
          'Please do not include sensitive personal information in a general inquiry form or message.',
        ],
      },
      {
        title: 'How we use information',
        paragraphs: [
          'We use the information you provide to respond to questions, discuss properties or services, arrange follow-up, and improve how we communicate with you.',
          'If you contact us through a third-party service such as WhatsApp, that service will process your information under its own privacy terms.',
        ],
      },
      {
        title: 'Sharing and service providers',
        paragraphs: [
          'We may make information available to service providers that help us operate the website or respond to inquiries. Information may also be disclosed where required by law or to protect our rights and the safety of others.',
          'This website may link to third-party websites and services. We do not control their privacy practices, so please review their policies before sharing information with them.',
        ],
      },
      {
        title: 'Retention and your choices',
        paragraphs: [
          'We keep inquiry information only for as long as it is reasonably needed for the purposes described above, to meet applicable legal requirements, or to resolve a matter.',
          'You may contact us using the details shown on our Contact page to ask about information you have provided or to request that we update or remove it, subject to applicable requirements.',
        ],
      },
      {
        title: 'Changes and contact',
        paragraphs: [
          'We may update this policy as our website or practices change. The latest version will be posted on this page.',
          'For privacy questions, please contact us through our Contact page.',
        ],
      },
    ],
  },
  'terms-of-service': {
    title: 'Terms of Service',
    intro: 'These terms apply to your use of the Quarter Service website. By using the website, you agree to use it responsibly and in accordance with these terms.',
    sections: [
      {
        title: 'Website information',
        paragraphs: [
          'Property listings, prices, availability, descriptions, images, and other website content are provided for general information and may change without notice. We do not guarantee that listing information is complete, current, or error-free.',
          'Please independently verify property details and obtain appropriate professional advice before making a real estate or financial decision. A website inquiry does not create a brokerage, agency, or other professional relationship.',
        ],
      },
      {
        title: 'Using this website',
        paragraphs: [
          'You agree not to misuse the website, interfere with its operation, attempt unauthorized access, submit misleading information, or use its content in a way that violates applicable law or another person’s rights.',
          'You are responsible for the accuracy of the contact details and other information you submit.',
        ],
      },
      {
        title: 'Intellectual property',
        paragraphs: [
          'Website text, design, branding, and other materials are owned by or used with permission by their respective rights holders. You may view and use the website for personal, non-commercial purposes, but may not reproduce or distribute its content without permission, except where applicable law allows.',
        ],
      },
      {
        title: 'Third-party services',
        paragraphs: [
          'The website may link to or use third-party websites and services. Those services are governed by their own terms and policies, and we are not responsible for their content or operation.',
        ],
      },
      {
        title: 'Disclaimers and changes',
        paragraphs: [
          'The website is provided on an “as available” basis. To the extent permitted by law, Quarter Service makes no warranties regarding uninterrupted availability or the accuracy of all website content.',
          'We may update these terms or change website features from time to time. Continued use of the website after updated terms are posted means you accept the revised terms.',
        ],
      },
      {
        title: 'Contact',
        paragraphs: [
          'If you have questions about these terms, please contact us through our Contact page.',
        ],
      },
    ],
  },
  'cookie-policy': {
    title: 'Cookie Policy',
    intro: 'This page describes how cookies and similar browser storage may be used when you visit the Quarter Service website.',
    sections: [
      {
        title: 'What cookies are',
        paragraphs: [
          'Cookies are small files stored by your browser. Similar technologies, such as local storage, can remember information on your device between visits.',
        ],
      },
      {
        title: 'How they may be used',
        paragraphs: [
          'Cookies or similar technologies may be used to support essential website functions, remember preferences, understand how the website is used, or support features provided by third parties.',
          'The cookies used can depend on which pages and embedded services you use. Third-party services may set their own cookies under their own policies.',
        ],
      },
      {
        title: 'Managing cookies',
        paragraphs: [
          'Most browsers let you review, block, or delete cookies in their settings. Blocking some cookies may affect how parts of the website work.',
          'You can also clear locally stored website data through your browser settings. Any choice you make applies to that browser and device.',
        ],
      },
      {
        title: 'Updates and contact',
        paragraphs: [
          'We may update this policy if website features or technology change. For questions about cookies, please contact us through our Contact page.',
        ],
      },
    ],
  },
};

const policyLinks = [
  { slug: 'privacy-policy', label: 'Privacy Policy' },
  { slug: 'terms-of-service', label: 'Terms of Service' },
  { slug: 'cookie-policy', label: 'Cookie Policy' },
];

export default function LegalPage({ slug }) {
  const policy = policies[slug];

  useEffect(() => {
    if (policy) document.title = `${policy.title} | Quarter Service`;
  }, [policy]);

  if (!policy) return <Navigate to="/" replace />;

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-sky-950 px-4 py-16 text-center text-white sm:py-20">
        <p className="font-semibold uppercase tracking-[0.2em] text-orange-300">Quarter Service</p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">{policy.title}</h1>
        <p className="mx-auto mt-5 max-w-3xl leading-7 text-blue-100">{policy.intro}</p>
        <p className="mt-5 text-sm text-blue-200">Last updated: December 2, 2026</p>
      </header>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_260px] lg:px-8">
        <article className="space-y-8 rounded-2xl bg-white p-6 shadow-sm sm:p-10">
          {policy.sections.map((section, index) => (
            <section key={section.title} aria-labelledby={`policy-section-${index}`}>
              <h2 id={`policy-section-${index}`} className="text-xl font-bold text-gray-900 sm:text-2xl">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-7 text-gray-600">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>
          ))}
        </article>

        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">Related policies</h2>
          <nav aria-label="Related policies" className="mt-4 flex flex-col gap-3">
            {policyLinks.map((item) => (
              <Link
                key={item.slug}
                to={`/${item.slug}`}
                aria-current={item.slug === slug ? 'page' : undefined}
                className={`rounded-lg px-4 py-3 font-medium transition-colors ${
                  item.slug === slug
                    ? 'bg-orange-50 text-orange-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-orange-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link to="/contact" className="mt-6 inline-flex font-semibold text-sky-900 hover:text-orange-600">
            Contact us
          </Link>
        </aside>
      </div>
    </main>
  );
}
