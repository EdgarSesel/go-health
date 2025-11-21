import { Linkedin } from 'lucide-react';
import Link from 'next/link';
import { SectionCard } from './SectionCard';

export const Footer = () => {
  return (
    <SectionCard className="bg-white mt-4 mb-4">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
            <div>
                <img src="https://gohealth.solutions/app/uploads/2025/09/GOHealth.svg" alt="Logo" className="h-8 mb-8" />
                <div className="flex flex-col gap-2 text-gray-600">
                    <p className="font-medium">Lithuania</p>
                    <a href="https://www.linkedin.com/company/go-health-solutions/" target="_blank" className="flex items-center gap-2 hover:text-orange-600 transition-colors mt-4">
                        <Linkedin size={20}/> Follow us on LinkedIn
                    </a>
                </div>
            </div>
            <div className="flex flex-col md:flex-row gap-8 text-sm text-gray-500 font-medium">
                <Link href="#" className="hover:text-black">Privacy Policy</Link>
                <Link href="#" className="hover:text-black">Cookie Policy</Link>
                <span>© 2025 GO.Health All rights reserved</span>
            </div>
        </div>
    </SectionCard>
  );
};