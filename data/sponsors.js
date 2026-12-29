import googlecloud from "../public/images/google_cloud.png";
import latticework from "../public/images/latticework.png";
import ottersec from "../public/images/ottersec.png";
import trailofbits from "../public/images/trail-of-bits.png";
import affiliateFlag from "../public/images/affiliateFlag.svg";
import infraFlag from "../public/images/infraFlag.svg";
import binaryNinja from "../public/images/binary-ninja.png";
import aerospace from "../public/images/aerospace.png";
import verkada from "../public/images/verkada.png";
import zellic from "../public/images/zellic.png";
import offsec from "../public/images/offsec.png";
import bhis from "../public/images/bhis.png";
import hexrays from "../public/images/hex-rays.png";
import doyensec from "../public/images/doyensec.png";
import placeholder from "../public/images/placeholder.jpg";


const data = {
  sponsors: [
    {
      name: "Google Cloud",
      url: "https://goo.gle/ctfsponsorship",
      image: googlecloud,
      blurb:
        "Meet your business challenges head on with cloud computing services from Google, including data management, hybrid & multi-cloud, and AI & ML.",
      flag: {
        image: infraFlag,
        blurb: "Infra sponsored by goo.gle/ctfsponsorship",
      },
    },    
    {
      name: "Doyensec",
      url: "https://doyensec.com/",
      image: doyensec,
      blurb:
      "Doyensec is an independent security research and development company focused on vulnerability discovery and remediation. We work at the intersection of software development and offensive engineering to help companies craft secure code.",
    },
    {
      name: "Amber by LatticeWork",
      url: "https://www.latticeworkinc.com/",
      image: latticework,
      blurb:
        "Store your data locally and access it from anywhere without subscription fees!",
    },
    {
      name: "Hex-Rays",
      url: "https://hex-rays.com/",
      image: hexrays,
      blurb:
        "IDA is the leading tool for binary analysis, trusted by top cybersecurity teams for reverse engineering and malware defense. Simplify complex binaries and boost your security processes with its advanced analysis features.",
    },
    {
      name: "Vector 35 - Binary Ninja",
      url: "https://binary.ninja/",
      image: binaryNinja,
      blurb:
      "Binary Ninja is a powerful reverse engineering platform with native APIs for the languages you use, program analysis techniques that make finding vulnerabilities easier, and a stack of ILs that not only make scripting easier but also make moving between architectures for manual analysis easier.",
    }
    // {
    //   name: "The Aerospace Corporation",
    //   url: "https://aerospace.org/",
    //   image: aerospace,
    //   flag: {
    //     image: affiliateFlag,
    //     blurb: "Affiliate",
    //   },
    //   // Taken from https://aerospace.org/ SEO metadata
    //   blurb:
    //     "Aerospace operates the only federally funded research and development center (FFRDC) committed exclusively to the space enterprise. Our technical experts span every discipline of space-related science and engineering.",
    // },
    /*
    {
      name: "Verkada",
      url: "https://www.verkada.com/",
      image: verkada,
      blurb: 
        "Protect people and places in a privacy-sensitive way. Trusted by over 33,000 organizations, Verkada builds physical security solutions that integrate seamlessly behind a single, cloud-based software platform."
    },
    {
      name: "OtterSec",
      url: "https://osec.io/",
      image: ottersec,
      blurb:
        "OtterSec is the leading blockchain security audit team, working closely with various Layer 1s and the protocols built on them.",
    },
    {
      name: "Zellic",
      url: "https://www.zellic.io/",
      image: zellic,
      blurb:
        "Zellic is a security research firm. We hire talented hackers to break critical software, ranging from virtual machines to compilers and major web apps to proof systems. Before Zellic, we founded perfect blue, the #1 CTF team in 2020 and 2021. We offer a comprehensive benefits package and direct equity participation, as well as flexible hours, remote work, and both full-time and part-time roles. To learn more about Zellic, check out our blog: zellic.io/auditooor-grindset. Work at Zellic: jobs@zellic.io | @gf_256",
    },
    {
      name: "Trail of Bits",
      url: "https://www.trailofbits.com/",
      image: trailofbits,
      blurb:
        "Trail of Bits helps secure the world's most targeted organizations and products. We combine high-end security research with a real-world attacker mentality to reduce risk and fortify code.",
    },
    {
      name: "OffSec",
      url: "https://www.offsec.com/community/ugc/",
      image: offsec,
      blurb:
        "OffSec is a global leader in cybersecurity education, built on a commitment to excellence, integrity, and growth. The OffSec User Generated Content Program is a space built for creators like you. Turn your ideas into real labs that thousands of learners worldwide will use to practice and grow their skills.",
    },
    {
      name: "Black Hills Information Security",
      url: "https://www.blackhillsinfosec.com/",
      image: bhis,
      blurb:
        "At Black Hills Information Security (BHIS), we strive to strengthen our customers' information security infrastructure and employees through penetration testing, consulting, and defensive security services. Since our founding in 2008, companies of all sizes, from small community banks to Fortune 100 companies, have entrusted us with their business.",
    },
    */
  ],
};

export default data;
