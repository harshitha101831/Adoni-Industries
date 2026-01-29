
import { Factory, Droplets, Leaf, ShieldCheck, MapPin, Phone, Mail, Globe } from 'lucide-react';
import React from 'react';

export const BUSINESS_DATA = {
  name: "Adoni Industriees",
  proprietor: "Sujith Kumar",
  location: "12-7-136/7, Manchalapur Road, Raichur, Karnataka, 584102",
  gstNumber: "29AKBPB1023B1Z5",
  established: "2019",
  turnover: "5 - 25 Cr",
  natureOfBusiness: "Manufacturer, Supplier, and Trader",
  email: "info@adoniindustries.com",
  phone: "+91-9876543210", // Placeholder if real not provided
};

export const PRODUCTS = [
  {
    id: '1',
    name: 'Oil Mill Machinery',
    category: 'Machinery',
    description: 'High-performance oil extraction units designed for industrial efficiency and durability.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Edible Oil Refinery Equipment',
    category: 'Machinery',
    description: 'Advanced processing systems for purifying edible oils to international quality standards.',
    image: 'https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Palm Oil Refinery',
    category: 'Machinery',
    description: 'Specialized refinery solutions optimized for palm oil production and fractionation.',
    image: 'https://images.unsplash.com/photo-1542336391-ae2936d8efe4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Groundnut Seeds',
    category: 'Seeds',
    description: 'Premium quality groundnut seeds sourced and processed for high oil yield.',
    image: 'https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '5',
    name: 'Cotton Seeds',
    category: 'Seeds',
    description: 'High-grade cotton seeds for industrial oil extraction and agricultural use.',
    image: 'https://images.unsplash.com/photo-1594142142270-49635031662a?auto=format&fit=crop&q=80&w=800'
  }
];

export const FEATURES = [
  {
    title: "Expert Engineering",
    desc: "Machinery built with precision and modern technology.",
    icon: <Factory className="w-6 h-6 text-amber-500" />
  },
  {
    title: "Pure Extraction",
    desc: "Maximizing oil yield while maintaining nutritional value.",
    icon: <Droplets className="w-6 h-6 text-amber-500" />
  },
  {
    title: "Certified Quality",
    desc: "Rigorous quality control for all seeds and equipment.",
    icon: <ShieldCheck className="w-6 h-6 text-amber-500" />
  },
  {
    title: "Global Supply",
    desc: "Efficient import/export services across boundaries.",
    icon: <Globe className="w-6 h-6 text-amber-500" />
  }
];
