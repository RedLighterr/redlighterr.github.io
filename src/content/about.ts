import type { Localized } from './types'

// CV içeriği. Telefon ve e-posta bilerek yok (CLAUDE.md "Kurallar").

export interface Entry {
  title: string
  text: string
  when?: string
}

export interface About {
  intro: string[]
  job: { title: string; company: string; url: string; kind: string; when: string; work: string[] }
  education: Entry[]
  events: Entry[]
  /** Teknoloji tablosu: ana sayfada ve hakkımda'da. */
  tech: { label: string; items: string }[]
}

const LANGUAGES = 'C#, C, TypeScript, JavaScript, Python, PHP, SQL'
const FRONTEND = 'React, React Native, Expo, Vite, TanStack Query'
const GAMES = 'Unity, URP, ScriptableObjects, Input System, UniTask, DOTween, Mirror, FishNet'
const DEVOPS = 'Docker, nginx, GitHub Actions, Git, xUnit, Vitest, Unity Test Framework, k6'

export const ABOUT: Localized<About> = {
  tr: {
    intro: [
      'Web uygulamaları ve Unity tabanlı oyun teknolojileri geliştiren mekatronik mühendisliği öğrencisiyim. Arayüzde React ve TypeScript, backend’de ASP.NET Core ve PostgreSQL, oyun tarafında C# ve Unity kullanıyorum.',
      'El telsizleri için de uygulama yazıyorum. 128 piksel genişliğinde bir ekrana zindan oyunu sığdırmak, web sayfası yapmaktan epey farklı bir iş.',
    ],
    job: {
      title: 'Yazılım geliştirici',
      company: 'Nar Games',
      url: 'https://nar-games.com',
      kind: 'serbest',
      when: 'Nis 2026 – sürüyor',
      work: [
        'React, TypeScript ve ASP.NET Core ile çok dilli kurumsal web sitesini ve içerik yönetim panelini geliştirdim. JWT ile giriş, rol bazlı yetkilendirme ve sunucuda üretilen SEO etiketleri de bu işin içinde.',
        'Unity istemcilerinden gelen olayları toplayan bir API ve analitik paneli geliştirdim. PostgreSQL’de artımlı toplama ve sorgu optimizasyonu yaptım.',
        'C# ile modüler bir Unity SDK’sı geliştirdim. Reklam ve analitik entegrasyonlarını, UPM paketlerini ve Unity Editor araçlarını yazdım.',
        'React Native ve Expo ile mobil uygulama geliştirdim. Native katman ile WebView içindeki HTML5 içerik arasında çift yönlü bir mesajlaşma köprüsü kurdum.',
        'Docker Compose, nginx ve GitHub Actions ile CI/CD altyapısını kurdum. Sağlık kontrolü başarısız olursa önceki sürüme kendiliğinden dönen deployment script’ini yazdım.',
      ],
    },
    education: [
      { title: 'Mekatronik müh.', text: 'Karabük Üniversitesi, lisans', when: 'Eki\u00a02022 – Haz\u00a02027 (beklenen)' },
      {
        title: 'KBÜ Maker Kulübü',
        text: 'Yazılım projeleri sorumlusu olarak kulübün yazılım projelerini yönettim. Web sitesinin ilk sürümünü ASP.NET Web Forms ile geliştirdim, React ve ASP.NET Core tabanlı yeni sürümünün mimarisini tasarladım.',
        when: 'Eki\u00a02024 – Ara\u00a02026',
      },
      { title: 'Diller', text: 'Türkçe, İngilizce' },
    ],
    events: [
      { title: 'KBÜ Game Jam', text: 'Mentor olarak katılımcı ekiplere hata ayıklama desteği verdim.', when: '2026' },
      { title: 'Maker Kulübü standı', text: 'Karabük Üniversitesi standı için bir bilgi yarışması.', when: '2025' },
      { title: 'KBÜ Game Jam', text: 'Kan Bağı adlı oyun.', when: '2025' },
      { title: 'Kıraathane Game Jam', text: 'Hastaneye Yetiş adlı oyun.', when: '2023' },
    ],
    tech: [
      { label: 'Programlama', items: LANGUAGES },
      { label: 'Arayüz, mobil', items: FRONTEND },
      { label: 'Backend, veri', items: 'ASP.NET Core, REST API, JWT, Entity Framework Core, PostgreSQL, SQL Server' },
      { label: 'Oyun', items: GAMES },
      { label: 'DevOps, test', items: DEVOPS },
    ],
  },
  en: {
    intro: [
      'I’m a mechatronics engineering student who develops web applications and Unity-based game technology. I use React and TypeScript on the frontend, ASP.NET Core and PostgreSQL on the backend, and C# with Unity for games.',
      'I also write apps for handheld radios. Fitting a dungeon crawler on a screen 128 pixels wide is quite unlike building a web page.',
    ],
    job: {
      title: 'Software developer',
      company: 'Nar Games',
      url: 'https://nar-games.com',
      kind: 'freelance',
      when: 'Apr 2026 – present',
      work: [
        'Developed a multilingual corporate website and content management panel with React, TypeScript and ASP.NET Core, including JWT authentication, role-based access control and server-rendered SEO tags.',
        'Built an API that collects events from Unity clients, and an analytics dashboard, with incremental aggregation and query optimization in PostgreSQL.',
        'Developed a modular Unity SDK in C#, including ad and analytics integrations, UPM packages and Unity Editor tools.',
        'Developed a mobile app with React Native and Expo, and built a two-way messaging bridge between the native layer and HTML5 content in a WebView.',
        'Set up CI/CD with Docker Compose, nginx and GitHub Actions, and wrote a deployment script that rolls back automatically when health checks fail.',
      ],
    },
    education: [
      { title: 'Mechatronics eng.', text: 'Karabük University, BSc', when: 'Oct\u00a02022 – Jun\u00a02027 (expected)' },
      {
        title: 'KBÜ Maker Club',
        text: 'As software projects lead, I managed the club’s software projects. I developed the first version of its website with ASP.NET Web Forms and designed the architecture of the new version, based on React and ASP.NET Core.',
        when: 'Oct\u00a02024 – Dec\u00a02026',
      },
      { title: 'Languages', text: 'Turkish, English' },
    ],
    events: [
      { title: 'KBÜ Game Jam', text: 'Supported participating teams with debugging as a mentor.', when: '2026' },
      { title: 'Maker Club stand', text: 'A quiz game for the Karabük University stand.', when: '2025' },
      { title: 'KBÜ Game Jam', text: 'A game called Kan Bağı.', when: '2025' },
      { title: 'Kıraathane Game Jam', text: 'A game called Hastaneye Yetiş.', when: '2023' },
    ],
    tech: [
      { label: 'Programming', items: LANGUAGES },
      { label: 'Frontend, app', items: FRONTEND },
      { label: 'Backend, data', items: 'ASP.NET Core, REST APIs, JWT, Entity Framework Core, PostgreSQL, SQL Server' },
      { label: 'Games', items: GAMES },
      { label: 'DevOps, tests', items: DEVOPS },
    ],
  },
}
