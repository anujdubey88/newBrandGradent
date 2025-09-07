import React, { createContext, useContext, useState, useEffect } from 'react';
import { contentAPI } from '../services/api';

// Default content structure
const defaultContent = {
  homepage: {
    heroTitle: 'Give Your BRAND The Due Attention.',
    heroSubtitle: 'Creating Beautiful and Dynamic Brands with Purpose',
    heroDescription: 'We are passionate about creating beautiful and dynamic brands with purpose. We specialise in crafting unique logos, brand identities, packaging, web development, and motion design that helps your business stand out from the competition. With 21+ years of combined experience, we deliver premium design solutions without shortcuts or templates.',
    aboutTitle: 'Our procedure is characterized by an agile method combining strategy, design and technology and excellent people too.',
    aboutSubtitle: '21+ years of experience',
    aboutDescription: 'At Brand Gradient, we are passionate about creating beautiful and dynamic brands with purpose. We believe branding doesn\'t end at a logo – we offer comprehensive brand identity services that build customer loyalty and drive business growth. With a blend of corporate, freelance, and product-building experience, our team brings a diverse skill set and a comprehensive understanding of various industries. We specialize in branding & advertising, social media marketing, commercial photography, web development, and application development – delivering exceptional results without shortcuts or templates.',
    servicesTitle: 'WHAT WE DO',
    servicesSubtitle: 'SERVICES',
    servicesDescription: 'We are passionate about creating beautiful and dynamic brands, with a purpose. We know branding doesn\'t end at a logo and we offer brand identity services to fit all your brand needs and beyond.',
    ctaTitle: 'START PROJECT',
    ctaDescription: 'Ready to bring your vision to life?',
    ctaButtonText: 'START PROJECT',
    brandsTitle: 'BRANDS WE\'VE WORKED WITH',
  },
  
  about: {
    title: 'About Brand Gradient',
    subtitle: '21+ years of experience',
    heroDescription: 'At Brand Gradient, we are passionate about creating beautiful and dynamic brands with purpose.',
    mission: 'We believe branding doesn\'t end at a logo – we offer comprehensive brand identity services that build customer loyalty and drive business growth.',
    vision: 'With a blend of corporate, freelance, and product-building experience, our team brings a diverse skill set and a comprehensive understanding of various industries.',
    values: 'We specialize in branding & advertising, social media marketing, commercial photography, web development, and application development – delivering exceptional results without shortcuts or templates.',
    history: 'Our procedure is characterized by an agile method combining strategy, design and technology and excellent people too.',
    teamTitle: 'Meet Our Team',
    teamDescription: 'Our talented team of creatives and strategists brings your vision to life.',
    experience: '21+ years of combined experience',
  },
  
  projects: {
    title: 'SELECTED WORK',
    subtitle: 'SELECTED WORK SELECTED WORK SELECTED WORK SELECTED WORK',
    description: 'Explore our creative solutions and successful projects across various industries.',
    categories: {
      horizon: {
        title: 'HORIZON',
        description: 'Horizon View - Modern web development project showcasing innovative design and functionality.',
        featured: true,
        category: 'webdev',
        link: '/webdev',
      },
      esteeDesign: {
        title: 'ESTEE DESIGN',
        description: 'Estee Design View - Complete brand identity and design solution for luxury market.',
        featured: true,
        category: 'brand',
        link: '/brand',
      },
      catherineDeMeur: {
        title: 'CATHERINE DE MEUR',
        description: 'Catherine De Meur View - Luxury jewellery brand photography and premium design work.',
        featured: true,
        category: 'jewellery',
        link: '/jewellery',
      },
      monarch: {
        title: 'MONARCH',
        description: 'Monarch View - Heritage storytelling and classic brand identity design.',
        featured: true,
        category: 'oldStories',
        link: '/oldStories',
      },
    },
  },
  
  services: {
    title: 'WHAT WE DO',
    subtitle: 'SERVICES',
    description: 'We are passionate about creating beautiful and dynamic brands, with a purpose. We know branding doesn\'t end at a logo and we offer brand identity services to fit all your brand needs and beyond.',
    servicesList: {
      branding: {
        title: 'BRANDING AND ADVERTISING',
        shortDescription: 'Premium brand-mark design. No shortcuts, no templates, no clip-art, no nonsense.',
        fullDescription: 'We create comprehensive brand identity solutions that go beyond just logos. Our premium brand-mark designs are crafted from scratch with no shortcuts, templates, clip-art, or nonsense. Each brand identity is unique and purposeful.',
        features: ['Premium Logo Design', 'Brand Guidelines', 'Visual Identity Systems', 'Brand Strategy', 'No Templates or Shortcuts'],
        price: 'Contact for Quote',
        link: 'https://brandgradient.com/services',
      },
      socialMedia: {
        title: 'SOCIAL MEDIA MARKETING',
        shortDescription: 'Our most beloved passion - creating brand identities from the ground up.',
        fullDescription: 'Social media marketing is our most beloved passion. We specialize in creating complete brand identities from the ground up, ensuring your brand tells a consistent story across all social platforms.',
        features: ['Brand Identity Development', 'Social Strategy', 'Content Creation', 'Community Management', 'Brand Storytelling'],
        price: 'Contact for Quote',
        link: 'https://brandgradient.com/services',
      },
      photography: {
        title: 'COMMERCIAL PHOTOGRAPHY',
        shortDescription: 'We create packaging with purpose and personality.',
        fullDescription: 'Our commercial photography services focus on creating packaging and product imagery with purpose and personality. We understand that great photography is essential for brand storytelling.',
        features: ['Product Photography', 'Packaging Photography', 'Commercial Shoots', 'Brand Photography', 'Creative Direction'],
        price: 'Contact for Quote',
        link: 'https://brandgradient.com/services',
      },
      appDevelopment: {
        title: 'APPLICATION DEVELOPMENT',
        shortDescription: 'Don\'t Stay Still. Its great way to stand out from competitors.',
        fullDescription: 'Don\'t stay still in today\'s competitive market. Our application development services are a great way to help your business stand out from competitors with innovative digital solutions.',
        features: ['Mobile App Development', 'Custom Applications', 'User Experience Design', 'Competitive Advantage', 'Innovation Focus'],
        price: 'Contact for Quote',
        link: 'https://brandgradient.com/services',
      },
      webDevelopment: {
        title: 'WEBSITE DEVELOPMENT',
        shortDescription: 'Don\'t Stay Still. Its great way to stand out from competitors.',
        fullDescription: 'Don\'t stay still in the digital landscape. Our website development services are a great way to help your business stand out from competitors with modern, functional, and beautiful websites.',
        features: ['Responsive Web Design', 'Modern Development', 'User Experience Focus', 'Competitive Edge', 'Custom Solutions'],
        price: 'Contact for Quote',
        link: 'https://brandgradient.com/services',
      },
    },
  },
  
  contact: {
    title: 'GET IN TOUCH',
    subtitle: 'START PROJECT',
    description: 'Ready to start your next project? We\'d love to hear from you and discuss how we can help bring your brand vision to life.',
    address: 'PRAJNA PURAM, KCG CAMPUS, OPP. PRL, NAVRANGPURA, AHMEDABAD, GUJARAT – 380015',
    phone: '+91 (000) 000-0000',
    email: 'hello@brandgradient.com',
    businessHours: {
      monday: '9:00 AM - 6:00 PM',
      tuesday: '9:00 AM - 6:00 PM',
      wednesday: '9:00 AM - 6:00 PM',
      thursday: '9:00 AM - 6:00 PM',
      friday: '9:00 AM - 6:00 PM',
      saturday: '10:00 AM - 4:00 PM',
      sunday: 'Closed',
    },
    ctaText: 'START PROJECT',
    socialText: 'Follow us on social media',
  },
  
  team: {
    title: 'OUR TEAM',
    subtitle: 'Meet the Creative Minds',
    description: 'Our talented team combines 21+ years of experience with fresh creativity to deliver exceptional results.',
    members: {
      creative_director: {
        name: 'Creative Director',
        position: 'Brand Strategy & Design',
        bio: 'Leading our creative vision with expertise in brand strategy and visual design. Specializes in creating meaningful brand experiences that connect with audiences.',
        expertise: ['Brand Strategy', 'Creative Direction', 'Visual Design', 'Design Thinking'],
        email: 'creative@brandgradient.com',
      },
      lead_developer: {
        name: 'Lead Developer',
        position: 'Technical Lead & Web Development',
        bio: 'Our technical expert specializing in modern web technologies and application development. Ensures every digital solution is built to perfection.',
        expertise: ['Web Development', 'Application Development', 'Technical Strategy', 'Digital Solutions'],
        email: 'dev@brandgradient.com',
      },
      marketing_specialist: {
        name: 'Marketing Specialist',
        position: 'Digital Marketing & Social Media',
        bio: 'Drives our digital marketing strategies with data-driven approaches. Expert in social media marketing and building brand presence online.',
        expertise: ['Social Media Marketing', 'Digital Strategy', 'Content Marketing', 'Brand Building'],
        email: 'marketing@brandgradient.com',
      },
      photographer: {
        name: 'Commercial Photographer',
        position: 'Photography & Visual Content',
        bio: 'Specialist in commercial photography and visual storytelling. Creates compelling imagery that brings brands to life.',
        expertise: ['Commercial Photography', 'Product Photography', 'Visual Storytelling', 'Creative Direction'],
        email: 'photo@brandgradient.com',
      },
    },
  },
  
  process: {
    title: 'Process we Follow',
    subtitle: 'Your new design in just four steps.',
    description: 'PROCESS PROCESS PROCESS PROCESS',
    steps: {
      step1: {
        number: '01',
        title: 'START WITH THE MARKET RESEARCH',
        subtitle: 'MARKET RESEARCH',
        description: 'We begin every project with comprehensive market research to understand your industry landscape and competitive environment.',
        features: ['Execution', 'Feedback & Iteration', 'Final Product'],
      },
      step2: {
        number: '02',
        title: 'USER RESEARCH',
        subtitle: 'USER RESEARCH',
        description: 'Understanding your target audience is crucial for creating effective design solutions that resonate with your customers.',
        features: ['Customer Demographics', 'Consumer Behavior', 'Competitor Analysis', 'Market Trends and Opportunities'],
      },
      step3: {
        number: '03',
        title: 'PROTOTYPING',
        subtitle: 'PROTOTYPING',
        description: 'We create detailed prototypes to test concepts and validate design approaches before final implementation.',
        features: ['Research of target audience', 'Testing Brand Perception', 'Building Strategy'],
      },
      step4: {
        number: '04',
        title: 'READY TO DESIGN',
        subtitle: 'READY TO DESIGN',
        description: 'With comprehensive research and validated prototypes, we move to the final design phase to bring your vision to life.',
        features: ['Concept Validation', 'Iterative Design', 'User Experience'],
      },
    },
    ctaText: 'GET IN TOUCH',
    ctaLink: '/contact',
  },
  
  global: {
    companyName: 'BRANDGRADIENT',
    tagline: 'Give Your BRAND The Due Attention.',
    copyright: '© 2025 BRANDGRADIENT. ALL RIGHTS RESERVED',
    socialLinks: {
      facebook: 'https://www.behance.net/TheDesignifyTeam',
      instagram: 'https://www.instagram.com/brandgradientofficial',
      linkedin: 'https://www.linkedin.com/company/brandgradient/',
      twitter: '',
    },
  },
  
  footer: {
    description: 'At Brand Gradient, we are passionate about creating beautiful and dynamic brands with purpose. We believe branding doesn\'t end at a logo – we offer comprehensive brand identity services that build customer loyalty and drive business growth.',
    quickLinks: ['About', 'Services', 'Portfolio', 'Process', 'Contact'],
    services: ['Branding & Advertising', 'Social Media Marketing', 'Commercial Photography', 'Application Development', 'Website Development'],
    copyright: '© 2025 BRANDGRADIENT. ALL RIGHTS RESERVED',
    address: 'PRAJNA PURAM, KCG CAMPUS, OPP. PRL, NAVRANGPURA, AHMEDABAD, GUJARAT – 380015',
    ctaText: 'START PROJECT',
    ctaLink: '/contact',
  },
};

// Create Context
const ContentContext = createContext();

// Content Provider Component
export const ContentProvider = ({ children }) => {
  const [content, setContent] = useState(defaultContent);
  const [isLoading, setIsLoading] = useState(true);

  // Load content from API on mount, fallback to localStorage then defaults
  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setIsLoading(true);
      
      // Try to load from API first
      const response = await contentAPI.getContent();
      if (response.data.success && response.data.data) {
        const apiContent = response.data.data;
        setContent({ ...defaultContent, ...apiContent });
        // Save to localStorage as backup
        localStorage.setItem('brandGradientContent', JSON.stringify(apiContent));
        return;
      }
    } catch (error) {
      console.log('API not available, loading from localStorage or defaults');
    }

    // Fallback to localStorage if API fails
    try {
      const savedContent = localStorage.getItem('brandGradientContent');
      if (savedContent) {
        const parsedContent = JSON.parse(savedContent);
        setContent({ ...defaultContent, ...parsedContent });
      }
    } catch (error) {
      console.error('Error loading content from localStorage:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Save content to localStorage whenever it changes
  const updateContent = (newContent) => {
    setContent(newContent);
    try {
      localStorage.setItem('brandGradientContent', JSON.stringify(newContent));
    } catch (error) {
      console.error('Error saving content to localStorage:', error);
    }
  };

  // Helper function to update nested content
  const updateNestedContent = (section, subsection, key, value) => {
    const newContent = {
      ...content,
      [section]: {
        ...content[section],
        [subsection]: {
          ...content[section][subsection],
          [key]: value,
        },
      },
    };
    updateContent(newContent);
  };

  // Helper function to update section content
  const updateSectionContent = (section, field, value) => {
    const newContent = {
      ...content,
      [section]: {
        ...content[section],
        [field]: value,
      },
    };
    updateContent(newContent);
  };

  // Reset to default content
  const resetContent = () => {
    setContent(defaultContent);
    localStorage.removeItem('brandGradientContent');
  };

  // Export content as JSON
  const exportContent = () => {
    const dataStr = JSON.stringify(content, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'brand-gradient-content.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  // Import content from JSON
  const importContent = (jsonContent) => {
    try {
      const parsedContent = typeof jsonContent === 'string' ? JSON.parse(jsonContent) : jsonContent;
      updateContent({ ...defaultContent, ...parsedContent });
      return { success: true, message: 'Content imported successfully!' };
    } catch (error) {
      console.error('Error importing content:', error);
      return { success: false, message: 'Error importing content. Please check the file format.' };
    }
  };

  const value = {
    content,
    updateContent,
    updateNestedContent,
    updateSectionContent,
    resetContent,
    exportContent,
    importContent,
    isLoading,
    defaultContent,
    loadContent, // Add loadContent to the context
  };

  return (
    <ContentContext.Provider value={value}>
      {children}
    </ContentContext.Provider>
  );
};

// Custom hook to use content
export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};

// Helper hooks for specific sections
export const useHomepageContent = () => {
  const { content } = useContent();
  return content.homepage;
};

export const useAboutContent = () => {
  const { content } = useContent();
  return content.about;
};

export const useProjectsContent = () => {
  const { content } = useContent();
  return content.projects;
};

export const useServicesContent = () => {
  const { content } = useContent();
  return content.services;
};

export const useContactContent = () => {
  const { content } = useContent();
  return content.contact;
};

export const useTeamContent = () => {
  const { content } = useContent();
  return content.team;
};

export const useProcessContent = () => {
  const { content } = useContent();
  return content.process;
};

export const useGlobalContent = () => {
  const { content } = useContent();
  return content.global;
};

export const useFooterContent = () => {
  const { content } = useContent();
  return content.footer;
};

export default ContentContext;
