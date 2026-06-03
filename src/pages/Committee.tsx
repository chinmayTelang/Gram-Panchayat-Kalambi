import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

import { useLanguage } from "@/contexts/LanguageContext";
import { committeeMembers, gpInfo } from "@/data/gpData";
import Breadcrumb, { PageHeader } from "@/components/Breadcrumb";
import { Phone, User } from "lucide-react";
const members = [
  // ====== Top 3 — Sarpanch, Up-Sarpanch, GP Officer ======
  {
    name: "श्री. विनोद कृष्णाजी भोयर",
    role: "सरपंच",
    desc: "गाव विकास आणि लोककल्याणासाठी समर्पित",
    phone: "9226899704",
    image: "/img/3.jpeg",
    top: true,
  },
  {
    name: "श्री. छत्रपती भानुदास मोहोड",
    role: "उपसरपंच",
    desc: "प्रशासकीय कार्य आणि समन्वय",
    phone: "7798581374",
    image: "/img/6.jpeg",
    top: true,
  },
  {
    name: "श्री. ओंकार श्रावणजी तागडे",
    role: "ग्रामपंचायत अधिकारी",
    desc: "प्रशासकीय कामकाज व ग्रामपंचायत व्यवस्थापन",
    phone: "9673408643",
    image: "/img/7.jpeg",
    top: true,
  },

  // ====== बाकी सर्व सदस्य ======
  {
    name: "सौ. अर्चना देवेंद्र टिकले",
    role: "सदस्य",
    desc: "वार्ड प्रतिनिधी — अनु. जाती",
    image: "/img/2.jpeg",
  },
  {
    name: "श्री. अनिल जनार्दन डेहनकर",
    role: "सदस्य",
    desc: "वार्ड प्रतिनिधी — सर्वसाधारण",
    image: "/img/4.jpeg",
  },
  {
    name: "सौ. अल्का बाबाराव चौधरी",
    role: "सदस्या",
    desc: "वार्ड प्रतिनिधी — ना.मा.प्र.",
    image: "/img/5.jpeg",
  },
  {
    name: "श्री. पंकज एकनाथ भांगे",
    role: "सदस्य",
    desc: "वार्ड प्रतिनिधी — सर्वसाधारण",
    image: "/img/9.jpeg",
  },
  {
    name: "सौ. सपना निलेश बालपांडे",
    role: "सदस्या",
    desc: "वार्ड प्रतिनिधी — सर्वसाधारण",
    image: "/img/8.jpeg",
  },
  {
    name: "सौ. उषा उत्तमराव गजबे",
    role: "सदस्या",
    desc: "वार्ड प्रतिनिधी — सर्वसाधारण",
    image: "/img/1.jpeg",
  },
];

function Committee() {
  const topMembers = members.filter(m => m.top);
  const otherMembers = members.filter(m => !m.top);

  return (
    <section className="py-16">
        <Breadcrumb />
      <PageHeader
        titleMr="पंचायत समिती (कार्यकारिणी)"
        titleEn="Panchayat Committee (Karyakarini)"
        subtitleMr={`कार्यकाळ: ${gpInfo.term.start} ते ${gpInfo.term.end}`}
        subtitleEn={`Term: ${gpInfo.term.start} to ${gpInfo.term.end}`}
      />
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="section-title">ग्रामपंचायत सदस्य</h2>
          <p className="section-subtitle">आमचे निर्वाचित प्रतिनिधी — कार्यकाळ २०२३ ते २०२८</p>
        </div>

        {/* ===== Top 3 — Sarpanch / Up-Sarpanch / GP Officer ===== */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {topMembers.map((member, i) => (
            <Card key={i} className="text-center border-2 border-primary shadow-lg">
              <CardContent className="p-6">
                <img
                  src={member.image}
                  className="w-28 h-28 rounded-full mx-auto mb-4 object-cover"
                  alt={member.name}
                />
                <h3 className="font-bold text-lg">{member.name}</h3>
                <p className="text-primary font-medium">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.desc}</p>
                {member.phone && (
                  <div className="flex justify-center items-center gap-2 mt-2 text-sm text-primary">
                    <Phone size={16} />
                    <a href={`tel:${member.phone}`} className="hover:underline">
                      {member.phone}
                    </a>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ===== बाकी सदस्य ===== */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {otherMembers.map((member, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-4">
                <img
                  src={member.image}
                  className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                  alt={member.name}
                />
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-primary text-sm">{member.role}</p>
                <p className="text-xs text-muted-foreground">{member.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Committee