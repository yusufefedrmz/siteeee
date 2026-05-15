// ============================================================
// Site Configuration
// ============================================================

export interface SiteConfig {
  language: string;
  brandName: string;
}

export const siteConfig: SiteConfig = {
  language: "tr",
  brandName: "Efes Yazılım",
};

// ============================================================
// Navigation
// ============================================================

export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  links: NavLink[];
  ctaText: string;
}

export const navigationConfig: NavigationConfig = {
  links: [
    { label: "Hizmetler", href: "/services" },
    { label: "Portfolyo", href: "/#portfolio" },
    { label: "Hakkımızda", href: "/about" },
    { label: "İletişim", href: "/contact" },
  ],
  ctaText: "Teklif Al",
};

// ============================================================
// Hero
// ============================================================

export interface HeroConfig {
  title: string;
  subtitleLine1: string;
  subtitleLine2: string;
  ctaText: string;
}

export const heroConfig: HeroConfig = {
  title: "Efes Yazılım",
  subtitleLine1: "Modern teknolojilerle işletmenizi dijital dünyada öne çıkarıyoruz.",
  subtitleLine2: "Web, mobil ve kurumsal çözümler.",
  ctaText: "Hizmetleri Keşfet",
};

// ============================================================
// Capabilities (Curriculum section)
// ============================================================

export interface CapabilityItem {
  title: string;
  slug: string;
  description: string;
  image: string;
}

export interface CapabilitiesConfig {
  sectionLabel: string;
  items: CapabilityItem[];
}

export const capabilitiesConfig: CapabilitiesConfig = {
  sectionLabel: "HİZMETLER",
  items: [
    {
      title: "Web Geliştirme",
      slug: "web-gelistirme",
      description: "Modern frameworkler ile hızlı, güvenli ve ölçeklenebilir web uygulamaları geliştiriyoruz. React, Vue, Angular çözümleri sunuyoruz.",
      image: "images/capability-1.jpg",
    },
    {
      title: "Mobil Uygulama",
      slug: "mobil-uygulama",
      description: "iOS ve Android platformları için native ve cross-platform mobil uygulamalar. Flutter ve React Native uzmanlığı.",
      image: "images/capability-2.jpg",
    },
    {
      title: "UI / UX Tasarım",
      slug: "ui-ux-tasarim",
      description: "Kullanıcı odaklı tasarım yaklaşımı ile markanızı yansıtan, modern ve sezgisel arayüzler tasarlıyoruz.",
      image: "images/capability-3.jpg",
    },
    {
      title: "Bulut Çözümleri",
      slug: "bulut-cozumleri",
      description: "AWS, Azure ve Google Cloud ile altyapınızı buluta taşıyoruz. CI/CD, DevOps ve otomasyon çözümleri.",
      image: "images/capability-4.jpg",
    },
  ],
};

// ============================================================
// Capability Detail (sub-pages)
// ============================================================

export interface CapabilityDetailData {
  title: string;
  subtitle: string;
  paragraphs: string[];
}

export interface CapabilityDetailConfig {
  sectionLabel: string;
  backLinkText: string;
  prevLabel: string;
  nextLabel: string;
  notFoundText: string;
  capabilities: Record<string, CapabilityDetailData>;
}

export const capabilityDetailConfig: CapabilityDetailConfig = {
  sectionLabel: "Hizmet Detayı",
  backLinkText: "Ana Sayfaya Dön",
  prevLabel: "Önceki",
  nextLabel: "Sonraki",
  notFoundText: "Hizmet bulunamadı.",
  capabilities: {
    "web-gelistirme": {
      title: "Web Geliştirme",
      subtitle: "Modern web teknolojileri ile güçlü çözümler",
      paragraphs: [
        "Efes Yazılım olarak, işletmenizin dijital varlığını güçlendirmek için en modern web teknolojilerini kullanıyoruz. React, Vue.js ve Angular gibi güncü frameworkler ile hem performanslı hem de ölçeklenebilir web uygulamaları geliştiriyoruz.",
        "Frontend geliştirme sürecinde, kullanıcı deneyimini ön planda tutarak responsive ve interaktif tasarımlar oluşturuyoruz. Backend tarafında ise Node.js, Python ve .NET teknolojileri ile güçlü API'ler ve mikroservis mimarileri kuruyoruz.",
        "E-ticaret platformlarından kurumsal web sitelerine, web tabanlı özel yazılımlardan SaaS uygulamalarına kadar geniş bir yelpazede hizmet sunuyoruz. Her proje, işletmenizin özel ihtiyaçlarına göre özelleştiriliyor.",
        "SEO uyumlu kodlama, hızlı yükleme süreleri ve güvenlik standartları ile web uygulamalarınızın arama motorlarında üst sıralarda yer almasını sağlıyoruz.",
      ],
    },
    "mobil-uygulama": {
      title: "Mobil Uygulama",
      subtitle: "iOS ve Android için native deneyim",
      paragraphs: [
        "Mobil dünyada var olmak artık bir zorunluluk. Efes Yazılım olarak, işletmenizin mobil stratejisini en üst düzeye çıkarmak için native ve cross-platform çözümler sunuyoruz.",
        "Flutter ve React Native ile tek kod tabanından hem iOS hem Android uygulamaları geliştiriyoruz. Bu sayede daha hızlı geliştirme süreci ve düşük maliyet avantajı sağlıyoruz.",
        "Mobil uygulamalarınızda push bildirimler, offline çalışma, biyometrik kimlik doğrulama ve API entegrasyonları gibi modern özellikleri implemente ediyoruz.",
        "App Store ve Google Play yayınlama süreçlerinde teknik destek sağlıyor, uygulamalarınızın mağaza politikalarına uygun olmasını garanti ediyoruz.",
      ],
    },
    "ui-ux-tasarim": {
      title: "UI / UX Tasarım",
      subtitle: "Kullanıcı odaklı modern arayüzler",
      paragraphs: [
        "Tasarım, bir yazılımın en kritik bileşenlerinden biridir. Efes Yazılım olarak, estetik ve fonksiyonelliği bir araya getiren kullanıcı odaklı tasarımlar oluşturuyoruz.",
        "Kullanıcı araştırması, wireframe oluşturma, prototipleme ve kullanılabilirlik testleri ile tasarım sürecini sistematik olarak yönetiyoruz. Figma ve Adobe XD ile interaktif prototipler sunuyoruz.",
        "Tasarım sistemleri oluşturarak markanızın görsel kimliğini tüm dijital ürünlerde tutarlı bir şekilde yansıtıyoruz. Component-based yaklaşım ile geliştirme sürecini hızlandırıyoruz.",
        "Responsive tasarım prensipleri ile tüm cihazlarda mükemmel görünen arayüzler tasarlıyoruz. Erişilebilirlik standartlarına uygun tasarımlar ile daha geniş bir kitleye ulaşmanızı sağlıyoruz.",
      ],
    },
    "bulut-cozumleri": {
      title: "Bulut Çözümleri",
      subtitle: "Ölçeklenebilir bulut altyapısı",
      paragraphs: [
        "Bulut teknolojileri, modern işletmelerin rekabet avantajı elde etmesinin anahtarıdır. Efes Yazılım olarak AWS, Microsoft Azure ve Google Cloud Platform üzerinde kurumsal çözümler sunuyoruz.",
        "Mikroservis mimarisi, container orchestration (Kubernetes) ve serverless computing ile uygulamalarınızı buluta taşıyoruz. Otomatik ölçeklendirme ve yük dengeleme ile kesintisiz hizmet sağlıyoruz.",
        "CI/CD pipeline'ları kurarak yazılım geliştirme sürecinizi otomatikleştiriyoruz. GitHub Actions, GitLab CI ve Jenkins ile sürekli entegrasyon ve dağıtım süreçleri implemente ediyoruz.",
        "DevOps danışmanlığı, altyapı otomasyonu ve Infrastructure as Code (Terraform, CloudFormation) çözümleri ile bulut yolculuğunuzda yanınızdayız.",
      ],
    },
  },
};

// ============================================================
// Architecture (CinematicVision section)
// ============================================================

export interface ArchitectureConfig {
  sectionLabel: string;
  videoPath: string;
  title: string;
  description: string;
}

export const architectureConfig: ArchitectureConfig = {
  sectionLabel: "TEKNOLOJİ",
  videoPath: "/videos/cinematic-vision.mp4",
  title: "Geleceğin Teknolojileriyle Tanışın",
  description: "Yapay zeka, makine öğrenmesi ve modern yazılım mimarileri ile işletmenizi geleceğe taşıyoruz. En güncel teknolojiler ve en iyi pratiklerle çalışıyoruz.",
};

// ============================================================
// Research (AlumniArchives section) - Portfolio
// ============================================================

export interface ResearchProject {
  title: string;
  year: string;
  discipline: string;
  image: string;
}

export interface ResearchConfig {
  sectionLabel: string;
  projects: ResearchProject[];
}

export const researchConfig: ResearchConfig = {
  sectionLabel: "PORTFOLYO",
  projects: [
    {
      title: "E-Ticaret Platformu",
      year: "2026",
      discipline: "Web Geliştirme",
      image: "images/research-1.jpg",
    },
    {
      title: "Kurumsal Web Sitesi",
      year: "2026",
      discipline: "UI/UX Tasarım",
      image: "images/research-2.jpg",
    },
    {
      title: "SEO & Analitik Paneli",
      year: "2025",
      discipline: "Dijital Pazarlama",
      image: "images/research-3.jpg",
    },
    {
      title: "Otomasyon Sistemi",
      year: "2025",
      discipline: "Bulut Çözümleri",
      image: "images/research-4.jpg",
    },
    {
      title: "Mobil Bankacılık Uygulaması",
      year: "2025",
      discipline: "Mobil Geliştirme",
      image: "images/research-1.jpg",
    },
    {
      title: "SaaS Yönetim Paneli",
      year: "2024",
      discipline: "Web Uygulaması",
      image: "images/research-2.jpg",
    },
    {
      title: "Veri Görselleştirme",
      year: "2024",
      discipline: "Frontend",
      image: "images/research-3.jpg",
    },
    {
      title: "IoT Kontrol Sistemi",
      year: "2024",
      discipline: "Backend",
      image: "images/research-4.jpg",
    },
  ],
};

// ============================================================
// Footer
// ============================================================

export interface FooterLinkColumn {
  title: string;
  links: string[];
}

export interface FooterBottomLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  heading: string;
  columns: FooterLinkColumn[];
  copyright: string;
  bottomLinks: FooterBottomLink[];
}

export const footerConfig: FooterConfig = {
  heading: "Projeye mi Başlamak İstiyorsunuz?",
  columns: [
    {
      title: "HİZMETLER",
      links: ["Web Geliştirme", "Mobil Uygulama", "UI/UX Tasarım", "Bulut Çözümleri"],
    },
    {
      title: "ŞİRKET",
      links: ["Hakkımızda", "Portfolyo", "İletişim", "Kariyer"],
    },
  ],
  copyright: "© 2026 Efes Yazılım. Tüm hakları saklıdır.",
  bottomLinks: [
    { label: "Gizlilik Politikası", href: "#" },
    { label: "Kullanım Koşulları", href: "#" },
  ],
};

// ============================================================
// About Page Config
// ============================================================

export interface AboutConfig {
  title: string;
  subtitle: string;
  paragraphs: string[];
  stats: { label: string; value: string }[];
  teamLabel: string;
  team: { name: string; role: string }[];
}

export const aboutConfig: AboutConfig = {
  title: "Hakkımızda",
  subtitle: "Dijital dönüşümün güvenilir ortağı",
  paragraphs: [
    "Efes Yazılım, 2020 yılında Ankara'da kurulmuş, yazılım geliştirme ve dijital çözümler alanında faaliyet gösteren bir teknoloji şirketidir. İzmir ve Ankara ofislerimizle Türkiye'nin iki önemli teknoloji merkezinde hizmet veriyoruz.",
    "Uzman ekibimiz ile web uygulamaları, mobil uygulamalar, UI/UX tasarım ve bulut çözümleri konusunda kapsamlı hizmetler sunuyoruz. Müşterilerimizin iş süreçlerini optimize etmek ve dijital dünyada rekabet avantajı elde etmelerini sağlamak için çalışıyoruz.",
    "Her projede en güncel teknolojileri ve en iyi geliştirme pratiklerini kullanıyoruz. Agile metodoloji ile esnek ve şeffaf bir geliştirme süreci sunuyor, projelerin zamanında ve bütçe dahilinde teslim edilmesini garanti ediyoruz.",
  ],
  stats: [
    { label: "Tamamlanan Proje", value: "150+" },
    { label: "Mutlu Müşteri", value: "80+" },
    { label: "Yıllık Deneyim", value: "6+" },
    { label: "Uzman Ekip", value: "20+" },
  ],
  teamLabel: "EKİBİMİZ",
  team: [
    { name: "Ahmet Yılmaz", role: "Kurucu & CEO" },
    { name: "Selin Kaya", role: "Teknik Direktör" },
    { name: "Burak Demir", role: "Lead Developer" },
    { name: "Zeynep Aydın", role: "UI/UX Designer" },
  ],
};

// ============================================================
// Contact Page Config
// ============================================================

export interface ContactConfig {
  title: string;
  subtitle: string;
  phone: string;
  emails: string[];
  address: string;
  formLabel: string;
  formFields: { name: string; label: string; type: string; required: boolean }[];
  submitText: string;
}

export const contactConfig: ContactConfig = {
  title: "İletişim",
  subtitle: "Projenizi hayata geçirmek için bizimle iletişime geçin",
  phone: "+90 552 473 0219",
  emails: ["iletisim@efesyazilim.com", "info@efesyazilim.com"],
  address: "Ankara - İzmir, Türkiye",
  formLabel: "BİZE ULAŞIN",
  formFields: [
    { name: "name", label: "Adınız", type: "text", required: true },
    { name: "email", label: "E-posta", type: "email", required: true },
    { name: "phone", label: "Telefon", type: "tel", required: false },
    { name: "message", label: "Mesajınız", type: "textarea", required: true },
  ],
  submitText: "Gönder",
};

// ============================================================
// Services Page Config
// ============================================================

export interface ServicesConfig {
  title: string;
  subtitle: string;
  services: {
    title: string;
    description: string;
    features: string[];
    image: string;
  }[];
}

export const servicesConfig: ServicesConfig = {
  title: "Hizmetlerimiz",
  subtitle: "İşletmeniz için kapsamlı dijital çözümler",
  services: [
    {
      title: "Web Geliştirme",
      description: "Modern frameworkler ile hızlı, güvenli ve ölçeklenebilir web uygulamaları",
      features: ["React & Vue.js", "Node.js Backend", "E-Ticaret", "Kurumsal Web"],
      image: "images/capability-1.jpg",
    },
    {
      title: "Mobil Uygulama",
      description: "iOS ve Android için native ve cross-platform uygulamalar",
      features: ["Flutter", "React Native", "iOS Native", "Android Native"],
      image: "images/capability-2.jpg",
    },
    {
      title: "UI / UX Tasarım",
      description: "Kullanıcı odaklı modern ve sezgisel arayüz tasarımı",
      features: ["Kullanıcı Araştırması", "Prototipleme", "Tasarım Sistemleri", "Responsive"],
      image: "images/capability-3.jpg",
    },
    {
      title: "Bulut Çözümleri",
      description: "AWS, Azure ve Google Cloud ile altyapınızı buluta taşıyoruz",
      features: ["DevOps", "CI/CD", "Mikroservisler", "Serverless"],
      image: "images/capability-4.jpg",
    },
  ],
};
