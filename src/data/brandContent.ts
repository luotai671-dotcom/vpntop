import { ALL_SERVICES, type AirportService } from './services';

export interface BrandFaqItem {
  question: string;
  answer: string;
}

export interface InternalLinkItem {
  href: string;
  label: string;
  context: string;
}

export interface ReviewSection {
  id: string;
  title: string;
  paragraphs: string[];
}

export interface BrandExtendedContent {
  positioning: string;
  tierLabel: string;
  lineTechSummary: string;
  lineExperienceCaveat: string;
  packageAnalysis: {
    monthly: string;
    longTerm: string;
    starter: string;
    usageNeeds: string;
    multiplier: string;
    devices: string;
    autoRenew: string;
    refund: string;
  };
  usageGuideSteps: string[];
  faqs: BrandFaqItem[];
  internalLinks: InternalLinkItem[];
  reviewSections: ReviewSection[];
}

function getPriceNum(priceStr: string): number {
  return parseInt(priceStr, 10) || 0;
}

function getTierInfo(priceNum: number, service: AirportService) {
  if (priceNum <= 10) {
    return {
      tierLabel: '低门槛入门级（8–10元/月）',
      positioning: `${service.name}属于低门槛入门价位（${service.startingPrice}），主要面向轻量级网页浏览、文字资料检索与单人日用分流需求，适合希望以较低月度试错成本体验 ${service.lineType} 线路与 ${service.protocol} 协议的用户。`,
      budgetAdvice: `由于起步价格仅 ${service.startingPrice}，在预算有限或仅需备用线路的场景下，${service.name} 具备较低的初次尝试成本。对于轻度用户（每日仅查阅文档、检索技术资料或使用文本类 AI 工具），入门月付通常即可覆盖基本需求；但若涉及高频 4K 流媒体或大体积镜像拉取，则需在官网查看更高流量档位的单价与倍率设置。`,
      starterNote: `${service.name} 以 ${service.startingPrice} 作为入门门槛，在当前收录的 23 家品牌中处于第一梯队低价区间。入门档位一般适合先行测试本地宽带（电信、联通、移动）在晚高峰时段的握手响应，再决定是否升级更高流量配额。`
    };
  }
  if (priceNum <= 18) {
    return {
      tierLabel: '主流性价比档（15–18元/月）',
      positioning: `${service.name}定位于主流性价比区间（${service.startingPrice}），兼顾入门可及性与常规月度流量承载，适合需要日常稳定跨境访问、多端分流与流媒体基础解锁能力的个人用户。`,
      budgetAdvice: `${service.startingPrice} 的起步定位处于 23 家品牌的中游偏低水平。对于预算控制在每月 15–25 元之间的主力用户，建议优先按月购买基础套餐观察一到两周的晚高峰稳定性；若已有其他主用线路，也可将其作为备选分流通道，避免单点故障。`,
      starterNote: `相较于 8–10 元的极低价入门档，${service.name}（${service.startingPrice}）通常面向有一定连续使用需求的用户群体。选购时应重点核实该起步价对应的月度流量基数与节点倍率，防止“低价小流量”无法满足整月消耗。`
    };
  }
  if (priceNum <= 25) {
    return {
      tierLabel: '中高端进阶档（20–25元/月）',
      positioning: `${service.name}处于 20–25 元/月的进阶定价区间（${service.startingPrice}），在定价上明显高于低价引流型机场，通常面向对线路冗余、多地区落地或较高并发有明确预期、且愿意承担更高月费门槛的成熟用户。`,
      budgetAdvice: `在 ${service.startingPrice} 的起步价格下，${service.name} 并不以“最低价”作为核心卖点。预算较为充裕且希望减少频繁更换服务商折腾成本的用户，可先以单月周期试用；若预算严格受限，则可对比站内 8–15 元/月区间品牌后再作取舍。`,
      starterNote: `20–25 元/月档位的入门套餐往往要求用户对自身月度流量消耗有较清晰预估。开通前建议先核对官网标注的设备在线数限制与周期重置规则，避免购买后才发现超出终端数量需求。`
    };
  }
  return {
    tierLabel: '高门槛专业档（30元/月及以上）',
    positioning: `${service.name}起步价格为 ${service.startingPrice}，是当前收录的 23 家机场中月度门槛最高的档位之一，主要面向高预算、多设备协同或对特定专线链路有明确偏好的资深用户。`,
    budgetAdvice: `30 元/月的起步门槛已接近部分国际商业 VPN 长期折算月费水平。建议用户在下单前充分权衡自身对「应用层规则分流（机场）」与「全局审计加密（商业 VPN）」的真实需求，仅在明确需要 ${service.lineType} 架构且预算充足时考虑月付试测。`,
    starterNote: `高起步价并不自动等同于零故障或无限带宽。即便在 ${service.startingPrice} 档位，仍建议坚持先月付、后长期的谨慎原则，并在官网确认清楚流量倍率与售后工单响应时效。`
  };
}

function getLineInfo(lineType: string, name: string) {
  if (lineType.includes('内网专线') && lineType.includes('IEPL')) {
    return {
      summary: `${name} 在资料中标注为「${lineType}」，即结合国内骨干入口机房的内网调度与跨境 IEPL（国际以太网专线）二层传输通道。理论架构上，内网专线负责优化用户本地运营商到国内中转入口之间的第一跳质量，而 IEPL 负责跨境段绕开拥塞公网国际出口。`,
      caveat: `需要严格指出的是：品牌标注「${lineType}」仅代表其声称采用的传输拓扑方向，并不能直接推断 ${name} 的实际下载速率、ICMP/TCP 延迟数值、晚高峰丢包率或全年在线率。实际体验仍高度依赖其租用带宽总量、同时在线用户密度及上游机房调度策略。`
    };
  }
  if (lineType === 'IEPL') {
    return {
      summary: `${name} 标注的线路类型为「IEPL」（International Ethernet Private Line，国际以太网专线）。IEPL 属于二层点对点或专网透传架构，通常由国内具备 BGP 接入能力的入口机房直连至海外落地节点，旨在减少公网跨境路由跳数与晚高峰国际出口拥塞。`,
      caveat: `必须保持客观审慎：标注 IEPL 并不自动保证高速或高可用。如果服务端单节点超售严重、入口带宽不足或落地机房被目标流媒体风控，IEPL 线路同样会出现卡顿与延迟飙升。目前 VpnTop 尚未对 ${name} 进行独立长时间跑分，因此不能仅凭 IEPL 标签推断其实测表现。`
    };
  }
  if (lineType === 'IPLC专线') {
    return {
      summary: `${name} 标注的线路类型为「IPLC专线」（International Private Leased Circuit，国际私有租用线路）。IPLC 属于传统点对点物理/专用跨境电路形态，数据包在跨境段不经过常规公网路由交换，理论上具备更可控的路径稳定性。`,
      caveat: `尽管 IPLC 专线在架构上成本较高，但“标注 IPLC”与“实际流畅度”之间不能直接画等号。节点维护频率、后端服务器负载、本地宽带运营商与入口机房的互联质量都会显著影响最终体验。在缺乏第三方独立实测数据前，VpnTop 对 ${name} 的实际速度与在线率均保持“待核验”标注。`
    };
  }
  return {
    summary: `${name} 当前在收录资料中的线路类型标注为「未提供」，即品牌方未在公开基础参数中明确披露其跨境传输究竟采用公网中转（如直连/CN2/CMI）还是 IEPL/IPLC 专线架构。`,
    caveat: `在传输线路类型未明的情况下，用户更不应主观臆测其实际延迟或抗干扰能力。建议将其视为“线路信息待核验”的观察样本，若确有试用需求，务必选择最短付费周期（月付）并在本地网络环境中自行记录丢包与连通情况。`
  };
}

function getRankContext(service: AirportService): string {
  if (service.displayOrder === 1) {
    return `在本站 23 家机场品牌中，${service.name} 位于固定展示顺序第 1 位，同时也是本阶段的站内主推品牌。需要再次向读者说明：这一排序属于 VpnTop 站内固定展示规则，而非由第三方权威测速机构评定的“性能第一”。`;
  }
  if (service.displayOrder === 2) {
    return `${service.name} 在 VpnTop 固定展示顺序中位列第 2 位，属于头部固定展示位置。该序号仅用于站内页面结构与数据源索引，不构成对实际网速或稳定性的权威背书。`;
  }
  if (service.displayOrder >= 3 && service.displayOrder <= 6) {
    return `${service.name} 在 VpnTop 展示序列中处于第 3–6 位区间（当前固定为第 ${service.displayOrder} 位，建库时已完成一次性随机固化并写入 services.json，后续刷新或重新构建均不会变化）。`;
  }
  if (service.displayOrder === 7) {
    return `${service.name} 在 VpnTop 展示序列中固定位于第 7 位。该位置在数据层中永久锁定，便于读者在对比不同价位与线路时将其作为中段参考坐标。`;
  }
  return `${service.name} 在 VpnTop 展示序列中处于第 8–23 位区间（当前固定为第 ${service.displayOrder} 位）。该展示序号同样已在建库时固化保存，绝非根据主观好坏或实时测速动态排序的结果。`;
}

function getCouponAnalysis(service: AirportService): string {
  if (service.couponCode === '无') {
    return `优惠码方面，${service.name} 当前收录记录为「无」，即暂无公开可用的专属折扣码。用户在官网结算时通常直接按页面标价支付，建议优先关注其官网是否提供常规季付/年付自带折扣，但切勿为了折扣盲目拉长首次购买周期。`;
  }
  return `优惠码方面，${service.name} 当前提供专属优惠码「${service.couponCode}」。在官网注册或套餐结算页面输入该优惠码，通常可触发对应比例的立减或首单折扣（具体减免幅度及适用套餐范围以 ${service.name} 官网实时结算页面显示为准）。站内所有列表与档案卡片均已支持点击优惠码一键复制。`;
}

function getPeerLinks(service: AirportService): InternalLinkItem[] {
  const idx = ALL_SERVICES.findIndex((s) => s.id === service.id);
  const prev = ALL_SERVICES[(idx - 1 + ALL_SERVICES.length) % ALL_SERVICES.length];
  const next = ALL_SERVICES[(idx + 1) % ALL_SERVICES.length];

  return [
    {
      href: '/articles/iepl-vs-iplc-line-differences/',
      label: 'IEPL 与 IPLC 专线技术架构差异解析',
      context: '深入了解不同专线传输层的工程原理与局限性'
    },
    {
      href: '/articles/what-is-vless-protocol/',
      label: 'VLESS 协议工作原理与客户端配置要求',
      context: '掌握 VLESS 无状态传输头与 TLS/Reality 配合方式'
    },
    {
      href: '/articles/airport-traffic-multiplier-calculation/',
      label: '机场套餐流量倍率计算方法与避坑指南',
      context: '学会核算套餐账面流量与实际可用额度的换算关系'
    },
    {
      href: prev.profileUrl,
      label: `对比展示顺序相邻品牌：${prev.name}（${prev.startingPrice}）`,
      context: `查看 ${prev.name} 的线路参数与档案记录`
    },
    {
      href: next.reviewUrl,
      label: `延伸阅读：${next.name} 独立深度评测`,
      context: `横向参考 ${next.name} 的套餐定位与隐私核验说明`
    }
  ];
}

export function getBrandExtendedContent(service: AirportService): BrandExtendedContent {
  const priceNum = getPriceNum(service.startingPrice);
  const tier = getTierInfo(priceNum, service);
  const line = getLineInfo(service.lineType, service.name);
  const rankText = getRankContext(service);
  const couponText = getCouponAnalysis(service);
  const internalLinks = getPeerLinks(service);
  const registerType = service.url.includes('/#/register')
    ? '直接定位至官网注册页面（#/register）'
    : '跳转至官网引导页并自动携带邀请参数（#/?code=）';

  const faqs: BrandFaqItem[] = [
    {
      question: `${service.name} 是已经通过独立安全审计的商业 VPN 吗？`,
      answer: `不是。${service.name} 属于基于 ${service.protocol} 等代理协议的机场中转服务，与具备第三方无日志审计报告、采用 TUN 全局加密隧道的商业 VPN 属于完全不同的产品形态，不能将其等同为已核验商业 VPN 服务商。`
    },
    {
      question: `${service.name} 标注了「${service.lineType}」，是不是代表速度一定很快？`,
      answer: `不一定。线路标签仅反映品牌方声称使用的传输通道类型（${service.lineType}），无法直接代表其实际延迟、晚高峰吞吐或在线率。目前 VpnTop 暂无该品牌的独立测速数据，建议仅以月付小额套餐自行实测为准。`
    },
    {
      question: `使用 ${service.name} 的优惠码（${service.couponCode}）需要注意什么？`,
      answer:
        service.couponCode === '无'
          ? `${service.name} 当前未提供专属优惠码，结算时直接核对官网套餐实付金额即可。`
          : `可在官网结账前点击本页复制优惠码「${service.couponCode}」并粘贴验证，留意该优惠码是否仅限首单或特定周期套餐有效。`
    },
    {
      question: `${service.name} 的具体节点数量、同时在线设备上限和退款政策是多少？`,
      answer: `当前收录资料暂未包含这些运营细节，VpnTop 统一将其标记为「待核验」，不作任何主观编造。请在注册登录后于官网服务条款与套餐详情页核实最新规则。`
    }
  ];

  const reviewSections: ReviewSection[] = [
    {
      id: 'sec-1-intro',
      title: '1. 品牌介绍与站内定位',
      paragraphs: [
        `${service.name} 是 VpnTop Network Research 在 2027 阶段数据库中所收录的 23 家机场中转服务品牌之一。根据目前已完成核验的基础数据，${service.name} 的入门起步价格为 ${service.startingPrice}，传输线路标识为「${service.lineType}」，核心代理协议采用 ${service.protocol}。${rankText}`,
        `在 VpnTop 的内容分类体系中，我们始终坚持一条底线原则：不将任何机场节点服务模糊宣传为“已经核验的正规商业 VPN”。${service.name} 的核心能力面向应用层代理分流场景，适合在合规前提下解决特定跨境信息检索、开发资源访问或流媒体分流需求；而对于追求司法管辖区透明、RAM-Only 无盘服务器及第三方会计师事务所无日志审计的读者，仍应优先参考本站商业 VPN 专题集群。`,
        `从链接形态来看，${service.name} 的官方入口地址（${registerType}）已保留完整合作参数。本篇深度评测严格区分“已提供的品牌资料”、“官方公开信息”、“独立实测结果（当前暂无）”、“用户反馈（待核验）”以及“尚未验证的数据”，确保每一项判断都有据可查，绝不伪造任何测速数据或在线率百分比。`
      ]
    },
    {
      id: 'sec-2-pricing',
      title: '2. 基础套餐与价格结构分析',
      paragraphs: [
        `从已收录的资费基线来看，${service.name} 的月付起步价格为 ${service.startingPrice}，在站内属于「${tier.tierLabel}」。${tier.starterNote}`,
        `在评估机场套餐真实成本时，单纯盯着起步价格往往会产生误判，必须同步考察以下八个核心维度，其中凡是当前未公开核实的项目，VpnTop 均如实标记为「待核验」：第一，月付价格已明确为 ${service.startingPrice} 起步；第二，季度、半年及年度等长期套餐的折算单价目前标记为「待核验」；第三，入门套餐所包含的具体月度基础流量（例如 100GB 或 200GB）标记为「待核验」；第四，节点流量倍率（即不同区域或专线节点是否按 1x、2x 甚至更高倍率扣减流量）标记为「待核验」；第五，同时在线设备数量上限标记为「待核验」；第六，是否默认开启自动续费扣款及取消入口位置标记为「待核验」；第七，退款规则与 SLA 补偿机制标记为「待核验」。`,
        `${couponText} 建议所有首次接触 ${service.name} 的用户，在官网下单前先截屏保存当期套餐页面上的流量额度、重置周期及服务条款，避免日后因规则调整产生理解偏差。`
      ]
    },
    {
      id: 'sec-3-line',
      title: '3. 线路类型与传输架构分析',
      paragraphs: [
        `${line.summary}`,
        `${line.caveat}`,
        `对于普通读者而言，理解“线路名称”与“实际体验”的落差至关重要。一条优质的跨境链路需要同时满足三个条件：本地宽带到国内入口机房的抖动控制、跨境专线本身的物理带宽冗余、以及海外落地 IP 的纯净度与上游对接质量。任何一环出现短板，都会导致网页首字节响应（TTFB）变慢或视频缓冲卡顿。因此，在阅读 ${service.name} 的「${service.lineType}」参数时，请将其视为架构参考而非性能担保。`
      ]
    },
    {
      id: 'sec-4-vless',
      title: '4. VLESS 协议原理与客户端适配说明',
      paragraphs: [
        `${service.name} 采用的 ${service.protocol} 协议是目前新一代代理生态中使用最广泛的无状态传输协议之一。与早期需要额外进行对称加密校验的协议不同，VLESS 本身去除了冗余的加密封装头，转而依靠外层标准的 TLS 1.3 或 Reality 握手来提供传输层机密性与完整性保护。这一设计大幅降低了高并发场景下服务端与移动终端的 CPU 运算负担，使手机端在长时间挂机分流时能保持更低的发热与电量消耗。`,
        `在实际使用 ${service.name} 的 ${service.protocol} 节点时，客户端版本兼容是影响稳定性的常见隐性因素。Windows 平台推荐使用更新维护活跃的 v2rayN 或基于 Mihomo / Sing-box 内核的客户端；macOS 用户可选择 Clash Verge Rev、Sing-box 或 Surge；移动端则对应 Android 端的 v2rayNG / Clash Meta 以及 iOS 端的 Shadowrocket、Stash 等正规工具。若客户端内核版本过老，可能会在解析新式流控参数（如 XTLS Vision）或 Reality 公钥时直接报错无法握手。`,
        `此外，开启基于规则的分流（Rule Mode）比盲目使用全局代理更为稳妥：将国内常见域名与局域网段设为直连（DIRECT），仅将需要跨境访问的域名路由至 ${service.name} 节点，既能减少不必要的月度流量浪费，也能防止国内银行或支付应用触发异地风控。`
      ]
    },
    {
      id: 'sec-5-scenarios',
      title: '5. 适合的使用场景与人群画像',
      paragraphs: [
        `结合 ${service.name} 目前已知的 ${service.startingPrice} 起步定位与 ${service.lineType} / ${service.protocol} 技术标签，其主要适配场景集中在应用层分流代理需求：例如程序员日常检索境外开源文档与容器镜像、跨境电商运营者进行多区域店铺后台辅助查询、以及个人用户在电脑或手机上按规则访问海外学术或资讯网站。`,
        `反之，如果您的核心诉求属于“企业级零信任组网”、“严格受监管行业的跨境办公合规”或“需要提供给客户或审计方查阅的第三方无日志安全背书”，那么包括 ${service.name} 在内的任何机场中转服务都不应作为首选方案。这类场景应当回归标准的商业 VPN 或企业自建专线加密网关。`
      ]
    },
    {
      id: 'sec-6-budget',
      title: '6. 不同预算下的选型建议',
      paragraphs: [
        `${tier.budgetAdvice}`,
        `从更宏观的预算管理角度来看，VpnTop 建议将跨境网络工具的月度支出拆分为“主力测试预算”与“备用冗余预算”。对于像 ${service.name} 这样起步价为 ${service.startingPrice} 的服务，最稳健的做法是仅先投入一个自然月的费用进行本地实测——分别在工作日白天、晚间 20:00–23:00 黄金时段以及周末测试您最常访问的 3 至 5 个目标站点，记录真实延迟与稳定性后再决定是否续费或扩展至更高流量套餐。`
      ]
    },
    {
      id: 'sec-7-notes',
      title: '7. 套餐选择与日常使用注意事项',
      paragraphs: [
        `第一，务必核对“重置周期”是按自然月 1 号重置，还是按购买日起算每 30 天重置，以免在月底下单时误判可用天数。第二，关注订阅链接的更新频率与权限安全，切勿将包含个人账号 Token 的订阅 URL 随意分享至公共论坛或未知的在线订阅转换网站，防止流量被他人盗刷。`,
        `第三，留意官方客户端或通用开源客户端的端口安全设置。在公司内网或公共 Wi-Fi 环境下，请关闭代理客户端的“允许局域网连接（Allow LAN）”开关，避免同局域网内的其他设备直接扫描并占用您的本地代理端口。`
      ]
    },
    {
      id: 'sec-8-privacy',
      title: '8. 隐私保护与安全边界核验',
      paragraphs: [
        `根据 VpnTop 的真实评测披露原则，我们必须明确告知读者：关于 ${service.name} 的服务器无日志审计报告、运营主体注册地、数据库加密策略以及订阅面板历史安全记录，目前均属于「尚未验证的数据」。`,
        `基于零信任原则，在使用任何代理中转节点时，都应当在终端侧做好自我防护：始终通过 HTTPS 访问目标网站，确保端到端 TLS 加密不被中间人窥探；在浏览器中限制 WebRTC 暴露真实内网或公网 IP；在代理客户端内配置可信的 DoH（DNS over HTTPS）或 Fake-IP 模式，防止本地 ISP 截获明文 DNS 查询；同时避免在未开启双重认证（2FA）的情况下于陌生节点环境下登录高敏感金融账户。`
      ]
    },
    {
      id: 'sec-9-pros-cons',
      title: '9. 优势特征与客观限制总结',
      paragraphs: [
        `综合已掌握的参数来看，${service.name} 的主要已知特征在于：明确标注采用 ${service.protocol} 现代轻量代理协议，具备「${service.lineType}」架构定位，入门月付门槛为 ${service.startingPrice}${service.couponCode !== '无' ? `，且提供优惠码「${service.couponCode}」可供减免` : ''}，并在 VpnTop 档案库中具备固定展示位（第 ${service.displayOrder} 位）以便长期追踪。`,
        `与此同时，其客观限制同样清晰可见：第一，官网未提供经第三方独立安全机构背书的审计报告，隐私承诺无法交叉验证；第二，节点数量、晚高峰实际带宽上限、流量倍率表、设备并发数及退款细则等关键运行参数尚处于「待核验」状态；第三，VpnTop 尚未完成该品牌的独立长期测速采样，因此无法对其绝对速度作出任何承诺。`
      ]
    },
    {
      id: 'sec-10-faq',
      title: '10. 常见问题（Brand FAQ）',
      paragraphs: faqs.map((f) => `【问】${f.question} 【答】${f.answer}`)
    },
    {
      id: 'sec-11-summary',
      title: '11. 综合分析与最终建议',
      paragraphs: [
        `总体而言，${service.name} 是一款起步门槛为 ${service.startingPrice}、采用 ${service.protocol} 协议与「${service.lineType}」定位的机场中转服务。如果您认可应用层代理分流的工作方式，并且该价格区间符合您的月度预算，可以通过单月试用的方式在自身网络环境下验证其实际表现；如果您更看重可验证的法律合规与无日志审计，则建议转向本站的商业 VPN 专题寻找合适方案。`
      ]
    },
    {
      id: 'sec-12-disclosure',
      title: '12. 商业合作与信息真实性披露',
      paragraphs: [
        `本页面中指向 ${service.name} 官网的跳转按钮包含合作推广参数（已依法添加 rel="sponsored nofollow noopener noreferrer" 属性）。VpnTop 承诺：商业合作关系不会影响我们对“已核验资料”与“待核验空缺”的如实标注；本文展示序号（第 ${service.displayOrder} 位）为站内固定展示顺序，绝非第三方权威测速排名。`
      ]
    },
    {
      id: 'sec-13-links',
      title: '13. 相关内容延伸阅读',
      paragraphs: [
        `为帮助您更全面地评估 ${service.name} 及其所处的技术生态，建议结合下方站内专题研究与相邻品牌档案进行交叉比对。`
      ]
    }
  ];

  return {
    positioning: tier.positioning,
    tierLabel: tier.tierLabel,
    lineTechSummary: line.summary,
    lineExperienceCaveat: line.caveat,
    packageAnalysis: {
      monthly: `${service.startingPrice}（已核验入门月付起步价）`,
      longTerm: '季付 / 半年付 / 年付具体折扣与套餐内容：待核验（请以官网实时页面为准）',
      starter: tier.starterNote,
      usageNeeds: `${tier.tierLabel}通常对应个人日常分流、轻量资料检索或常规海外服务访问需求；重度高并发下载需在官网确认更高流量档位。`,
      multiplier: '节点倍率明细（如 0.5x / 1x / 2x）：待核验（下单前请务必在节点列表核实）',
      devices: '同时在线设备数量限制：待核验',
      autoRenew: '是否默认开启自动续费：待核验（建议优先使用手动单次支付方式）',
      refund: '退款规则与 SLA 补偿标准：待核验（建议首次仅购买最短月付周期）'
    },
    usageGuideSteps: [
      `通过官方入口注册账号并核对套餐页（如有优惠码「${service.couponCode}」请在结算前填写核验）。`,
      `在官网用户中心复制适用于您客户端（Mihomo / Sing-box / v2rayN / Shadowrocket）的 ${service.protocol} 订阅链接。`,
      `在本地客户端导入订阅后，校准系统时间并启用规则分流模式（Rule Mode），避免国内直连流量误走代理。`,
      `使用前先通过终端自检工具确认 DNS（建议 Fake-IP 或 DoH）与 WebRTC 无本地 IP 泄漏，并记录首周晚高峰连通表现。`
    ],
    faqs,
    internalLinks,
    reviewSections
  };
}
