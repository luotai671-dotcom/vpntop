export interface CategoryCluster {
  id: string;
  name: string;
  clusterType: 'vpn' | 'airport' | 'research' | 'guide' | 'pricing';
  slug: string;
  summary: string;
  boundaryNote: string;
}

export const CATEGORY_CLUSTERS: CategoryCluster[] = [
  {
    id: 'vpn-cluster',
    name: '商业VPN内容集群',
    clusterType: 'vpn',
    slug: 'vpn-recommend',
    summary: '聚焦具备独立安全审计、公开隐私政策及原生全平台客户端的商业VPN服务研究与评测。',
    boundaryNote: '商业VPN与机场代理分属不同技术与合规体系，本集群仅收录标准商业VPN架构分析。'
  },
  {
    id: 'airport-cluster',
    name: '机场节点服务集群',
    clusterType: 'airport',
    slug: 'airport-recommend',
    summary: '集中整理23家基于VLESS等代理协议的机场节点服务档案、展示顺序与优惠信息。',
    boundaryNote: '机场属于代理中转节点服务，不等同于经过独立安全审计的商业VPN服务商；页面排名为本站展示顺序。'
  },
  {
    id: 'research-cluster',
    name: '网络协议与隐私研究',
    clusterType: 'research',
    slug: 'vpn-research',
    summary: '深度剖析传输层协议、IEPL/IPLC专线特征、DNS泄漏机制及终端安全实践。',
    boundaryNote: '技术研究内容保持中立客观，仅作网络工程与安全科普参考。'
  },
  {
    id: 'tutorial-cluster',
    name: '客户端部署教程',
    clusterType: 'guide',
    slug: 'tutorials',
    summary: '覆盖Windows、macOS、Android与iOS环境的标准客户端配置与分流规则教程。',
    boundaryNote: '请依据所在地区法律法规合理使用网络工具。'
  },
  {
    id: 'pricing-cluster',
    name: '资费与性价比对比',
    clusterType: 'pricing',
    slug: 'pricing',
    summary: '对比不同服务形态的起步门槛、年付折算成本与优惠码适用条件。',
    boundaryNote: '价格信息以收录核验日期为准，实际结算请以服务商官网页面显示为准。'
  }
];
