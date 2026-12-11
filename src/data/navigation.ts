export interface NavItem {
  id: string;
  label: string;
  href: string;
  cluster: 'vpn' | 'research' | 'guide' | 'pricing' | 'support';
  description: string;
}

export const MAIN_NAV: NavItem[] = [
  {
    id: 'vpn-recommend',
    label: 'VPN推荐',
    href: '/vpn-recommend/',
    cluster: 'vpn',
    description: '2027年VPN推荐、独立安全审计与合规服务商选型指南'
  },
  {
    id: 'vpn-rankings',
    label: 'VPN排行榜',
    href: '/vpn-rankings/',
    cluster: 'vpn',
    description: 'VPN品牌排行榜、商业VPN评估标准与23家代理协议服务参考'
  },
  {
    id: 'vpn-reviews',
    label: 'VPN品牌评测',
    href: '/vpn-reviews/',
    cluster: 'vpn',
    description: 'VPN深度评测方法论、安全性对比与收录品牌独立评测索引'
  },
  {
    id: 'pricing',
    label: 'VPN价格对比',
    href: '/pricing/',
    cluster: 'pricing',
    description: 'VPN套餐推荐、月付与年付价格对比及入门资费参考'
  },
  {
    id: 'vpn-research',
    label: 'VPN技术知识',
    href: '/vpn-research/',
    cluster: 'research',
    description: 'VPN协议对比、WireGuard、OpenVPN、VLESS与专线传输技术研究'
  },
  {
    id: 'tutorials',
    label: 'VPN使用教程',
    href: '/tutorials/',
    cluster: 'guide',
    description: 'Windows、Mac、iOS、Android与路由器VPN配置教程'
  },
  {
    id: 'privacy-security',
    label: 'VPN安全与隐私',
    href: '/privacy-security/',
    cluster: 'research',
    description: 'VPN隐私保护、无日志政策核验与DNS/WebRTC防泄漏指南'
  },
  {
    id: 'troubleshooting',
    label: 'VPN故障排查',
    href: '/troubleshooting/',
    cluster: 'support',
    description: 'VPN连接失败、速度慢与连接不稳定原因排查手册'
  },
  {
    id: 'faq',
    label: 'VPN常见问题',
    href: '/faq/',
    cluster: 'support',
    description: '新手如何选择VPN、多设备支持、协议区别与套餐常见问答'
  }
];
