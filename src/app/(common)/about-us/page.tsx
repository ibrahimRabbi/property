import React from 'react';

const termsData = [
  {
    id: 1,
    title: "Acceptance",
    content: "By using Peored, you acknowledge that you are at least 18 years old and capable of entering into a legally binding agreement. These Terms of Use apply to all users, including customers, contractors, and visitors to the website."
  },
  {
    id: 2,
    title: "Platform Overview",
    content: "Peored is a service-providing platform that connects customers with contractors for tasks such as residential cleaning, painting, landscaping and more. We act as an intermediary to facilitate secure communication, payment processing, and dispute resolution."
  },
  {
    id: 3,
    title: "User Accounts",
    subsections: [
      {
        subtitle: "a. Account Creation",
        content: "To use certain features, you must create an account by providing accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials."
      },
      {
        subtitle: "b. Account Responsibilities",
        content: "You agree to:",
        list: [
          "Use your account for lawful purposes only.",
          "Notify us immediately if you suspect unauthorized use of your account.",
          "Be responsible for all activities conducted under your account.",
          "Not share your account credentials or allow others to use your account in violations of these terms."
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Use of the Platform",
    content: "You agree to use Peored only for lawful purposes and in accordance with these Terms of Use. Prohibited activities include, but are not limited to:",
    list: [
      "Posting false or misleading information.",
      "Engaging in unauthorized commercial activities.",
      "Violating intellectual property rights.",
      "Attempting to hack or disrupt the platform's functionality.",
      "Circumventing our payment or communication systems.",
      "Harassing or threatening other users."
    ]
  },
  {
    id: 5,
    title: "Payments",
    subsections: [
      {
        subtitle: "a. Payments",
        content: "All payments between customers and contractors are processed through our secure escrow system. Payments are released only after the service is completed or as agreed upon by both parties."
      },
      {
        subtitle: "b. Fees",
        content: "Peored may charge a fee for certain services, as outlined during transactions."
      },
      {
        subtitle: "c. Refunds",
        content: "Refunds will be processed according to our Dispute Resolution Policy or as mutually agreed between the customer and contractor."
      }
    ]
  },
  {
    id: 6,
    title: "Dispute Resolution",
    content: "If a dispute arises between a customer and contractor, it can be resolved through our platform's Dispute Resolution System:",
    list: [
      "A $25 dispute fee and 5% of the project cost will be charged to the losing party.",
      "Additional rules regarding disputes are outlined in the Dispute Resolution Policy available on our website.",
      "We encourage users to resolve conflicts amicably before initiating a formal dispute."
    ]
  },
  {
    id: 7,
    title: "User Conduct",
    content: "By using the platform, you agree to:",
    list: [
      "Treat other users with respect.",
      "Comply with applicable laws and regulations.",
      "Refrain from harassment, discrimination, or abusive behavior."
    ]
  }
];

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12 lg:py-16 px-4 md:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-6 md:p-8 lg:p-12">
        {/* Header */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0EA800] text-center mb-8 md:mb-12">
          About Us
        </h1>

        {/* Welcome Section */}
        <div className="mb-6 md:mb-8">
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">
            Welcome to Peored ("we," "our," or "us"). These Terms of Use govern your access to and use of our website peeredup.com and related services. 
            By accessing or using our platform, you agree to comply with these terms. If you do not agree, you may not use the platform.
          </p>
        </div>

        {/* Dynamic Content */}
        <div className="space-y-6 md:space-y-8">
          {termsData.map((term) => (
            <div key={term.id}>
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 md:mb-4">
                {term.id}. {term.title}
              </h2>

              {/* Main content */}
              {term.content && (
                <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">
                  {term.content}
                </p>
              )}

              {/* Main list */}
              {term.list && (
                <ul className="list-disc pl-5 md:pl-6 space-y-1 text-sm md:text-base text-gray-700">
                  {term.list.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              )}

              {/* Subsections */}
              {term.subsections && (
                <div className="space-y-4">
                  {term.subsections.map((subsection, index) => (
                    <div key={index}>
                      <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-2">
                        {subsection.subtitle}
                      </h3>
                      <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-2">
                        {subsection.content}
                      </p>
                      {subsection.list && (
                        <ul className="list-disc pl-5 md:pl-6 space-y-1 text-sm md:text-base text-gray-700">
                          {subsection.list.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}