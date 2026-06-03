import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Breadcrumb, { PageHeader } from "@/components/Breadcrumb";
import { Send, Phone } from "lucide-react";
import { toast } from "sonner";

const Grievance = () => {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", phone: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t("तुमची तक्रार नोंदवली गेली आहे!", "Your grievance has been registered!"));
    setForm({ name: "", phone: "", subject: "", message: "" });
  };

  return (
    <div>
      <Breadcrumb />
      <PageHeader titleMr="तक्रार / अभिप्राय" titleEn="Grievance / Feedback" />

      <div className="container py-10">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-lg font-heading font-bold text-foreground mb-4">
              {t("तक्रार नोंदवा", "File a Grievance")}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { key: "name" as const, mr: "नाव", en: "Name", type: "text" },
                { key: "phone" as const, mr: "मोबाइल", en: "Phone", type: "tel" },
                { key: "subject" as const, mr: "विषय", en: "Subject", type: "text" },
              ].map((f) => (
                <div key={f.key}>
                  <label className="text-sm font-medium text-foreground block mb-1">{t(f.mr, f.en)}</label>
                  <input
                    type={f.type}
                    required
                    value={form[f.key]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              ))}
              <div>
                <label className="text-sm font-medium text-foreground block mb-1">{t("संदेश", "Message")}</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
              </div>
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
              >
                <Send className="w-4 h-4" /> {t("पाठवा", "Submit")}
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-heading font-bold text-foreground mb-3">
                {t("टोल-फ्री हेल्पलाइन", "Toll-Free Helpline")}
              </h3>
              <a href="tel:1800" className="flex items-center gap-3 text-primary text-2xl font-heading font-bold">
                <Phone className="w-6 h-6" /> 1800
              </a>
            </div>

            <div className="bg-muted rounded-xl p-6">
              <h3 className="font-heading font-bold text-foreground mb-3">
                {t("तक्रार स्थिती तपासा", "Track Complaint Status")}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t("ही सुविधा लवकरच उपलब्ध होईल.", "This feature will be available soon.")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Grievance;
