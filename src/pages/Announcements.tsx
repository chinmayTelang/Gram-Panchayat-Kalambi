import { useLanguage } from "@/contexts/LanguageContext";
import { announcements } from "@/data/gpData";
import Breadcrumb, { PageHeader } from "@/components/Breadcrumb";
import { Bell, Calendar, FileText } from "lucide-react";

const Announcements = () => {
  const { t } = useLanguage();

  return (
    <div>
      <Breadcrumb />
      <PageHeader titleMr="सूचना व जाहिराती" titleEn="Announcements & Notices" />

      <div className="container py-10 space-y-8">
        {/* Gram Sabha Notices */}
        <div>
          <h2 className="text-lg font-heading font-bold text-foreground mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            {t("ग्रामसभा सूचना", "Gram Sabha Notices")}
          </h2>
          <div className="space-y-3">
            {announcements.map((a, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-4 flex items-start gap-3">
                <Calendar className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">{t(a.mr, a.en)}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t("प्रकाशित", "Published")}: {new Date().toLocaleDateString(t("mr-IN", "en-IN"))}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tenders */}
        <div>
          <h2 className="text-lg font-heading font-bold text-foreground mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            {t("निविदा / बोली", "Tenders / Bids")}
          </h2>
          <div className="bg-muted rounded-xl p-8 text-center text-muted-foreground">
            {t("सध्या कोणतीही निविदा उपलब्ध नाही", "No tenders currently available")}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Announcements;
