import { useLanguage } from "@/contexts/LanguageContext";
import Breadcrumb, { PageHeader } from "@/components/Breadcrumb";
import { Building, Droplets, GraduationCap, TreePine } from "lucide-react";

const items = [
  { mr: "ग्रामपंचायत कार्यालय", en: "GP Office", icon: <Building className="w-6 h-6" />, descMr: "आधुनिक प्रशासकीय कार्यालय", descEn: "Modern administrative office" },
  { mr: "शाळा", en: "Schools", icon: <GraduationCap className="w-6 h-6" />, descMr: "जिल्हा परिषद शाळा व अंगणवाडी", descEn: "Zilla Parishad School & Anganwadi" },
  { mr: "पाणीपुरवठा", en: "Water Supply", icon: <Droplets className="w-6 h-6" />, descMr: "जल जीवन मिशन अंतर्गत नळ जोडणी", descEn: "Tap connections under Jal Jeevan Mission" },
  { mr: "हरित क्षेत्र", en: "Green Area", icon: <TreePine className="w-6 h-6" />, descMr: "वृक्षारोपण व उद्यान", descEn: "Tree plantation & parks" },
];

const Infrastructure = () => {
  const { t } = useLanguage();

  return (
    <div>
      <Breadcrumb />
      <PageHeader titleMr="पायाभूत सुविधा" titleEn="Village Infrastructure" />

      <div className="container py-10">
        <div className="grid sm:grid-cols-2 gap-5">
          {items.map((item, i) => (
            <div key={i} className="bg-card border border-border rounded-xl overflow-hidden">
              <div className="bg-muted h-40 flex items-center justify-center text-muted-foreground">
                📷 {t("फोटो लवकरच", "Photo coming soon")}
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2 text-primary">{item.icon}
                  <h3 className="font-heading font-bold text-foreground">{t(item.mr, item.en)}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{t(item.descMr, item.descEn)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Infrastructure;
