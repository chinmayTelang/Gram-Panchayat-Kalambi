import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChevronRight, Home } from "lucide-react";

const Breadcrumb = () => {
  const { t } = useLanguage();
  const location = useLocation();

  if (location.pathname === "/") return null;

  const pathMap: Record<string, { mr: string; en: string }> = {
    about: { mr: "आमच्याबद्दल", en: "About" },
    committee: { mr: "पंचायत समिती", en: "Committee" },
    staff: { mr: "कर्मचारी", en: "Staff" },
    emergency: { mr: "आपत्कालीन", en: "Emergency" },
    schemes: { mr: "योजना", en: "Schemes" },
    announcements: { mr: "सूचना", en: "Announcements" },
    infrastructure: { mr: "पायाभूत सुविधा", en: "Infrastructure" },
    finance: { mr: "अर्थसंकल्प", en: "Finance" },
    grievance: { mr: "तक्रार", en: "Grievance" },
    gallery: { mr: "गॅलरी", en: "Gallery" },
    contact: { mr: "संपर्क", en: "Contact" },
  };

  const segment = location.pathname.split("/")[1];
  const page = pathMap[segment];

  return (
    <div className="bg-muted/50 border-b border-border">
      <div className="container py-2 flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground transition-colors">
          <Home className="w-4 h-4" />
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-foreground font-medium">
          {page ? t(page.mr, page.en) : segment}
        </span>
      </div>
    </div>
  );
};

export default Breadcrumb;

export const PageHeader = ({
  titleMr,
  titleEn,
  subtitleMr,
  subtitleEn,
  children,
}: {
  titleMr: string;
  titleEn: string;
  subtitleMr?: string;
  subtitleEn?: string;
  children?: ReactNode;
}) => {
  const { t } = useLanguage();
  return (
    <div className="bg-brand-blue text-brand-blue-foreground py-8">
      <div className="container">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold">{t(titleMr, titleEn)}</h1>
        {subtitleMr && (
          <p className="mt-2 opacity-80">{t(subtitleMr, subtitleEn || "")}</p>
        )}
        {children}
      </div>
    </div>
  );
};
