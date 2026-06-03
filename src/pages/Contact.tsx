import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { emergencyContacts } from "@/data/gpData";
import Breadcrumb, { PageHeader } from "@/components/Breadcrumb";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t("संदेश पाठवला!", "Message sent!"));
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div>
      <Breadcrumb />
      <PageHeader titleMr="संपर्क" titleEn="Contact Us" />

      <div className="container py-10">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <h2 className="font-heading font-bold text-foreground text-lg">{t("ग्रामपंचायत कार्यालय", "GP Office")}</h2>
              <p className="text-sm text-muted-foreground flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                {t("मौ पोस्ट - कळंबी, ता. कळमेश्वर, जि. नागपूर", "Mau Post - Kalambi, Tal. Kalmeshwar, Dist. Nagpur")}
              </p>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" /> gpkalambi100@gmail.com
              </p>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" /> {t("सचिव", "Secretary")}: 9673408643
              </p>
            </div>

            {/* Map placeholder */}
            <div className="bg-muted rounded-xl h-48 flex items-center justify-center text-muted-foreground">
              <MapPin className="w-6 h-6 mr-2" /> Google Maps
            </div>
          </div>

          <div>
            <h2 className="text-lg font-heading font-bold text-foreground mb-4">{t("संपर्क फॉर्म", "Contact Form")}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text" required placeholder={t("नाव", "Name")}
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                type="email" required placeholder={t("ई-मेल", "Email")}
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <textarea
                required rows={4} placeholder={t("संदेश", "Message")}
                value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
              <button type="submit" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2">
                <Send className="w-4 h-4" /> {t("पाठवा", "Send")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
