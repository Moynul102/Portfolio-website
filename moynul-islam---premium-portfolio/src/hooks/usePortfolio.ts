import { useState, useEffect } from 'react';
import { db, OperationType, handleFirestoreError } from '../firebase';
import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';

export interface PortfolioData {
  hero: {
    headline: string;
    subheadline: string;
  };
  about: {
    content: string;
    focusPoints: string[];
  };
  services: {
    title: string;
    description: string;
    icon: string;
    color: string;
  }[];
  skills: string[];
  experience: {
    years: string;
    clients: { name: string; url: string }[];
  };
  projects: {
    title: string;
    category: string;
    image: string;
    link: string;
  }[];
  contact: {
    email: string;
    whatsapp: string;
    facebook: string;
    instagram: string;
    linkedin: string;
  };
}

const initialData: PortfolioData = {
  hero: {
    headline: "Stop Chasing Clients — Let Them Come To You",
    subheadline: "I’m MD Moynul Islam — I help businesses and startups grow online through SEO, Social Media Marketing, and high-converting digital strategies."
  },
  about: {
    content: "Hi, I'm Moynul Islam — a Digital Marketer focused on helping businesses grow online through smart marketing strategies.\n\nI help businesses improve visibility, attract the right audience, and convert attention into real leads and customers using SEO and social media marketing.",
    focusPoints: ["More Visibility", "More Traffic", "More Leads", "More Customers", "More Growth"]
  },
  services: [
    { title: "Social Media Marketing", description: "Organic growth strategies to build a loyal community and increase brand awareness.", icon: "Users", color: "blue" },
    { title: "Facebook & Instagram Ads", description: "High-converting paid campaigns targeted at your ideal customers for maximum ROI.", icon: "Megaphone", color: "orange" },
    { title: "SEO Optimization", description: "Rank higher on Google and attract organic traffic that converts into leads.", icon: "Search", color: "purple" },
    { title: "Brand Promotion", description: "Position your brand as an industry leader through strategic digital storytelling.", icon: "Target", color: "red" },
    { title: "Digital Strategy", description: "Comprehensive roadmaps tailored to your business goals and market dynamics.", icon: "TrendingUp", color: "green" },
    { title: "Lead Generation", description: "Systematic approaches to capture and nurture high-quality business prospects.", icon: "BarChart3", color: "cyan" }
  ],
  skills: ["SEO", "Social Media Marketing", "Facebook & Instagram Ads", "Brand Promotion", "Lead Generation", "Digital Strategy", "Content Marketing", "Email Marketing", "Google Ads", "Analytics"],
  experience: {
    years: "3+ Years",
    clients: [
      { name: "Ehsaan Mart", url: "#" },
      { name: "Zafir Toure", url: "#" },
      { name: "The School", url: "#" },
      { name: "Rakib Hossain", url: "#" }
    ]
  },
  projects: [
    { title: "E-commerce Growth", category: "SEO & Ads", image: "https://i.postimg.cc/V6GDPp3X/Gemini-Generated-Image-ugyjfpugyjfpugyj.png", link: "#" },
    { title: "Brand Positioning", category: "Digital Strategy", image: "https://i.postimg.cc/sfbbBGNT/Screenshot-60.jpg", link: "#" },
    { title: "Social Media Campaign", category: "Marketing", image: "https://i.postimg.cc/66zNZjnt/work3.jpg", link: "#" },
    { title: "Lead Gen System", category: "Performance", image: "https://i.postimg.cc/Y2LswqCj/Screenshot-53.jpg", link: "#" }
  ],
  contact: {
    email: "moynulislam0128@gmail.com",
    whatsapp: "https://WA.me/8801943755833",
    facebook: "https://www.facebook.com/MoynulDigitalAgency",
    instagram: "https://www.instagram.com/shadinmoynulislam/",
    linkedin: "https://www.linkedin.com/in/moynul-islam-a9b811339/"
  }
};

export function usePortfolio() {
  const [data, setData] = useState<PortfolioData>(initialData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const portfolioDoc = doc(db, 'settings', 'portfolio');
    
    const unsubscribe = onSnapshot(portfolioDoc, (snapshot) => {
      if (snapshot.exists()) {
        setData(snapshot.data() as PortfolioData);
      } else {
        // If document doesn't exist, use initial data
        setData(initialData);
      }
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'settings/portfolio');
    });

    return () => unsubscribe();
  }, []);

  const updateData = async (newData: PortfolioData) => {
    setLoading(true);
    const portfolioDoc = doc(db, 'settings', 'portfolio');
    try {
      await setDoc(portfolioDoc, newData);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'settings/portfolio');
    } finally {
      setLoading(false);
    }
  };

  return { data, updateData, loading };
}
