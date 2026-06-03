import { useLanguage } from "@/contexts/LanguageContext";
import { gpInfo } from "@/data/gpData";
import Breadcrumb, { PageHeader } from "@/components/Breadcrumb";
import { Award, MapPin, Calendar, Users } from "lucide-react";

const About = () => {
  const { t } = useLanguage();

  return (
    <div>
      <Breadcrumb />
      <PageHeader titleMr="आमच्याबद्दल" titleEn="About Us" subtitleMr="कळंबी गावाची माहिती" subtitleEn="Information about Kalambi Village" />

      <div className="container py-10 space-y-8">
        {/* History */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-xl font-heading font-bold text-foreground mb-3 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            {t("गावाचा इतिहास", "Village History")}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {t(
              "कळंबी गाव सन १९६१ मध्ये स्थापित झाले. हे गाव नागपूर जिल्ह्यातील कळमेश्वर तालुक्यात वसलेले आहे. गावाचे एकूण क्षेत्रफळ ४९६.३६ हेक्टर आहे. गावात शेती हा प्रमुख व्यवसाय असून, ग्रामपंचायतीला ISO 9001-2015 प्रमाणपत्र प्राप्त आहे.",
              "Kalambi village was established in 1961. It is located in Kalmeshwar taluka of Nagpur district. The total area of the village is 496.36 hectares. Agriculture is the primary occupation, and the Gram Panchayat is ISO 9001-2015 certified."
            )}
          </p>
        </div>

        {/* ISO Badge */}
        <div className="bg-gradient-to-r from-brand-golden/10 to-brand-golden/5 border border-brand-golden/30 rounded-xl p-6 flex items-center gap-4">
          <Award className="w-12 h-12 text-brand-golden shrink-0" />
          <div>
            <h3 className="font-heading font-bold text-foreground text-lg">ISO 9001-2015</h3>
            <p className="text-muted-foreground text-sm">
              {t(
                "ग्रामपंचायत कळंबी ISO 9001-2015 गुणवत्ता व्यवस्थापन प्रमाणपत्र प्राप्त ग्रामपंचायत आहे.",
                "Gram Panchayat Kalambi is an ISO 9001-2015 Quality Management certified Gram Panchayat."
              )}
            </p>
          </div>
        </div>

        {/* Demographics */}
        <div>
          <h2 className="text-xl font-heading font-bold text-foreground mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            {t("लोकसंख्या माहिती", "Demographics")}
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: t("एकूण लोकसंख्या", "Total Population"), value: gpInfo.population.total },
              { label: t("पुरुष", "Male"), value: gpInfo.population.male },
              { label: t("महिला", "Female"), value: gpInfo.population.female },
            ].map((d, i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-5 text-center">
                <p className="text-3xl font-heading font-bold text-primary">{d.value.toLocaleString("en-IN")}</p>
                <p className="text-sm text-muted-foreground mt-1">{d.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Geography */}
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-xl font-heading font-bold text-foreground mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            {t("भौगोलिक माहिती", "Geographic Information")}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div><span className="text-muted-foreground">{t("क्षेत्रफळ", "Area")}:</span> <strong>496.36 {t("हेक्टर", "Hectares")}</strong></div>
            <div><span className="text-muted-foreground">{t("तालुका", "Taluka")}:</span> <strong>{t("कळमेश्वर", "Kalmeshwar")}</strong></div>
            <div><span className="text-muted-foreground">{t("जिल्हा", "District")}:</span> <strong>{t("नागपूर", "Nagpur")}</strong></div>
            <div><span className="text-muted-foreground">{t("पोस्ट", "Post")}:</span> <strong>{t("मौ पोस्ट - कळंबी", "Mau Post - Kalambi")}</strong></div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-muted rounded-xl h-64 flex items-center justify-center text-muted-foreground">
          <MapPin className="w-8 h-8 mr-2" /> {t("नकाशा लवकरच उपलब्ध होईल", "Map coming soon")}
        </div>
      </div>
    </div>
  );
};

export default About;
