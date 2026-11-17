import fs from 'fs';

const files = [
  'app/terms/page.tsx',
  'app/privacy/page.tsx',
  'app/refund/page.tsx',
];

const replacements = [
  ['#102844', '#071540'],
  ['#172B45', '#0B1535'],
  ['#16101A', '#0B1535'],
  ['#111827', '#0B1535'],
  ['#19395F', '#0A1F5C'],
  ['#473D44', '#4A5578'],
  ['#4A3F45', '#4A5578'],
  ['#536174', '#4A5578'],
  ['#64748B', '#4A5578'],
  ['#766B72', '#4A5578'],
  ['#758196', '#4A5578'],
  ['#E5EAF1', '#DCE3F5'],
  ['#CFD7E2', '#DCE3F5'],
  ['#E8E5E2', '#DCE3F5'],
  ['#CCD5E0', '#CAD5EE'],
  ['#EEF0FF', '#E8EEFF'],
  ['#EEF2F6', '#E8EEFF'],
  ['#F4F6F9', '#F5F7FC'],
  ['#FAF9F7', '#F5F7FC'],
  ['#18794E', '#1FAE6B'],
  ['#1F8A5B', '#1FAE6B'],
  ['#4B5BD6', '#2F5BFF'],
  ['#B42318', '#DC2626'],
  ['import Navbar from "@/src/components/layout/Navbar";', 'import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";'],
  ['import Footer12 from "@/src/components/ui/footer-12";', 'import GlobalFooter from "@/src/components/layout/GlobalFooter";'],
  ['<Navbar />', '<MarketingNavbar />'],
  ['<Footer12 />', '<GlobalFooter showPreFooter={false} />'],
  ['<Footer12', '<GlobalFooter showPreFooter={false}'],
];

for (const f of files) {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    for (const [oldT, newT] of replacements) {
      content = content.replaceAll(oldT, newT);
    }
    fs.writeFileSync(f, content, 'utf8');
    console.log('Updated:', f);
  }
}
