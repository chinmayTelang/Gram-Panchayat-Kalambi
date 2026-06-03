import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { gpInfo, emergencyContacts } from "@/data/gpData";
import AnimatedCounter from "@/components/AnimatedCounter";
import AnnouncementTicker from "@/components/AnnouncementTicker";
import { Phone, Users, MapPin, Calendar, Award, ArrowRight } from "lucide-react";
import LeadershipSection from "@/components/LeadershipSection";
import { MembersSection } from "@/components/MembersSection";
const Home = () => {
  const { t } = useLanguage();

  const quickLinks = [
    { path: "/committee", mr: "ग्रामपंचायत समिती", en: "Committee", icon: "🏛️" },
    { path: "/schemes", mr: "योजना व सेवा", en: "Schemes", icon: "📋" },
    { path: "/grievance", mr: "तक्रार नोंदवा", en: "File Grievance", icon: "📝" },
    { path: "/gallery", mr: "गॅलरी", en: "Gallery", icon: "📸" },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-blue via-brand-blue to-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border-[40px] border-brand-golden/30" />
        </div>
        <div className="container relative py-16 sm:py-24 text-brand-blue-foreground">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-brand-golden/20 text-brand-golden px-3 py-1 rounded-full text-sm font-semibold mb-4">
              <Award className="w-4 h-4" />
              ISO 9001-2015 {t("प्रमाणित", "Certified")}
            </div>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold leading-tight mb-4">
              {t("ग्रामपंचायत कळंबी", "Gram Panchayat Kalambi")}
            </h2>
            <p className="text-lg opacity-90 mb-2">
              {t(
                "पंचायत समिती कळमेश्वर, जिल्हा परिषद नागपूर",
                "Panchayat Samiti Kalmeshwar, Zilla Parishad Nagpur"
              )}
            </p>
            <p className="opacity-70 mb-8">
              {t(
                "आमच्या गावाच्या विकासासाठी एकत्र काम करूया",
                "Working together for the development of our village"
              )}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/committee"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-lg font-semibold text-sm transition-colors inline-flex items-center gap-2"
              >
                {t("पंचायत समिती पहा", "View Committee")} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/emergency"
                className="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground px-5 py-2.5 rounded-lg font-semibold text-sm transition-colors"
              >
                {t("आपत्कालीन संपर्क", "Emergency Contacts")}
              </Link>
            </div>
          </div>
        </div>
        {/* Tricolor bottom strip */}
        <div className="flex h-1.5">
          <div className="flex-1 bg-brand-saffron" />
          <div className="flex-1 bg-primary-foreground" />
          <div className="flex-1 bg-brand-green" />
        </div>
      </section>

<LeadershipSection/>

     
      

      {/* Stats */}
      <section className="py-12 bg-card">
  <div className="container">
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">

      {[
        {
          mr: "एकूण लोकसंख्या",
          en: "Total Population",
          value: gpInfo.population.total,
          icon: <Users className="w-5 h-5" />,
        },
        {
          mr: "पुरुष संख्या",
          en: "Male",
          value: gpInfo.population.male,
          icon: <Users className="w-5 h-5" />,
        },
        {
          mr: "स्त्री संख्या",
          en: "Female",
          value: gpInfo.population.female,
          icon: <Users className="w-5 h-5" />,
        },
        {
          mr: "गावाचे क्षेत्रफळ (हे.)",
          en: "Area (Ha)",
          value: gpInfo.area,
          suffix: ".36",
          icon: <MapPin className="w-5 h-5" />,
          
        },
        {
          mr: "ग्रामपंचायत स्थापना",
          en: "Established",
          value: gpInfo.established,
          icon: <Calendar className="w-5 h-5" />,
        },
      ].map((stat, i) => (
        <div
          key={i}
          className="bg-background border border-border rounded-lg p-5 text-center"
        >
          <div className="text-primary mb-2 flex justify-center">
            {stat.icon}
          </div>

          <AnimatedCounter end={stat.value} suffix={stat.suffix || ""} />

          <p className="text-sm text-muted-foreground mt-1">
            {t(stat.mr, stat.en)}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Sarpanch Welcome */}
      <section className="py-12">
        <div className="container">
          <div className="bg-card border border-border rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center">
            <img src="/img/3.jpeg" alt="" className="w-24 h-24 rounded-full bg-muted flex items-center justify-center text-3xl shrink-0"/>
             
            <div>
              <p className="text-sm text-primary font-semibold mb-1">{t("सरपंच संदेश", "Sarpanch's Message")}</p>
              <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                {t("श्री विनोद कृष्णाजी भोयर", "Shri Vinod Krishnaji Bhoyer")}
              </h3>
              
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Quick Access */}
      <section className="py-8 bg-muted/50">
        <div className="container">
          <h3 className="text-lg font-heading font-bold text-foreground mb-4">
            {t("आपत्कालीन संपर्क", "Emergency Contacts")}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {emergencyContacts.slice(0, 4).map((c, i) => (
              <a
                key={i}
                href={`tel:${c.number.split(",")[0].trim()}`}
                className={`rounded-lg p-4 text-center transition-transform hover:scale-105 ${
                  c.color === "blue"
                    ? "bg-brand-blue text-brand-blue-foreground"
                    : c.color === "red"
                    ? "bg-destructive text-destructive-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                <Phone className="w-5 h-5 mx-auto mb-1" />
                <p className="text-2xl font-heading font-bold">{c.number}</p>
                <p className="text-xs mt-1 opacity-90">{t(c.name.mr, c.name.en)}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12">
        <div className="container">
          <h3 className="text-lg font-heading font-bold text-foreground mb-4">
            {t("जलद दुवे", "Quick Links")}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="bg-card border border-border rounded-lg p-5 text-center hover:border-primary hover:shadow-md transition-all group"
              >
                <span className="text-3xl block mb-2">{link.icon}</span>
                <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {t(link.mr, link.en)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="pb-3">
        <MembersSection />
      </div>
    </div>
  );
};

export default Home;
