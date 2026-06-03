import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { staffMembers } from "@/data/gpData";
import Breadcrumb, { PageHeader } from "@/components/Breadcrumb";
import { Phone, Search } from "lucide-react";

const Staff = () => {
  const { t, lang } = useLanguage();
  const [search, setSearch] = useState("");

  const filtered = staffMembers.filter((s) => {
    const q = search.toLowerCase();
    return (
      s.name.en.toLowerCase().includes(q) ||
      s.name.mr.includes(q) ||
      s.role.en.toLowerCase().includes(q) ||
      s.role.mr.includes(q) ||
      s.phone.includes(q)
    );
  });

  return (
    <div>
      <Breadcrumb />
      <PageHeader titleMr="कर्मचारी यादी" titleEn="Staff Directory" subtitleMr="कार्यकर्णी मंडळ" subtitleEn="Karyakarni Mandal" />

      <div className="container py-10">
        {/* Search */}
        <div className="relative mb-6 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={t("शोधा...", "Search...")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Table */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left px-4 py-3 font-semibold text-foreground">#</th>
                  <th className="text-left px-4 py-3 font-semibold text-foreground">{t("नाव", "Name")}</th>
                  <th className="text-left px-4 py-3 font-semibold text-foreground">{t("पद", "Role")}</th>
                  <th className="text-left px-4 py-3 font-semibold text-foreground">{t("संपर्क", "Contact")}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s, i) => (
                  <tr key={i} className="border-t border-border hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 text-muted-foreground">{i + 1}</td>
                    <td className="px-4 py-3 font-medium text-foreground">{t(s.name.mr, s.name.en)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{t(s.role.mr, s.role.en)}</td>
                    <td className="px-4 py-3">
                      <a href={`tel:${s.phone}`} className="text-primary hover:underline inline-flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {s.phone}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <p className="text-center py-8 text-muted-foreground">
              {t("कोणतेही परिणाम सापडले नाहीत", "No results found")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Staff;
