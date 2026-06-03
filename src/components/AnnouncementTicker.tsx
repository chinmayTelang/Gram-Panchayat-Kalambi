import { useLanguage } from "@/contexts/LanguageContext";
import { announcements } from "@/data/gpData";

const AnnouncementTicker = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-brand-blue/5 border-y border-border py-2 overflow-hidden">
      <div className="flex items-center">
        <span className="bg-primary text-primary-foreground px-3 py-1 text-xs font-bold shrink-0 rounded-r">
          {t("सूचना", "NEWS")}
        </span>
        <div className="overflow-hidden ml-3">
          <div className="animate-ticker whitespace-nowrap flex gap-12">
            {announcements.map((a, i) => (
              <span key={i} className="text-sm font-medium text-foreground">
                📢 {t(a.mr, a.en)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementTicker;
