export type BlogArticle = {
  slug: string;
  number: string;
  category: string;
  date: string;
  readTime: string;
  title: {
    en: string;
    id: string;
  };
  description: {
    en: string;
    id: string;
  };
  content: {
    en: {
      introduction: string;
      sections: {
        heading: string;
        paragraphs: string[];
      }[];
      conclusion: string;
    };
    id: {
      introduction: string;
      sections: {
        heading: string;
        paragraphs: string[];
      }[];
      conclusion: string;
    };
  };
};

export const articles: BlogArticle[] = [
  {
    slug: "digital-forensics-investigation",
    number: "01",
    category: "Digital Forensics",
    date: "Research & Learning",
    readTime: "Forensics",
    title: {
      en: "Digital Forensics Investigation",
      id: "Investigasi Forensik Digital",
    },
    description: {
      en: "An introduction to digital evidence, forensic investigation methodology, and the importance of preserving evidence integrity.",
      id: "Pengenalan bukti digital, metodologi investigasi forensik, dan pentingnya menjaga integritas bukti.",
    },
    content: {
      en: {
        introduction:
          "Digital forensics is a systematic process of identifying, preserving, examining, and presenting digital evidence. It helps investigators understand digital activities while maintaining the integrity and reliability of the evidence.",
        sections: [
          {
            heading: "Understanding Digital Evidence",
            paragraphs: [
              "Digital evidence is information stored or transmitted in digital form that may be relevant to an investigation. Examples include files, system logs, browser artifacts, network records, and metadata.",
              "Proper handling is essential because digital information can be modified, deleted, or overwritten. Investigators must document the source and condition of evidence throughout the process.",
            ],
          },
          {
            heading: "The Forensic Investigation Process",
            paragraphs: [
              "A forensic investigation generally involves identification, preservation, acquisition, examination, analysis, and reporting. Each stage should follow a documented and repeatable methodology.",
              "Investigators should work with forensic copies whenever possible and use cryptographic hash values to verify that evidence has not changed during examination.",
            ],
          },
          {
            heading: "Tools and Technical Analysis",
            paragraphs: [
              "Digital forensic tools can help examine storage media, operating system artifacts, browser activity, and network records. Examples include Autopsy, Wireshark, and specialized artifact analysis utilities.",
              "Tools should support the investigation methodology rather than replace critical thinking. Findings must be validated and interpreted within their technical context.",
            ],
          },
        ],
        conclusion:
          "Digital forensics requires technical knowledge, careful documentation, and a commitment to evidence integrity. A structured methodology makes findings more reliable, transparent, and reproducible.",
      },
      id: {
        introduction:
          "Forensik digital merupakan proses sistematis untuk mengidentifikasi, mengamankan, memeriksa, dan menyajikan bukti digital. Proses ini membantu investigator memahami aktivitas digital dengan tetap menjaga integritas dan keandalan bukti.",
        sections: [
          {
            heading: "Memahami Bukti Digital",
            paragraphs: [
              "Bukti digital adalah informasi yang disimpan atau dikirim dalam bentuk digital dan berpotensi relevan dengan suatu investigasi. Contohnya meliputi file, log sistem, artefak browser, catatan jaringan, dan metadata.",
              "Penanganan yang tepat sangat penting karena informasi digital dapat diubah, dihapus, atau tertimpa. Investigator perlu mendokumentasikan sumber dan kondisi bukti selama proses pemeriksaan.",
            ],
          },
          {
            heading: "Tahapan Investigasi Forensik",
            paragraphs: [
              "Investigasi forensik umumnya mencakup identifikasi, pengamanan, akuisisi, pemeriksaan, analisis, dan pelaporan. Setiap tahapan sebaiknya mengikuti metodologi yang terdokumentasi dan dapat diulang.",
              "Sebisa mungkin, investigator bekerja menggunakan salinan forensik dan memanfaatkan nilai hash kriptografis untuk memverifikasi bahwa bukti tidak berubah selama pemeriksaan.",
            ],
          },
          {
            heading: "Tools dan Analisis Teknis",
            paragraphs: [
              "Tools forensik digital dapat membantu memeriksa media penyimpanan, artefak sistem operasi, aktivitas browser, dan catatan jaringan. Contohnya adalah Autopsy, Wireshark, dan berbagai utilitas analisis artefak khusus.",
              "Tools seharusnya mendukung metodologi investigasi, bukan menggantikan pemikiran kritis. Temuan harus divalidasi dan diinterpretasikan sesuai konteks teknisnya.",
            ],
          },
        ],
        conclusion:
          "Forensik digital membutuhkan pengetahuan teknis, dokumentasi yang cermat, dan komitmen untuk menjaga integritas bukti. Metodologi yang terstruktur membuat hasil investigasi lebih andal, transparan, dan dapat direproduksi.",
      },
    },
  },
  {
    slug: "understanding-web-application-security",
    number: "02",
    category: "Cybersecurity",
    date: "Research & Learning",
    readTime: "Security",
    title: {
      en: "Understanding Web Application Security",
      id: "Memahami Keamanan Aplikasi Web",
    },
    description: {
      en: "An introduction to web application security, common vulnerabilities, security testing, and secure development practices.",
      id: "Pengenalan keamanan aplikasi web, kerentanan umum, pengujian keamanan, dan praktik pengembangan yang aman.",
    },
    content: {
      en: {
        introduction:
          "Web application security focuses on protecting websites and web applications from vulnerabilities that could expose sensitive information, compromise systems, or disrupt services. Understanding common attack surfaces is an important step toward building secure applications.",
        sections: [
          {
            heading: "Understanding Common Vulnerabilities",
            paragraphs: [
              "Web applications can contain vulnerabilities such as SQL injection, cross-site scripting (XSS), broken access control, security misconfiguration, and authentication weaknesses.",
              "These issues can arise from insecure coding practices, improper input validation, weak access controls, or incorrect server configuration. Understanding how vulnerabilities occur helps developers prevent them.",
            ],
          },
          {
            heading: "Security Testing and Vulnerability Assessment",
            paragraphs: [
              "Security testing helps identify weaknesses before they can be exploited. Common activities include reviewing application behavior, testing input validation, examining authentication mechanisms, and checking access control.",
              "Tools such as Burp Suite can assist authorized security testing by inspecting HTTP requests and responses. Testing should always be conducted within an approved and clearly defined scope.",
            ],
          },
          {
            heading: "Building More Secure Applications",
            paragraphs: [
              "Secure development involves validating user input, applying proper authorization checks, protecting sensitive data, managing dependencies, and configuring security headers.",
              "Security should be considered throughout the software development lifecycle rather than added only after an application has been completed. Regular testing and code reviews help maintain application security.",
            ],
          },
        ],
        conclusion:
          "Web application security is an ongoing responsibility that combines secure coding, vulnerability assessment, and continuous improvement. Understanding common weaknesses helps developers build more reliable and resilient applications.",
      },
      id: {
        introduction:
          "Keamanan aplikasi web berfokus pada perlindungan situs web dan aplikasi web dari kerentanan yang dapat mengekspos informasi sensitif, membahayakan sistem, atau mengganggu layanan. Memahami permukaan serangan merupakan langkah penting untuk membangun aplikasi yang aman.",
        sections: [
          {
            heading: "Memahami Kerentanan Umum",
            paragraphs: [
              "Aplikasi web dapat memiliki kerentanan seperti SQL injection, cross-site scripting (XSS), broken access control, kesalahan konfigurasi keamanan, dan kelemahan autentikasi.",
              "Masalah tersebut dapat muncul akibat praktik pemrograman yang tidak aman, validasi input yang tidak tepat, kontrol akses yang lemah, atau konfigurasi server yang keliru. Memahami penyebab kerentanan membantu developer mencegahnya.",
            ],
          },
          {
            heading: "Pengujian Keamanan dan Penilaian Kerentanan",
            paragraphs: [
              "Pengujian keamanan membantu menemukan kelemahan sebelum dapat dieksploitasi. Aktivitas yang umum dilakukan meliputi pemeriksaan perilaku aplikasi, pengujian validasi input, pemeriksaan mekanisme autentikasi, dan evaluasi kontrol akses.",
              "Tools seperti Burp Suite dapat membantu pengujian keamanan yang memiliki izin dengan memeriksa request dan response HTTP. Pengujian harus selalu dilakukan dalam ruang lingkup yang telah disetujui dan ditentukan dengan jelas.",
            ],
          },
          {
            heading: "Membangun Aplikasi yang Lebih Aman",
            paragraphs: [
              "Pengembangan aplikasi yang aman mencakup validasi input pengguna, penerapan pemeriksaan otorisasi, perlindungan data sensitif, pengelolaan dependensi, dan konfigurasi security headers.",
              "Keamanan sebaiknya diperhatikan sepanjang siklus pengembangan perangkat lunak, bukan hanya ditambahkan setelah aplikasi selesai dibuat. Pengujian dan code review secara berkala membantu menjaga keamanan aplikasi.",
            ],
          },
        ],
        conclusion:
          "Keamanan aplikasi web merupakan tanggung jawab berkelanjutan yang menggabungkan secure coding, penilaian kerentanan, dan perbaikan secara terus-menerus. Memahami kelemahan umum membantu developer membangun aplikasi yang lebih andal dan tangguh.",
      },
    },
  },
  {
    slug: "linux-system-administration",
    number: "03",
    category: "Linux & Systems",
    date: "Technical Notes",
    readTime: "Systems",
    title: {
      en: "Linux System Administration",
      id: "Administrasi Sistem Linux",
    },
    description: {
      en: "An introduction to Linux system administration, command-line operations, user management, system monitoring, and basic security practices.",
      id: "Pengenalan administrasi sistem Linux, operasi command line, manajemen pengguna, pemantauan sistem, dan praktik keamanan dasar.",
    },
    content: {
      en: {
        introduction:
          "Linux system administration involves managing, configuring, monitoring, and maintaining Linux-based systems. These skills are essential for operating servers, managing infrastructure, and ensuring that systems remain stable, available, and secure.",
        sections: [
          {
            heading: "Linux Fundamentals and Command Line",
            paragraphs: [
              "The Linux command-line interface provides administrators with direct control over system operations. Commands such as pwd, ls, cd, mkdir, cp, mv, and grep are commonly used to navigate directories and manage files.",
              "Understanding the Linux filesystem hierarchy, shell environment, and command-line utilities helps administrators perform tasks efficiently and troubleshoot system issues.",
            ],
          },
          {
            heading: "User, Permission, and File Management",
            paragraphs: [
              "Linux uses user and group-based permissions to control access to files and directories. Administrators can manage accounts and groups using tools such as useradd, usermod, passwd, and groupadd.",
              "Commands such as chmod and chown help configure file permissions and ownership. Applying the principle of least privilege reduces unnecessary access and improves system security.",
            ],
          },
          {
            heading: "System Monitoring and Service Management",
            paragraphs: [
              "System monitoring helps administrators understand resource usage and identify potential problems. Tools such as top, free, df, and journalctl provide information about processes, memory, storage, and system logs.",
              "Systemd utilities such as systemctl are commonly used to inspect, start, stop, and manage system services. Regular monitoring and log analysis help maintain system reliability.",
            ],
          },
          {
            heading: "Basic Server Security Practices",
            paragraphs: [
              "Linux server security includes keeping packages updated, using strong authentication, limiting unnecessary services, and configuring appropriate firewall rules.",
              "Administrators should also review system logs, protect SSH access, and maintain regular backups. Consistent maintenance helps reduce security risks and improve infrastructure resilience.",
            ],
          },
        ],
        conclusion:
          "Linux system administration combines command-line knowledge, user and permission management, system monitoring, and security practices. Developing these skills provides a strong foundation for managing servers and modern IT infrastructure.",
      },
      id: {
        introduction:
          "Administrasi sistem Linux mencakup pengelolaan, konfigurasi, pemantauan, dan pemeliharaan sistem berbasis Linux. Keterampilan ini penting untuk mengoperasikan server, mengelola infrastruktur, serta memastikan sistem tetap stabil, tersedia, dan aman.",
        sections: [
          {
            heading: "Dasar-Dasar Linux dan Command Line",
            paragraphs: [
              "Antarmuka command line Linux memberikan kendali langsung kepada administrator untuk menjalankan berbagai operasi sistem. Perintah seperti pwd, ls, cd, mkdir, cp, mv, dan grep umum digunakan untuk menavigasi direktori dan mengelola file.",
              "Memahami hierarki filesystem Linux, lingkungan shell, dan berbagai utilitas command line membantu administrator menyelesaikan pekerjaan secara efisien dan menangani permasalahan sistem.",
            ],
          },
          {
            heading: "Manajemen Pengguna, Permission, dan File",
            paragraphs: [
              "Linux menggunakan sistem permission berbasis pengguna dan grup untuk mengatur akses terhadap file dan direktori. Administrator dapat mengelola akun dan grup menggunakan tools seperti useradd, usermod, passwd, dan groupadd.",
              "Perintah seperti chmod dan chown digunakan untuk mengatur permission serta kepemilikan file. Penerapan prinsip least privilege dapat mengurangi akses yang tidak diperlukan dan meningkatkan keamanan sistem.",
            ],
          },
          {
            heading: "Pemantauan Sistem dan Manajemen Service",
            paragraphs: [
              "Pemantauan sistem membantu administrator memahami penggunaan sumber daya dan menemukan potensi masalah. Tools seperti top, free, df, dan journalctl menyediakan informasi mengenai proses, memori, penyimpanan, dan log sistem.",
              "Utilitas systemd seperti systemctl umum digunakan untuk memeriksa, menjalankan, menghentikan, dan mengelola service sistem. Pemantauan dan analisis log secara berkala membantu menjaga keandalan sistem.",
            ],
          },
          {
            heading: "Praktik Dasar Keamanan Server",
            paragraphs: [
              "Keamanan server Linux mencakup pembaruan paket, penggunaan autentikasi yang kuat, pembatasan service yang tidak diperlukan, dan konfigurasi aturan firewall yang sesuai.",
              "Administrator juga perlu memeriksa log sistem, melindungi akses SSH, dan melakukan backup secara berkala. Pemeliharaan yang konsisten membantu mengurangi risiko keamanan dan meningkatkan ketahanan infrastruktur.",
            ],
          },
        ],
        conclusion:
          "Administrasi sistem Linux menggabungkan pengetahuan command line, manajemen pengguna dan permission, pemantauan sistem, serta praktik keamanan. Penguasaan keterampilan ini menjadi fondasi penting untuk mengelola server dan infrastruktur IT modern.",
      },
    },
  },
];
