import Link from "next/link";
import { LegalFooter } from "@/components/LegalFooter";

type Section = { heading: string; body: string[] };

const PRIVACY_EN: Section[] = [
  { heading: "What this site collects", body: ["This portfolio site does not sell anything and has no user accounts. It uses Google Analytics to understand visits in aggregate (pages viewed, approximate location, device type). If you email or message us, we receive the contact details and message you choose to send."] },
  { heading: "Cookies and analytics", body: ["Google Analytics may set cookies to measure traffic. You can block or delete cookies in your browser settings; the site still works. We do not use analytics data to identify you personally and we do not sell personal data."] },
  { heading: "How contact details are used", body: ["Details you send are used only to reply to you and, if we work together, to deliver the project. They are not sold or shared for marketing. Project files and credentials you share are treated as confidential."] },
  { heading: "Third-party services", body: ["The site is hosted on Vercel and uses Google Analytics and Google Fonts. Those providers process technical data (such as IP address and browser information) under their own privacy policies. External links lead to sites we do not control."] },
  { heading: "Your rights", body: ["You may ask what personal data we hold about you, ask for correction, or ask for deletion, by emailing rayanaljamal550@gmail.com. We will respond within a reasonable time."] },
  { heading: "Children", body: ["This site is aimed at businesses and is not directed at children."] },
  { heading: "Changes", body: ["This policy may be updated; the version on this page is the current one. Last updated: 30 December 2026."] },
];
const PRIVACY_AR: Section[] = [
  { heading: "شو بجمع هالموقع", body: ["هاد موقع معرض أعمال، ما فيه بيع ولا حسابات مستخدمين. بنستخدم Google Analytics لفهم الزيارات بشكل إجمالي (الصفحات، موقع تقريبي، نوع الجهاز). وإذا بعتت إيميل أو رسالة، بنستلم بيانات التواصل والرسالة اللي اخترت تبعتها."] },
  { heading: "الكوكيز والتحليلات", body: ["Google Analytics ممكن يحط كوكيز لقياس الزيارات. بتقدر تحجبها أو تحذفها من إعدادات المتصفح والموقع بيضل شغال. ما بنستخدم بيانات التحليلات لتعريفك شخصياً وما بنبيع أي بيانات شخصية."] },
  { heading: "كيف بنستخدم بيانات التواصل", body: ["البيانات اللي بتبعتها تُستخدم بس للرد عليك، وإذا اشتغلنا مع بعض لتنفيذ المشروع. ما بتنباع ولا بتتشارك للتسويق. ملفات المشروع وبيانات الدخول اللي بتشاركها سرية."] },
  { heading: "خدمات خارجية", body: ["الموقع مستضاف على Vercel وبيستخدم Google Analytics وخطوط Google، وهالمزودين بيعالجوا بيانات تقنية (مثل عنوان IP ومعلومات المتصفح) حسب سياساتهم. الروابط الخارجية لمواقع ما بنتحكم فيها."] },
  { heading: "حقوقك", body: ["بتقدر تطلب معرفة البيانات الشخصية اللي عنا عنك أو تصحيحها أو حذفها عبر rayanaljamal550@gmail.com وبنرد خلال وقت معقول."] },
  { heading: "الأطفال", body: ["الموقع موجه للأعمال ومش موجه للأطفال."] },
  { heading: "التعديلات", body: ["ممكن تتحدث هالسياسة، والنسخة الموجودة بهالصفحة هي الحالية. آخر تحديث: 30 كانون الأول 2026."] },
];
const TERMS_EN: Section[] = [
  { heading: "About this site", body: ["This site showcases the work and services of Rayyan Aljamal. By using it you agree to these terms. If you do not agree, please do not use the site."] },
  { heading: "No binding offer, no guarantee", body: ["Prices, timelines, project counts, and descriptions shown here are illustrative and may change. Nothing on this site is a binding offer, quote, or contract, and no result, ranking, traffic, or sales outcome is guaranteed. Any project is governed only by the written agreement for that project."] },
  { heading: "Portfolio examples", body: ["Projects shown may be client work, concepts, demos, or personal projects, as labelled where relevant. Screenshots and descriptions are for illustration. Client names, logos, and trademarks belong to their owners and their display does not imply endorsement."] },
  { heading: "Intellectual property", body: ["The design, text, and code of this site belong to Rayyan Aljamal unless stated otherwise. You may not copy or reuse them commercially without written permission. Third-party assets remain the property of their owners under their own licences."] },
  { heading: "Acceptable use", body: ["Do not misuse the site: no attempts to break security, scrape at abusive rates, impersonate others, or use the contact details for spam."] },
  { heading: "External links", body: ["Links to other sites are provided for convenience. We are not responsible for their content, availability, or practices."] },
  { heading: "Liability", body: ["The site is provided \u201cas is\u201d without warranties of any kind. To the maximum extent permitted by law, Rayyan Aljamal is not liable for losses arising from use of, or inability to use, this site or reliance on its content. Nothing here limits liability that cannot be limited by law."] },
  { heading: "Takedown and contact", body: ["If you believe content here infringes your rights or should be removed, email rayanaljamal550@gmail.com with details and we will review promptly."] },
  { heading: "Governing law and changes", body: ["These terms are governed by the laws of Jordan. They may be updated; the version on this page is current. Last updated: 30 December 2026."] },
];
const TERMS_AR: Section[] = [
  { heading: "عن هالموقع", body: ["هالموقع بعرض أعمال وخدمات ريان الجمل. باستخدامك إله إنت موافق على هالشروط، وإذا مش موافق لا تستخدمه."] },
  { heading: "مش عرض ملزم ولا ضمان", body: ["الأسعار والمدد وأعداد المشاريع والوصوف المعروضة توضيحية وممكن تتغير. ما في شي بهالموقع يُعد عرضاً ملزماً أو عقداً، وما في ضمان لأي نتيجة أو ترتيب بحث أو زيارات أو مبيعات. أي مشروع بيحكمه بس الاتفاق المكتوب الخاص فيه."] },
  { heading: "أمثلة الأعمال", body: ["المشاريع المعروضة ممكن تكون شغل عملاء أو نماذج أو تجارب أو مشاريع شخصية. الصور والوصوف للتوضيح. أسماء العملاء وشعاراتهم وعلاماتهم ملك لأصحابها وعرضها ما بيعني تأييد."] },
  { heading: "الملكية الفكرية", body: ["تصميم هالموقع ونصوصه وكوده ملك لريان الجمل ما لم يُذكر غير هيك، وما بصير نسخها أو استخدامها تجارياً بدون إذن مكتوب. أصول الطرف الثالث بتضل ملك أصحابها حسب تراخيصهم."] },
  { heading: "الاستخدام المقبول", body: ["لا تسيء استخدام الموقع: ممنوع محاولات اختراق الأمان أو السحب المفرط أو انتحال شخصية غيرك أو استخدام بيانات التواصل للسبام."] },
  { heading: "روابط خارجية", body: ["الروابط لمواقع ثانية للراحة بس، ومش مسؤولين عن محتواها أو توفرها أو ممارساتها."] },
  { heading: "المسؤولية", body: ["الموقع مقدم كما هو بدون أي ضمانات. ولأقصى حد بيسمح فيه القانون، ريان الجمل مش مسؤول عن خسائر ناتجة عن استخدام الموقع أو عدم القدرة على استخدامه أو الاعتماد على محتواه. وما في شي هون بيحد من مسؤولية ما بقدر القانون يحدها."] },
  { heading: "طلب الحذف والتواصل", body: ["إذا بتعتقد إنو محتوى هون بينتهك حقوقك أو لازم ينحذف، راسل rayanaljamal550@gmail.com بالتفاصيل وبنراجع بسرعة."] },
  { heading: "القانون الحاكم والتعديلات", body: ["هالشروط بيحكمها قانون الأردن. ممكن تتحدث، والنسخة بهالصفحة هي الحالية. آخر تحديث: 30 كانون الأول 2026."] },
];

export function LegalPage({ kind, ar = false }: { kind: "privacy" | "terms"; ar?: boolean }) {
  const sections = kind === "privacy" ? (ar ? PRIVACY_AR : PRIVACY_EN) : ar ? TERMS_AR : TERMS_EN;
  const title = kind === "privacy" ? (ar ? "سياسة الخصوصية" : "Privacy Policy") : ar ? "الشروط والأحكام" : "Terms of Use";
  return (
    <main className="pd legal-page" dir={ar ? "rtl" : "ltr"}>
      <div className="pd-top">
        <Link className="pd-back" href={ar ? "/ar/web-developer-irbid" : "/"}>{ar ? "→ رجوع" : "← Back"}</Link>
        <span className="pd-name">{ar ? "ريان الجمل" : "Rayyan Aljamal"}</span>
      </div>
      <h1 className="pd-title">{title}</h1>
      <p className="pd-what">{ar ? "هاي الصفحة بتوضح كيف بنتعامل مع موقع معرض الأعمال هاد. هي معلومات عامة ومش استشارة قانونية." : "This page explains how this portfolio site works. It is general information, not legal advice."}</p>
      {sections.map((s) => (
        <section key={s.heading} className="legal-sec">
          <h2>{s.heading}</h2>
          {s.body.map((p) => <p key={p}>{p}</p>)}
        </section>
      ))}
      <LegalFooter ar={ar} />
    </main>
  );
}
