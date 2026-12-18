import type { Roadmap } from "./types";

export const networking: Roadmap = {
  slug: "networking",
  kind: "track",
  courseTrack: "networking",
  title: ["Networking", "الشبكات"],
  summary: [
    "From IP addresses and cables to routing, switching, wireless, network security and automation.",
    "من عناوين IP والكابلات لحد التوجيه والسويتشنج واللاسلكي وأمن الشبكات والأتمتة.",
  ],
  audience: [
    "Beginners, help-desk staff, and developers who want to understand what happens between their app and the server.",
    "للمبتدئين، وفنيي الدعم، والمطورين اللي عايزين يفهموا اللي بيحصل بين التطبيق والسيرفر.",
  ],
  months: 12,
  sources: [
    ["roadmap.sh Computer Science (networking topics)", "https://roadmap.sh/computer-science"],
    ["Cisco Networking Academy", "https://www.netacad.com"],
    ["NIST NICE Framework", "https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center"],
  ],
  stages: [
    {
      id: "zero",
      goal: ["Understand what a network is and how devices talk to each other.", "تفهم يعني إيه شبكة وإزاي الأجهزة بتتكلم مع بعض."],
      skills: [
        [ "Devices: switch, router, access point, firewall", "الأجهزة: السويتش والراوتر ونقطة الوصول والجدار الناري" ],
        [ "Cables, Wi-Fi and how data travels", "الكابلات والواي فاي وإزاي بتنتقل البيانات" ],
        [ "IPv4 addresses, subnet mask and default gateway", "عناوين IPv4 والـ subnet mask والـ gateway" ],
        [ "DNS and DHCP in plain words", "DNS وDHCP ببساطة" ],
      ],
      projects: [
        [ "Draw your home network and label every device and its IP address", "ارسم شبكة بيتك واكتب اسم كل جهاز وعنوانه" ],
        [ "Use ping, tracert and nslookup to follow a request to a website", "استخدم ping وtracert وnslookup عشان تتبع طلب لموقع" ],
      ],
      certs: ["Cisco Networking Academy intro badges"],
      resources: [
        ["Cisco Networking Academy: Networking Basics", "https://www.netacad.com"],
        ["Professor Messer Network+ (free)", "https://www.professormesser.com"],
      ],
    },
    {
      id: "foundation",
      goal: ["Learn the models and build small networks in a simulator.", "تتعلم النماذج وتبني شبكات صغيرة في برنامج محاكاة."],
      skills: [
        [ "OSI and TCP/IP models", "نموذجا OSI وTCP/IP" ],
        [ "Subnetting (VLSM) and IPv6 basics", "الـ Subnetting وأساسيات IPv6" ],
        [ "Ethernet, MAC addresses, ARP and switching", "الـ Ethernet وعناوين MAC وARP والـ switching" ],
        [ "TCP vs UDP and common ports", "الفرق بين TCP وUDP والبورتات الشائعة" ],
      ],
      projects: [
        [ "Build a three-office network in Cisco Packet Tracer with subnets", "ابني شبكة 3 مكاتب في Packet Tracer بـ subnets" ],
        [ "Practice 50 subnetting problems until you can do them on paper", "حل 50 مسألة subnetting لحد ما تحلها بالورقة" ],
      ],
      certs: ["CompTIA Network+ (latest version)"],
      resources: [
        ["Jeremy's IT Lab: free CCNA course (YouTube)", "https://www.youtube.com/@JeremysITLab"],
        ["Cisco Packet Tracer (free from NetAcad)", "https://www.netacad.com"],
      ],
    },
    {
      id: "intermediate",
      goal: ["Configure real switches and routers and understand routing.", "تضبط سويتشات وراوترات وتفهم التوجيه."],
      skills: [
        [ "VLANs, trunking, STP and EtherChannel", "الـ VLANs والـ trunking وSTP وEtherChannel" ],
        [ "Static routing, OSPF and inter-VLAN routing", "التوجيه الثابت وOSPF والتوجيه بين الـ VLANs" ],
        [ "NAT, ACLs and DHCP/DNS services", "NAT وقوائم التحكم وخدمات DHCP وDNS" ],
        [ "Wireless basics and WPA3", "أساسيات الشبكات اللاسلكية وWPA3" ],
        [ "Troubleshooting method with Wireshark", "منهجية حل المشاكل مع Wireshark" ],
      ],
      projects: [
        [ "A company network with VLANs, OSPF, NAT and ACLs, documented with a diagram", "شبكة شركة بـ VLANs وOSPF وNAT وACLs مع رسم توضيحي" ],
        [ "Find and fix five broken-network scenarios", "اكتشف وصلّح 5 سيناريوهات شبكة بايظة" ],
      ],
      certs: ["Cisco CCNA"],
      resources: [
        ["Jeremy's IT Lab CCNA", "https://www.youtube.com/@JeremysITLab"],
        ["Wireshark documentation", "https://www.wireshark.org/docs/"],
      ],
    },
    {
      id: "advanced",
      goal: ["Design larger and more secure networks.", "تصمم شبكات أكبر وأكثر أمان."],
      skills: [
        [ "BGP and enterprise routing design", "الـ BGP وتصميم التوجيه للمؤسسات" ],
        [ "Firewalls, VPNs (IPsec and WireGuard) and segmentation", "الجدران النارية والـ VPN (IPsec وWireGuard) والتقسيم" ],
        [ "Network monitoring: SNMP, NetFlow, IDS/IPS", "مراقبة الشبكة: SNMP وNetFlow وIDS/IPS" ],
        [ "Zero trust ideas and attacks on networks (ARP spoofing, MITM)", "مفهوم Zero Trust وهجمات الشبكات (ARP spoofing وMITM)" ],
        [ "Cloud networking: VPC, subnets, security groups", "شبكات السحابة: VPC وsubnets وsecurity groups" ],
      ],
      projects: [
        [ "Site-to-site VPN between two lab sites with monitoring", "VPN بين موقعين في المعمل مع مراقبة" ],
        [ "Build a VPC in AWS or Azure with public and private subnets", "ابني VPC في AWS أو Azure بـ subnets عامة وخاصة" ],
      ],
      certs: ["CCNP Enterprise (core exam)", "CompTIA Security+ (latest version)", "AWS or Azure networking fundamentals"],
      resources: [
        ["GNS3 and EVE-NG (free labs)", "https://www.gns3.com"],
        ["Cisco Networking Academy", "https://www.netacad.com"],
      ],
    },
    {
      id: "pro",
      goal: ["Automate networks and work as a network engineer.", "تعمل أتمتة للشبكات وتشتغل كمهندس شبكات."],
      skills: [
        [ "Network automation with Python (Netmiko, Nornir)", "أتمتة الشبكات بـ Python (Netmiko وNornir)" ],
        [ "Infrastructure as code and APIs (REST, NETCONF)", "البنية ككود والـ APIs (REST وNETCONF)" ],
        [ "Documentation, change management and on-call habits", "التوثيق وإدارة التغييرات وعادات المناوبة" ],
        [ "Matching your skills to NICE network work roles", "مطابقة مهاراتك مع أدوار NICE في الشبكات" ],
      ],
      projects: [
        [ "A Python script that backs up configs from many devices and reports changes", "سكريبت Python ياخد نسخ احتياطية من أجهزة كتير ويبلغ بالتغييرات" ],
        [ "A public portfolio with network diagrams and lab write-ups", "بورتفوليو علني برسومات شبكات وشروح معامل" ],
      ],
      certs: ["CCNP Enterprise", "Cisco DevNet Associate or equivalent automation certification"],
      resources: [
        ["Cisco DevNet (free learning labs)", "https://developer.cisco.com"],
        ["Netmiko on GitHub", "https://github.com/ktbyers/netmiko"],
      ],
    },
  ],
};
