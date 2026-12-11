import type { APIRoute } from 'astro';
import { ALL_SERVICES } from '../data/services';

export const GET: APIRoute = () => {
  const lines = [
    '# VpnTop Network Research',
    '',
    'Domain: https://2027vpntop.click',
    'Description: 独立网络传输研究站点，严格区分商业VPN与机场中转服务。',
    '',
    '## Main Sections',
    '- /vpn-recommend/ (商业VPN推荐专题)',
    '- /vpn-rankings/ (商业VPN排行榜)',
    '- /vpn-reviews/ (商业VPN深度评测)',
    '- /airport-recommend/ (机场推荐专题)',
    '- /airport-rankings/ (23家机场展示榜)',
    '- /airports/ (23家机场品牌档案)',
    '- /vpn-research/ (VPN技术研究)',
    '- /tutorials/ (客户端教程)',
    '- /privacy-security/ (网络隐私安全)',
    '- /pricing/ (价格对比)',
    '',
    '## 23 Airport Profiles (Fixed Display Order)',
    ...ALL_SERVICES.map(
      (s) => `- #${s.displayOrder} ${s.name}: https://2027vpntop.click${s.profileUrl} (${s.startingPrice}, ${s.lineType}, ${s.protocol})`
    ),
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
