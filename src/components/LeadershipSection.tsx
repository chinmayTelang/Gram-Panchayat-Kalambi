import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const leaders = [
  {
    name: "देवेंद्र फडणवीस",
    title: "माननीय मुख्यमंत्री",
    party: "भाजप",
    image: "https://images.mid-day.com/images/images/2025/apr/devandra-0904_d.jpg",
  },
  {
    name: "एकनाथ शिंदे",
    title: "माननीय उपमुख्यमंत्री",
    party: "शिवसेना",
    image: "https://images.mid-day.com/images/images/2025/feb/Eknath-Shinde-new-file_d.jpg",
  },
  {
    name: "सुनेत्रा पवार",
    title: "माननीय उपमुख्यमंत्री",
    party: "राष्ट्रवादी",
    image: "https://images.news18.com/ibnkhabar/uploads/2026/01/Sunetra-Pawar-Education-Qualification-2026-01-edc6c3acac9cde92ff5514ed224db1d8.jpg?impolicy=website&width=640&height=480",
  },
  {
    name: "विनायक महामुनी",
    title: "मुख्य कार्यकारी अधिकारी",
    party: "जिल्हा परिषद नागपूर",
    image: "https://static.toiimg.com/thumb/msid-112908113,width-1280,height-720,resizemode-72/112908113.jpg",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function LeadershipSection() {
  return (
    <section className="py-12 md:py-16 bg-muted/50">
      <div className="container mx-auto px-4">

        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
            महाराष्ट्र सरकार नेतृत्व
          </h2>
          <p className="text-base md:text-lg text-muted-foreground mt-2">
            आमचे मार्गदर्शक नेते
          </p>
        </motion.div>

        {/* ── Cards Grid ──
            Mobile  : 2 columns
            Tablet  : 2 columns (centered if 4 items → 2×2)
            Desktop : 4 columns
        ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {leaders.map((leader) => (
            <motion.div key={leader.name} variants={itemVariants}>
              <Card className="overflow-hidden text-center group cursor-pointer shadow-md hover:shadow-xl transition-shadow h-full">
                <CardContent className="p-3 sm:p-4 md:p-6 flex flex-col items-center">

                  {/* Avatar */}
                  <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 mx-auto mb-3 md:mb-4 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary/40 transition-all shrink-0">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Name */}
                  <h3 className="font-bold text-sm sm:text-base md:text-lg text-foreground mb-1 leading-snug">
                    {leader.name}
                  </h3>

                  {/* Title */}
                  <p className="text-xs sm:text-sm md:text-base text-primary font-medium mb-1 leading-snug">
                    {leader.title}
                  </p>

                  {/* Party / Org */}
                  <p className="text-xs md:text-sm text-muted-foreground">
                    {leader.party}
                  </p>

                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default LeadershipSection;