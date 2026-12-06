import Bi from "./Bi";
import Bleed from "./Bleed";
import { waLink } from "@/lib/links";

const coachingPlans = [
  { ar: "٣ شهور", en: "3 MONTHS", price: "$2,999" },
  { ar: "٦ شهور", en: "6 MONTHS", price: "$4,499", featured: true },
  { ar: "سنة واحدة", en: "1 YEAR", price: "$5,999" },
];
const coachingFeatures = [
  ["خطة تمرين", "Workout plan"],
  ["خطة تغذية", "Nutrition plan"],
  ["متابعة يومية", "Daily follow-up"],
  ["تحفيز ودعم", "Motivation & support"],
];
const nutritionFeatures = [
  ["خطة تغذية مخصصة", "Personalized diet plan"],
  ["مصممة حسب أهدافك", "Tailored to your goals"],
  ["اختيارات وجبات سهلة وعملية", "Easy & practical meal options"],
];

export default function Packages() {
  return (
    <section id="packages" className="packages-section">
      <Bleed img="gal-deadlift" start />
      <div className="wrap">
        <h2 className="rv"><Bi ar="الباقات" en="Packages" /></h2>
        <p className="lead rv"><Bi ar="اختار مدة المتابعة المناسبة لهدفك، أو ابدأ بخطة تغذية مستقلة." en="Choose the coaching term that fits your goal, or start with a standalone nutrition plan." /></p>
        <div className="package-grid">
          {coachingPlans.map((plan) => (
            <article className={"package-card rv" + (plan.featured ? " featured" : "")} key={plan.en}>
              <div className="package-term"><Bi ar={plan.ar} en={plan.en} /></div>
              <div className="package-price">{plan.price}</div>
              <ul>{coachingFeatures.map(([ar, en]) => <li key={en}><span aria-hidden="true">✓</span><Bi ar={ar} en={en} /></li>)}</ul>
              <a className="btn r wa" href={waLink("Hi Coach Ibrahim, I’m interested in the " + plan.en.toLowerCase() + " online coaching package.")} target="_blank" rel="noopener">
                <Bi ar="اسأل عن الباقة" en="Ask about this package" />
              </a>
            </article>
          ))}
        </div>
        <article className="package-card nutrition-card rv">
          <div className="nutrition-copy">
            <span className="package-eyebrow"><Bi ar="من غير متابعة" en="WITHOUT FOLLOW-UP" /></span>
            <h3><Bi ar="خطة تغذية" en="Nutrition plan" /></h3>
            <ul>{nutritionFeatures.map(([ar, en]) => <li key={en}><span aria-hidden="true">✓</span><Bi ar={ar} en={en} /></li>)}</ul>
          </div>
          <div className="nutrition-offer">
            <div className="package-price">$450</div>
            <a className="btn r wa" href={waLink("Hi Coach Ibrahim, I’m interested in the standalone nutrition plan.")} target="_blank" rel="noopener">
              <Bi ar="اطلب خطة التغذية" en="Get the nutrition plan" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
