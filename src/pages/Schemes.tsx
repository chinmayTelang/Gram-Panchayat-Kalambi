import { useLanguage } from "@/contexts/LanguageContext";
import Breadcrumb, { PageHeader } from "@/components/Breadcrumb";
import { ExternalLink } from "lucide-react";

const schemes = [
  {
    mr: "प्रधानमंत्री आवास योजना (PMAY)",
    en: "Pradhan Mantri Awas Yojana (PMAY)",
    descMr: "गरीब कुटुंबांना पक्के घर बांधण्यासाठी आर्थिक सहाय्य.",
    descEn: "Financial assistance for building pucca houses for poor families.",
    icon: "🏠",
  },
  {
    mr: "स्वच्छ भारत मिशन",
    en: "Swachh Bharat Mission",
    descMr: "शौचालय बांधकामासाठी अनुदान आणि स्वच्छता अभियान.",
    descEn: "Subsidy for toilet construction and cleanliness drive.",
    icon: "🧹",
  },
  {
    mr: "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी (MGNREGA)",
    en: "MGNREGA",
    descMr: "ग्रामीण भागात रोजगार निर्मिती आणि जॉब कार्ड माहिती.",
    descEn: "Employment generation in rural areas and Job Card information.",
    icon: "👷",
  },
  {
    mr: "जल जीवन मिशन",
    en: "Jal Jeevan Mission",
    descMr: "प्रत्येक घरापर्यंत नळ जोडणी - 'हर घर जल'.",
    descEn: "Tap water connection to every household - 'Har Ghar Jal'.",
    icon: "💧",
  },
  {
    mr: "आयुष्मान भारत योजना",
    en: "Ayushman Bharat Yojana",
    descMr: "₹5 लाख पर्यंत मोफत आरोग्य विमा.",
    descEn: "Free health insurance up to ₹5 lakhs.",
    icon: "🏥",
  },
  {
    mr: "किसान सन्मान निधी",
    en: "PM Kisan Samman Nidhi",
    descMr: "शेतकऱ्यांना वार्षिक ₹6000 थेट बँक खात्यात.",
    descEn: "₹6000 annually directly to farmers' bank accounts.",
    icon: "🌾",
  },
];

const Schemes = () => {
  const { t } = useLanguage();

  return (
    <div>
      <Breadcrumb />
      <PageHeader titleMr="योजना व सेवा" titleEn="Schemes & Services" subtitleMr="केंद्र व राज्य शासनाच्या योजना" subtitleEn="Central & State Government Schemes" />

      <div className="container py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {schemes.map((s, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-5 hover:border-primary transition-colors">
              <span className="text-3xl block mb-3">{s.icon}</span>
              <h3 className="font-heading font-bold text-foreground mb-2">{t(s.mr, s.en)}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{t(s.descMr, s.descEn)}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-muted rounded-xl p-6">
          <h3 className="font-heading font-bold text-foreground mb-3">
            {t("ऑनलाइन अर्ज व फॉर्म", "Online Forms & Applications")}
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            {t(
              "विविध शासकीय योजनांसाठी ऑनलाइन अर्ज करण्यासाठी खालील लिंक वापरा.",
              "Use the following links to apply online for various government schemes."
            )}
          </p>
          <div className="flex flex-wrap gap-3">
            {["aaple sarkar", "mahaonline", "mahabhulekh"].map((site) => (
              <span key={site} className="bg-card border border-border rounded px-3 py-2 text-sm text-muted-foreground inline-flex items-center gap-1">
                <ExternalLink className="w-3 h-3" /> {site}.gov.in
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schemes;
