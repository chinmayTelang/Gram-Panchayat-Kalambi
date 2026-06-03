import { useLanguage } from "@/contexts/LanguageContext";
import { emergencyContacts } from "@/data/gpData";
import Breadcrumb, { PageHeader } from "@/components/Breadcrumb";
import { Phone } from "lucide-react";

const Emergency = () => {
  const { t } = useLanguage();

  const colorClasses = {
    blue: "bg-brand-blue text-brand-blue-foreground",
    red: "bg-destructive text-destructive-foreground",
    green: "bg-secondary text-secondary-foreground",
  };

  return (
    <div>
      <Breadcrumb />
      <PageHeader titleMr="आपत्कालीन संपर्क" titleEn="Emergency Contacts" subtitleMr="तातडीच्या सेवा" subtitleEn="Emergency Services" />

      <div className="container py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {emergencyContacts.map((c, i) => (
            <a
              key={i}
              href={`tel:${c.number.split(",")[0].trim()}`}
              className={`${colorClasses[c.color]} rounded-xl p-6 transition-transform hover:scale-[1.02] block`}
            >
              <Phone className="w-6 h-6 mb-3 opacity-80" />
              <p className="text-3xl font-heading font-bold">{c.number}</p>
              <p className="text-sm mt-2 opacity-90">{t(c.name.mr, c.name.en)}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Emergency;
