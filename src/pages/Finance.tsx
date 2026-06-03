import { useLanguage } from "@/contexts/LanguageContext";
import Breadcrumb, { PageHeader } from "@/components/Breadcrumb";
import { IndianRupee, FileText, BarChart3 } from "lucide-react";

const Finance = () => {
  const { t } = useLanguage();

  return (
    <div>
      <Breadcrumb />
      <PageHeader titleMr="अर्थसंकल्प व वित्त" titleEn="Finance & Budget" subtitleMr="पारदर्शक आर्थिक कारभार" subtitleEn="Transparent Financial Governance" />

      <div className="container py-10 space-y-6">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { mr: "वार्षिक उत्पन्न", en: "Annual Income", value: "—", icon: <IndianRupee className="w-5 h-5" /> },
            { mr: "वार्षिक खर्च", en: "Annual Expenditure", value: "—", icon: <BarChart3 className="w-5 h-5" /> },
            { mr: "लेखापरीक्षण", en: "Audit Status", value: t("लवकरच", "Coming Soon"), icon: <FileText className="w-5 h-5" /> },
          ].map((item, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-5 text-center">
              <div className="flex justify-center text-primary mb-2">{item.icon}</div>
              <p className="text-2xl font-heading font-bold text-foreground">{item.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{t(item.mr, item.en)}</p>
            </div>
          ))}
        </div>

        <div className="bg-muted rounded-xl p-8 text-center">
          <h3 className="font-heading font-bold text-foreground mb-2">
            {t("जनता माझा गाव (My Village Dashboard)", "Janata Maza Gav (My Village Dashboard)")}
          </h3>
          <p className="text-sm text-muted-foreground">
            {t("तपशीलवार आर्थिक माहिती लवकरच उपलब्ध होईल.", "Detailed financial information will be available soon.")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Finance;
