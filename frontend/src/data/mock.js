export const mockData = {
  navigationLinks: [
    { id: 1, name: 'Useful Links', path: '/useful-links' },
    { id: 2, name: 'List of Services', path: '/list-of-services' },
    { id: 3, name: 'Required Documents for CTE/CTO', path: '/documents' },
    { id: 4, name: 'Granting Procedure', path: '/granting-procedure' },
    { id: 5, name: 'RTI', path: '/rti' },
    { id: 6, name: 'Fee Structure', path: '/fee-structure' },
    { id: 7, name: 'Fee Calculator', path: '/fee-calculator' },
    { id: 8, name: 'Private Sampling & Analysis', path: '/sampling' }
  ],

  loginPortals: [
    { id: 1, name: 'Department Login', type: 'department', color: 'blue', icon: 'Shield' },
    { id: 2, name: 'Applicant Login', type: 'applicant', color: 'green', icon: 'User' },
    { id: 3, name: 'Consultant Login', type: 'consultant', color: 'purple', icon: 'UserCheck' }
  ],

  serviceCards: [
    { id: 1, title: 'Business Locations', icon: 'MapPin', color: 'from-orange-400 to-orange-500', path: '/business-locations' },
    { id: 2, title: 'SOP of Inspection', icon: 'FileText', color: 'from-yellow-400 to-yellow-500', path: '/sop-inspection' },
    { id: 3, title: 'Feedback / Grievance', icon: 'MessageSquare', color: 'from-teal-500 to-cyan-600', path: '/feedback' },
    { id: 4, title: 'Crisis Group', icon: 'AlertTriangle', color: 'from-rose-400 to-pink-500', path: '/crisis-group' },
    { id: 5, title: 'ERC Legislations', icon: 'BookOpen', color: 'from-purple-600 to-purple-700', path: '/erc-legislations' },
    { id: 6, title: 'ERC Guidelines', icon: 'FileCheck', color: 'from-blue-500 to-blue-600', path: '/erc-guidelines' }
  ],

  circularNotices: [
    { id: 1, title: 'Ease of Doing Business', date: '2025-01-15', icon: 'FileText' },
    { id: 2, title: 'Granting Procedure and Timeline', date: '2025-01-10', icon: 'FileText' },
    { id: 3, title: 'Disposal of Used Batteries', date: '2025-01-05', icon: 'FileText' },
    { id: 4, title: 'Environmental Clearance Updates', date: '2024-12-28', icon: 'FileText' },
    { id: 5, title: 'Pollution Control Measures', date: '2024-12-20', icon: 'FileText' }
  ],

  formsTemplates: [
    { id: 1, title: 'Auto Renewal Self Certification', icon: 'FileText' },
    { id: 2, title: 'Air Form', icon: 'FileText' },
    { id: 3, title: 'Water Form', icon: 'FileText' },
    { id: 4, title: 'Hazardous Waste Form', icon: 'FileText' },
    { id: 5, title: 'Consent Application Form', icon: 'FileText' }
  ],

  boardMessages: [
    {
      id: 1,
      title: 'Our Commitment to a Cleaner and Greener Madhya Pradesh',
      content: `The Madhya Pradesh Pollution Control Board (MPPCB) is committed to safeguarding the environment and ensuring sustainable development across the state. Through effective regulation, public awareness, and fostering collaboration with industries and communities, we strive to minimize pollution and safeguard our natural resources. We call upon all citizens, institutions, and businesses to join hands in preserving ecological balance and upholding environmental responsibility. Let us work together toward a cleaner, healthier, and more sustainable Madhya Pradesh.`,
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800',
      imageAlt: 'Hands holding Earth with growing plant',
      imageCaption: 'Global Environmental Care'
    },
    {
      id: 2,
      title: 'Our Pledge for a Sustainable and Pollution-Free Madhya Pradesh',
      content: `At the Madhya Pradesh Pollution Control Board (MPPCB), we are dedicated to protecting the environment and promoting sustainable growth throughout the state. By enforcing environmental regulations, raising public awareness, and fostering collaboration with industries and communities, we strive to minimize pollution and safeguard our natural resources. We call upon all citizens, institutions, and businesses to join hands in preserving ecological balance and upholding environmental responsibility. Let us work together toward a cleaner, healthier, and more sustainable Madhya Pradesh.`,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800',
      imageAlt: 'Hands protecting a green plant',
      imageCaption: 'Environmental Protection'
    }
  ],

  industryStats: {
    total: 66331,
    categories: [
      { name: 'Red', count: 89019, color: 'bg-red-100 text-red-700 border-red-300' },
      { name: 'Orange', count: 2, color: 'bg-orange-100 text-orange-700 border-orange-300' },
      { name: 'Green', count: 0, color: 'bg-green-100 text-green-700 border-green-300' }
    ]
  },

  healthCareFacilities: {
    total: 21572,
    categories: [
      { name: 'Small', count: 114355, color: 'bg-slate-100 text-slate-700 border-slate-300' },
      { name: 'Medium', count: 12127, color: 'bg-slate-100 text-slate-700 border-slate-300' },
      { name: 'Large', count: 7588, color: 'bg-slate-100 text-slate-700 border-slate-300' }
    ]
  },

  consentStats: {
    totalConsents: 134070,
    consentToEstablish: 36362,
    consentToOperate: 115728,
    applications: {
      granted: 134070,
      rejected: 17037,
      pending: 983
    }
  },

  monthlyStats: {
    inspectionsDone: 5,
    consents: 9,
    consentToEstablish: 7,
    consentToOperate: 2,
    applications: {
      granted: 2,
      rejected: 0,
      pending: 7
    }
  }
};
