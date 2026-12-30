/** Legal footer: copyright, privacy/terms links, disclaimer, trademarks. */
export function LegalFooter({ ar = false }: { ar?: boolean }) {
  const year = new Date().getFullYear();
  return (
    <footer className="legal-foot" dir={ar ? "rtl" : "ltr"}>
      <nav aria-label={ar ? "روابط قانونية" : "Legal links"}>
        <a href={ar ? "/ar/services" : "/services"}>{ar ? "الخدمات" : "Services"}</a>
        <a href={ar ? "/ar/projects" : "/projects"}>{ar ? "المشاريع" : "Projects"}</a>
        <a href={ar ? "/ar/web-developer-jordan" : "/web-developer-jordan"}>{ar ? "مطوّر ويب في الأردن" : "Web developer in Jordan"}</a>
        <a href={ar ? "/ar/privacy" : "/privacy"}>{ar ? "سياسة الخصوصية" : "Privacy Policy"}</a>
        <a href={ar ? "/ar/terms" : "/terms"}>{ar ? "الشروط والأحكام" : "Terms of Use"}</a>
        <a href="mailto:rayanaljamal550@gmail.com">{ar ? "تواصل: rayanaljamal550@gmail.com" : "Contact: rayanaljamal550@gmail.com"}</a>
      </nav>
      <p>
        {ar
          ? `© ${year} ريان الجمل. كل الحقوق محفوظة. محتوى هذا الموقع للعرض والتعريف بالخدمات فقط، ولا يُعد عرضاً ملزماً ولا ضماناً لأي نتيجة أو ترتيب في محركات البحث أو مبيعات. المشاريع والصور المعروضة أمثلة على أعمال سابقة أو نماذج، وقد تختلف النتائج من مشروع لآخر. كل العلامات التجارية وأسماء الشركات والشعارات الظاهرة هنا ملك لأصحابها، وظهورها لا يعني شراكة أو تأييداً. الروابط الخارجية لمواقع أخرى لا نتحمل مسؤولية محتواها. للاستفسار أو طلب حذف محتوى يخصك راسلنا على البريد أعلاه.`
          : `© ${year} Rayyan Aljamal. All rights reserved. This site is a portfolio and service showcase only; nothing here is a binding offer or a guarantee of results, search rankings, or sales. Projects and images shown are examples of past work or concepts, and results vary by project. All third-party trademarks, company names, and logos shown belong to their respective owners; their appearance does not imply partnership or endorsement. We are not responsible for the content of external sites linked from here. For questions or to request removal of content that concerns you, email the address above.`}
      </p>
    </footer>
  );
}
