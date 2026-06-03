import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-brand-blue text-brand-blue-foreground">
      <div className="container py-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-heading font-bold text-lg mb-3">
              {t("ग्रामपंचायत कळंबी", "Gram Panchayat Kalambi")}
            </h3>
            <p className="text-sm opacity-80 mb-2">
              {t("ता. कळमेश्वर, जि. नागपूर", "Tal. Kalmeshwar, Dist. Nagpur")}
            </p>
            <p className="text-sm opacity-80">ISO 9001-2015 {t("प्रमाणित", "Certified")}</p>
            <p className="text-sm opacity-80 mt-1">{t("स्थापना", "Est.")} 1961</p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-3">{t("संपर्क", "Contact")}</h4>
            <div className="space-y-2 text-sm opacity-80">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 shrink-0" />
                {t("मौ पोस्ट - कळंबी", "Mau Post - Kalambi")}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0" />
                gpkalambi100@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                {t("सचिव", "Secretary")}: 9673408643
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-3">
              {t("महत्त्वाचे दुवे", "Quick Links")}
            </h4>
            <div className="grid grid-cols-2 gap-1 text-sm">
              <Link to="/committee" className="opacity-80 hover:opacity-100 transition-opacity">
                {t("पंचायत समिती", "Committee")}
              </Link>
              <Link to="/emergency" className="opacity-80 hover:opacity-100 transition-opacity">
                {t("आपत्कालीन", "Emergency")}
              </Link>
              <Link to="/schemes" className="opacity-80 hover:opacity-100 transition-opacity">
                {t("योजना", "Schemes")}
              </Link>
              <Link to="/grievance" className="opacity-80 hover:opacity-100 transition-opacity">
                {t("तक्रार", "Grievance")}
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-4 text-center text-xs opacity-60">
          © {new Date().getFullYear()} {t("ग्रामपंचायत कळंबी. सर्व हक्क राखीव.", "Gram Panchayat Kalambi. All rights reserved.")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
