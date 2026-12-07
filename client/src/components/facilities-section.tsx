export default function FacilitiesSection() {
  return (
    <section id="facilities" className="bg-gradient-to-br from-light-gray to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Private <span className="text-medical-blue">Clinics</span>
          </h2>
          <p className="text-xl text-medical-gray max-w-3xl mx-auto">
            I see private patients through Buckinghamshire Private Healthcare at two Buckinghamshire hospitals.
            Self-pay patients do not need a GP referral. Some insurers ask for one, so please check with yours.
          </p>
        </div>



        {/* Buckinghamshire Healthcare Connection */}
        <div className="mt-16 bg-white rounded-xl p-8 shadow-lg">
          <div className="text-center">
            <div className="w-16 h-16 bg-medical-blue rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Where and how to book</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto mb-8">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Locations</h4>
                <ul className="space-y-1 text-medical-gray">
                  <li>Stoke Mandeville Hospital, Aylesbury</li>
                  <li>Amersham Hospital, Amersham</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Insurance and self-pay</h4>
                <ul className="space-y-1 text-medical-gray">
                  <li>Recognised by all major UK health insurers except AXA</li>
                  <li>Self-pay patients welcome</li>
                  <li>No GP referral needed for self-pay; some insurers require one</li>
                </ul>
              </div>
            </div>
            <p className="text-medical-gray mb-6 max-w-3xl mx-auto">
              If you are insured, please check with your insurer that your policy covers the consultation before booking.
            </p>
            <a 
              href="https://buckinghamshireprivatehealthcare.co.uk/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-medical-blue font-semibold hover:text-soft-blue transition-colors duration-200 inline-flex items-center"
            >
              About Buckinghamshire Private Healthcare 
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
