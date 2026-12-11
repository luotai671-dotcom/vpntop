export interface SubsectionMeta {
  slug: string;
  title: string;
  description: string;
  searchIntent: string;
  url: string;
}

export interface HomepageSectionMeta {
  number: string;
  id: string;
  title: string;
  cluster: 'vpn' | 'airport';
  hubUrl: string;
  hubLabel: string;
  homeBody: string[];
  subsections: [SubsectionMeta, SubsectionMeta, SubsectionMeta];
}

export const HOMEPAGE_SECTIONS: HomepageSectionMeta[] = [
  {
    number: '01',
    id: 'sec-01-vpn-guide',
    title: '01. 2027 VPN推荐指南',
    cluster: 'vpn',
    hubUrl: '/vpn-recommend/',
    hubLabel: '进入VPN推荐专题',
    homeBody: [
      '商业 VPN 的核心价值在于通过操作系统级 TUN 虚拟网卡建立端到端加密隧道，配合第三方独立无日志审计与 RAM-Only 纯内存服务器架构，为跨国远程办公、公共 Wi-Fi 防嗅探与合规数据访问提供可验证的安全基线。',
      'VpnTop 在评估商业 VPN 时严格剥离机场代理服务，坚持以司法管辖区透明度、开源客户端审计状态及断网保护（Kill Switch）作为第一筛选门槛。'
    ],
    subsections: [
      {
        slug: '2027-vpn-audit-criteria',
        title: '2027 商业 VPN 独立安全审计与无日志验证标准',
        description: '解析 PwC、Deloitte 与 Cure53 等第三方审计报告的核验要点，识别真实无日志架构。',
        searchIntent: '2027 VPN推荐',
        url: '/topics/2027-vpn-audit-criteria/'
      },
      {
        slug: '2027-vpn-jurisdiction-guide',
        title: 'VPN 服务商司法管辖区与数据留存法规对比',
        description: '分析十四眼联盟以外的隐私友好管辖区对商业 VPN 数据合规的实际影响。',
        searchIntent: 'VPN隐私管辖区',
        url: '/topics/2027-vpn-jurisdiction-guide/'
      },
      {
        slug: '2027-vpn-remote-work-selection',
        title: '跨国远程办公与开发团队如何挑选商业 VPN',
        description: '针对海外办公、固定出口 IP 与多终端协同场景的商业 VPN 选型建议。',
        searchIntent: '远程办公VPN推荐',
        url: '/topics/2027-vpn-remote-work-selection/'
      }
    ]
  },
  {
    number: '02',
    id: 'sec-02-vpn-rankings',
    title: '02. VPN服务商排行榜',
    cluster: 'vpn',
    hubUrl: '/vpn-rankings/',
    hubLabel: '查看VPN排行榜',
    homeBody: [
      '不同于以晚高峰单线程下载速度为核心的机场代理榜单，商业 VPN 服务商排行榜更看重加密稳定性、独立安全审计连续性、全平台客户端成熟度与多协议冗余能力。',
      '本板块梳理商业 VPN 排名的权重分配逻辑，帮助读者看懂各类“年度最佳 VPN”榜单背后的真实评估指标，避免被单一营销评分误导。'
    ],
    subsections: [
      {
        slug: 'vpn-ranking-methodology',
        title: '商业 VPN 排行榜权重模型：安全审计与稳定性如何打分',
        description: '拆解商业 VPN 排名的五大核心指标与各维度权重分配逻辑。',
        searchIntent: 'VPN排行榜',
        url: '/topics/vpn-ranking-methodology/'
      },
      {
        slug: 'vpn-ram-only-infrastructure',
        title: '纯内存（RAM-Only）服务器架构在 VPN 榜单中的重要性',
        description: '解释无硬盘运行机制如何从物理层面消除会话日志留存风险。',
        searchIntent: 'RAM-Only VPN',
        url: '/topics/vpn-ram-only-infrastructure/'
      },
      {
        slug: 'vpn-multi-hop-vs-single-hop',
        title: '单跳加密隧道与双重 VPN（Multi-Hop）性能与隐私权衡',
        description: '分析双重加密节点在敏感场景与日常带宽消耗之间的取舍标准。',
        searchIntent: 'Multi-Hop VPN对比',
        url: '/topics/vpn-multi-hop-vs-single-hop/'
      }
    ]
  },
  {
    number: '03',
    id: 'sec-03-vpn-reviews',
    title: '03. VPN深度测评',
    cluster: 'vpn',
    hubUrl: '/vpn-reviews/',
    hubLabel: '进入VPN深度测评',
    homeBody: [
      '合格的 VPN 深度测评不应停留在“连接成功”和“打开网页”的表层体验，而必须深入检验客户端数字签名、TUN 驱动兼容性、Kill Switch 断网触发响应以及 IPv6/DNS 防泄漏表现。',
      'VpnTop 在 VPN 评测体系中坚持只陈述可复现的工程验证方法，拒绝使用伪造的测速柱状图或情绪化推荐话术。'
    ],
    subsections: [
      {
        slug: 'vpn-client-killswitch-testing',
        title: '商业 VPN 断网保护（Kill Switch）实战验证方法',
        description: '如何测试网络意外中断时 VPN 客户端是否真正阻断明文流量逃逸。',
        searchIntent: 'VPN评测',
        url: '/topics/vpn-client-killswitch-testing/'
      },
      {
        slug: 'vpn-open-source-client-audit',
        title: '开源 VPN 客户端与闭源客户端安全性对比测评',
        description: '分析代码开源、可复现构建与第三方渗透测试对终端安全的意义。',
        searchIntent: '开源VPN客户端',
        url: '/topics/vpn-open-source-client-audit/'
      },
      {
        slug: 'vpn-split-tunneling-review',
        title: '商业 VPN 拆分隧道（Split Tunneling）功能实测维度',
        description: '评估按应用或按子网分流在桌面端与 Android 端的稳定表现。',
        searchIntent: 'VPN分流功能评测',
        url: '/topics/vpn-split-tunneling-review/'
      }
    ]
  },
  {
    number: '04',
    id: 'sec-04-vpn-pricing',
    title: '04. VPN套餐与价格对比',
    cluster: 'vpn',
    hubUrl: '/pricing/',
    hubLabel: '查看价格对比',
    homeBody: [
      '国际商业 VPN 普遍采用“月付高单价 + 1–2 年长周期大幅折扣”的阶梯定价模式，且通常不限制月度总流量，而是通过同时在线设备数（如 5 台、10 台或不限设备）划分套餐权益。',
      '在对比价格时，必须留意首年优惠价与次年自动续费原价之间的落差，以及 30 天退款保障的实际触发条件。'
    ],
    subsections: [
      {
        slug: 'vpn-subscription-renewal-trap',
        title: '商业 VPN 首年低价与次年自动续费原价机制解析',
        description: '拆解国际 VPN 订阅账单中的首期折扣、续费涨价与取消自动扣费步骤。',
        searchIntent: 'VPN套餐价格对比',
        url: '/topics/vpn-subscription-renewal-trap/'
      },
      {
        slug: 'vpn-refund-guarantee-guide',
        title: '商业 VPN 30 天退款保障条款核验与申请流程',
        description: '如何识别 App Store 内购与官网直购在退款渠道上的差异。',
        searchIntent: 'VPN退款政策',
        url: '/topics/vpn-refund-guarantee-guide/'
      },
      {
        slug: 'vpn-device-limit-planning',
        title: '多设备家庭与工作室如何规划 VPN 并发授权数量',
        description: '对比单账号 5 设备、10 设备与路由器级部署的成本效率。',
        searchIntent: '多设备VPN套餐',
        url: '/topics/vpn-device-limit-planning/'
      }
    ]
  },
  {
    number: '05',
    id: 'sec-05-vpn-beginner',
    title: '05. VPN新手入门',
    cluster: 'vpn',
    hubUrl: '/tutorials/',
    hubLabel: '查看新手教程',
    homeBody: [
      '对于初次使用加密网络工具的读者，最容易混淆的概念包括“全局 VPN 与浏览器代理的区别”、“免费 VPN 的商业变现隐患”以及“系统网络权限弹窗授权”。',
      '本板块从零基础视角出发，帮新手建立正确的网络安全认知，避开高风险免费软件并顺利完成首次合规配置。'
    ],
    subsections: [
      {
        slug: 'vpn-vs-proxy-basics',
        title: '零基础入门：全局 VPN 隧道与 HTTP/SOCKS 代理的本质区别',
        description: '用通俗网络模型解释虚拟网卡全局加密与浏览器局部代理的差异。',
        searchIntent: 'VPN新手入门',
        url: '/topics/vpn-vs-proxy-basics/'
      },
      {
        slug: 'free-vpn-security-risks',
        title: '为什么不建议将不明来源的“免费 VPN”用于日常账号登录',
        description: '剖析免费 VPN 常见的流量转卖、广告注入与明文日志采集风险。',
        searchIntent: '免费VPN风险',
        url: '/topics/free-vpn-security-risks/'
      },
      {
        slug: 'vpn-first-setup-checklist',
        title: '首次安装商业 VPN 后的五项基础安全检查清单',
        description: '从验证出口 IP、启用断网保护到关闭不必要开机自启的完整流程。',
        searchIntent: 'VPN安装设置',
        url: '/topics/vpn-first-setup-checklist/'
      }
    ]
  },
  {
    number: '06',
    id: 'sec-06-vpn-protocols',
    title: '06. VPN协议技术研究',
    cluster: 'vpn',
    hubUrl: '/vpn-research/',
    hubLabel: '进入协议实验室',
    homeBody: [
      'VPN 协议决定了数据包如何被封装、加密、认证以及在复杂网络环境下如何保持连接韧性。主流标准涵盖 WireGuard、OpenVPN（UDP/TCP）、IKEv2/IPsec 以及各类私有混淆传输方案。',
      '理解协议层的加密套件与握手状态机，有助于用户在不同防火墙与运营商环境中快速选出最稳定的传输模式。'
    ],
    subsections: [
      {
        slug: 'vpn-protocol-comparison-matrix',
        title: 'WireGuard、OpenVPN 与 IKEv2 协议综合性能对比',
        description: '从密码学套件、移动漫游重连速度与穿透能力对比三大主流 VPN 协议。',
        searchIntent: 'VPN协议对比',
        url: '/topics/vpn-protocol-comparison-matrix/'
      },
      {
        slug: 'ikev2-mobile-roaming-analysis',
        title: 'IKEv2/IPsec 协议在移动端 Wi-Fi 与 5G 切换中的表现分析',
        description: '解析 MOBIKE 扩展如何实现移动设备跨基站不断连会话保持。',
        searchIntent: 'IKEv2协议特点',
        url: '/topics/ikev2-mobile-roaming-analysis/'
      },
      {
        slug: 'vpn-obfuscation-transport-overview',
        title: '深度包检测（DPI）环境下的 VPN 流量混淆原理科普',
        description: '探讨 TLS 隧道封装与混淆插件在受限网络中的基础工程思路。',
        searchIntent: 'VPN混淆协议',
        url: '/topics/vpn-obfuscation-transport-overview/'
      }
    ]
  },
  {
    number: '07',
    id: 'sec-07-wireguard',
    title: '07. WireGuard技术专题',
    cluster: 'vpn',
    hubUrl: '/vpn-research/',
    hubLabel: '阅读WireGuard研究',
    homeBody: [
      'WireGuard 凭借不足五千行核心代码、现代固定的加密原语（ChaCha20-Poly1305 与 Curve25519）以及 Linux 内核态原生支持，已成为新一代商业 VPN 的核心传输标准。',
      '本专题深入拆解 WireGuard 的静态密钥交换模型、无状态 UDP 漫游机制以及商业服务商在应对“静态内网 IP 隐私”时的双 NAT 优化方案。'
    ],
    subsections: [
      {
        slug: 'wireguard-cryptography-design',
        title: 'WireGuard 极简密码学与内核态高性能转发原理解析',
        description: '分析 Noise 协议框架与 ChaCha20 算法如何降低移动端功耗与握手延迟。',
        searchIntent: 'WireGuard原理',
        url: '/topics/wireguard-cryptography-design/'
      },
      {
        slug: 'wireguard-static-ip-privacy-fix',
        title: '商业 VPN 如何解决 WireGuard 默认静态虚拟 IP 的隐私隐患',
        description: '解析动态密钥轮换与临时内存 IP 分配架构的工程实现。',
        searchIntent: 'WireGuard隐私保护',
        url: '/topics/wireguard-static-ip-privacy-fix/'
      },
      {
        slug: 'wireguard-mtu-tuning-guide',
        title: 'WireGuard MTU 参数调优：解决部分网页加载卡死的实战方法',
        description: '针对 PPPoE 宽带与蜂窝网络 MTU 分片导致的连接异常提供计算与调试步骤。',
        searchIntent: 'WireGuard MTU设置',
        url: '/topics/wireguard-mtu-tuning-guide/'
      }
    ]
  },
  {
    number: '08',
    id: 'sec-08-openvpn',
    title: '08. OpenVPN技术专题',
    cluster: 'vpn',
    hubUrl: '/vpn-research/',
    hubLabel: '阅读OpenVPN研究',
    homeBody: [
      '尽管 WireGuard 增速迅猛，但经过二十余年实战检验的 OpenVPN 依然是商业 VPN 与企业网关中最具通用性的基础协议，尤其是其运行在 TCP 443 端口时与标准 HTTPS 极度相似的网络兼容能力。',
      '本专题对比 OpenVPN UDP 与 TCP 模式适用场景、DCO（Data Channel Offload）内核加速进展及证书密钥配置规范。'
    ],
    subsections: [
      {
        slug: 'openvpn-udp-vs-tcp-443',
        title: 'OpenVPN UDP 模式与 TCP 443 端口穿透场景对比',
        description: '分析严格企业防火墙下为何常需切换至 OpenVPN TCP 443 模式。',
        searchIntent: 'OpenVPN UDP与TCP区别',
        url: '/topics/openvpn-udp-vs-tcp-443/'
      },
      {
        slug: 'openvpn-dco-performance',
        title: 'OpenVPN DCO 内核数据通道卸载技术如何缩小与 WireGuard 的差距',
        description: '介绍 OpenVPN 2.6+ 内核态转发优化对千兆带宽吞吐的改善。',
        searchIntent: 'OpenVPN DCO加速',
        url: '/topics/openvpn-dco-performance/'
      },
      {
        slug: 'openvpn-ovpn-config-structure',
        title: '读懂 .ovpn 配置文件：CA 证书、tls-crypt 与路由指令详解',
        description: '拆解标准 OpenVPN 配置文件的关键指令与安全加固选项。',
        searchIntent: 'ovpn配置文件说明',
        url: '/topics/openvpn-ovpn-config-structure/'
      }
    ]
  },
  {
    number: '09',
    id: 'sec-09-vpn-speed',
    title: '09. VPN连接速度研究',
    cluster: 'vpn',
    hubUrl: '/vpn-research/',
    hubLabel: '查看速度研究方法',
    homeBody: [
      '影响 VPN 实际连接速率的因素远不止服务端带宽上限，本地宽带物理路由、BGP 互联跳数、加密算法硬件指令集加速（AES-NI / ARMv8 Crypto）以及客户端 MTU 分片都会带来显著差异。',
      '本板块提供科学可复现的速度测试方法，教用户准确识别带宽瓶颈究竟出在本地网络、传输协议还是远端出口。'
    ],
    subsections: [
      {
        slug: 'vpn-speed-test-methodology',
        title: 'VPN 连接速度如何科学测试：吞吐量、TTFB 与抖动指标详解',
        description: '建立排除本地缓存干扰的多时段客观测速记录方法。',
        searchIntent: 'VPN连接速度如何测试',
        url: '/topics/vpn-speed-test-methodology/'
      },
      {
        slug: 'vpn-bandwidth-overhead-factors',
        title: '为什么开启 VPN 后网速会下降：协议封装开销与路由绕路解析',
        description: '量化不同加密协议的报文头开销与跨洲物理光缆延迟基线。',
        searchIntent: 'VPN降速原因',
        url: '/topics/vpn-bandwidth-overhead-factors/'
      },
      {
        slug: 'vpn-server-distance-latency',
        title: '物理距离与路由跳数对 VPN 延迟的影响及节点就近选择策略',
        description: '解释为何“地理距离近”有时不如“BGP 互联直连”延迟更低。',
        searchIntent: 'VPN节点选择策略',
        url: '/topics/vpn-server-distance-latency/'
      }
    ]
  },
  {
    number: '10',
    id: 'sec-10-vpn-privacy',
    title: '10. VPN隐私与安全',
    cluster: 'vpn',
    hubUrl: '/privacy-security/',
    hubLabel: '进入隐私安全实验室',
    homeBody: [
      '开启加密隧道只是网络隐私保护的第一步。浏览器的 WebRTC 接口、操作系统的 IPv6 双栈优先策略以及本地明文 DNS 回退，都可能在不经意间暴露真实出口地址。',
      'VpnTop 隐私安全板块围绕终端防泄漏、威胁模型评估与账号隔离策略，提供可直接落地的检查与加固方案。'
    ],
    subsections: [
      {
        slug: 'vpn-privacy-policy-reading-guide',
        title: 'VPN 服务商隐私政策怎么看：识别“伪无日志”条款的关键字',
        description: '逐条拆解服务条款中关于连接时间戳、带宽统计与执法配合的隐藏表述。',
        searchIntent: 'VPN服务商隐私政策怎么看',
        url: '/topics/vpn-privacy-policy-reading-guide/'
      },
      {
        slug: 'vpn-dns-ipv6-leak-audit',
        title: 'IPv4/IPv6 双栈环境下的 DNS 泄漏检测与系统级修复方法',
        description: '实操排查本地宽带 IPv6 流量绕过 VPN 隧道直接访问目标站点的隐患。',
        searchIntent: 'VPN防泄漏设置',
        url: '/topics/vpn-dns-ipv6-leak-audit/'
      },
      {
        slug: 'vpn-threat-model-boundaries',
        title: '个人与企业终端威胁模型：VPN 能防什么，不能防什么',
        description: '厘清链路加密与浏览器指纹追踪、恶意软件及账号关联之间的防护边界。',
        searchIntent: 'VPN安全边界',
        url: '/topics/vpn-threat-model-boundaries/'
      }
    ]
  },
  {
    number: '11',
    id: 'sec-11-airport-rankings',
    title: '11. 2027机场推荐排行榜',
    cluster: 'airport',
    hubUrl: '/airport-rankings/',
    hubLabel: '查看完整机场排行榜',
    homeBody: [
      '本板块呈现 VpnTop 收录的 23 家机场中转服务固定展示序列。第 1 位为闪电鼠（主推品牌），第 2 位为大佬云，第 3–6 位与第 8–23 位在建库时完成一次性排列并固化写入 services.json，第 7 位固定为极连云。',
      '本站展示顺序绝不伪装为第三方权威测速排名，所有推广跳转链接均完整保留原始参数并依法标注商业披露属性。'
    ],
    subsections: [
      {
        slug: '2027-airport-display-order-explained',
        title: '2027 机场展示顺序公开说明与多维筛选使用指南',
        description: '解释 VpnTop 固定展示规则及如何利用交互工具筛选 23 家品牌。',
        searchIntent: '2027机场推荐',
        url: '/topics/2027-airport-display-order-explained/'
      },
      {
        slug: 'top-tier-starter-airports-overview',
        title: '8–15 元低门槛起步机场品牌参数横向对比（基于已核验资料）',
        description: '梳理闪电鼠、大佬云、榴莲云、环球梯等低起步价位品牌的公开参数差异。',
        searchIntent: '高性价比机场',
        url: '/topics/top-tier-starter-airports-overview/'
      },
      {
        slug: 'mid-tier-iplc-iepl-airports-overview',
        title: '18–30 元进阶档位机场品牌线路标识与优惠码汇总',
        description: '客观对比极连云、瞬云、灵动云、飞V、浪网等中高端起步价位的基础资料。',
        searchIntent: '稳定机场推荐',
        url: '/topics/mid-tier-iplc-iepl-airports-overview/'
      }
    ]
  },
  {
    number: '12',
    id: 'sec-12-airport-profiles',
    title: '12. 23家机场品牌档案',
    cluster: 'airport',
    hubUrl: '/airports/',
    hubLabel: '浏览23家品牌档案',
    homeBody: [
      'VpnTop 为全部 23 家收录品牌分别建立了独立档案页，统一从单一数据源 services.json 读取品牌名、展示顺序、起步价、线路、协议、优惠码与官方入口，确保首页、排行榜与档案页信息完全一致。',
      '每份档案均明确划分“已提供基础资料”与“待核验运行参数”，绝不凭空编造节点数量或在线率。'
    ],
    subsections: [
      {
        slug: 'airport-profile-data-standard',
        title: 'VpnTop 23 家机场品牌档案建库标准与字段核验规范',
        description: '说明品牌档案中起步价、线路标识、协议与待核验字段的收录原则。',
        searchIntent: '机场品牌对比',
        url: '/topics/airport-profile-data-standard/'
      },
      {
        slug: 'airport-coupon-verification-guide',
        title: '23 家机场专属优惠码汇总与结账核验注意事项',
        description: '整理 16 家带优惠码品牌的使用方式及无优惠码品牌的试算策略。',
        searchIntent: '机场优惠码汇总',
        url: '/topics/airport-coupon-verification-guide/'
      },
      {
        slug: 'airport-profile-to-review-workflow',
        title: '如何结合品牌档案与深度评测完成下单前自检',
        description: '指导读者沿着“排行榜 → 品牌档案 → 深度评测 → 官网核验”路径理性决策。',
        searchIntent: '机场选型流程',
        url: '/topics/airport-profile-to-review-workflow/'
      }
    ]
  },
  {
    number: '13',
    id: 'sec-13-airport-reviews',
    title: '13. 机场深度测评',
    cluster: 'airport',
    hubUrl: '/airport-recommend/',
    hubLabel: '查看机场测评集群',
    homeBody: [
      '每家收录品牌均配有超过 3,600 中文字符的独立深度评测，涵盖套餐价格结构、线路架构、VLESS 协议适配、适用场景、预算建议及商业合作披露。',
      '我们严格遵守“无实测证据不编造测速图”的原则，将所有未公开的服务器参数与反馈如实标注为待核验，帮助读者做出清醒判断。'
    ],
    subsections: [
      {
        slug: 'airport-review-13-dimensions',
        title: '一篇严谨的机场深度测评应该包含哪 13 个核验维度',
        description: '解读 VpnTop 深度测评框架如何兼顾技术客观性与商业披露透明度。',
        searchIntent: '机场深度测评',
        url: '/topics/airport-review-13-dimensions/'
      },
      {
        slug: 'airport-unverified-claims-redflags',
        title: '识别机场评测中的虚假宣传：伪造测速图与夸大在线率特征',
        description: '教读者分辨营销软文中的 P 图测速单与真实本地测试数据的差异。',
        searchIntent: '机场评测真伪辨别',
        url: '/topics/airport-unverified-claims-redflags/'
      },
      {
        slug: 'airport-multi-isp-testing-guide',
        title: '电信、联通、移动三网环境下如何自行复现代理线路评测结论',
        description: '提供不同宽带运营商晚高峰测试的实操对照方案。',
        searchIntent: '三网线路稳定性测试',
        url: '/topics/airport-multi-isp-testing-guide/'
      }
    ]
  },
  {
    number: '14',
    id: 'sec-14-airport-pricing',
    title: '14. 机场套餐价格对比',
    cluster: 'airport',
    hubUrl: '/pricing/',
    hubLabel: '进入价格对比表',
    homeBody: [
      '本站收录的 23 家机场月付起步价格覆盖 8 元/月至 30 元/月四个主要梯队（8–10 元入门档、15–18 元主流档、20–25 元进阶档、30 元高门槛档）。',
      '合理比价不能只看首页标价，必须同时结合节点流量倍率、重置周期、设备并发数与优惠码实际折扣率综合核算。'
    ],
    subsections: [
      {
        slug: 'airport-price-tiers-breakdown',
        title: '机场套餐价格如何对比：8 元、15 元与 25 元档位差异拆解',
        description: '结合 23 家品牌实际起步价格分析各价位段的典型定位与适用人群。',
        searchIntent: '机场套餐价格如何对比',
        url: '/topics/airport-price-tiers-breakdown/'
      },
      {
        slug: 'airport-reset-cycle-and-expiry',
        title: '自然月 1 号重置 vs 购买日周期重置：避免月末购入亏损流量',
        description: '详解两种流量重置机制对月度实际可用天数与单价的影响。',
        searchIntent: '机场流量重置规则',
        url: '/topics/airport-reset-cycle-and-expiry/'
      },
      {
        slug: 'airport-pay-as-you-go-vs-monthly',
        title: '按量不限时流量包与月付订阅套餐的成本拐点计算',
        description: '通过月均消耗 GB 数公式判断自己更适合按量计费还是包月方案。',
        searchIntent: '机场按量套餐对比',
        url: '/topics/airport-pay-as-you-go-vs-monthly/'
      }
    ]
  },
  {
    number: '15',
    id: 'sec-15-iepl-iplc',
    title: '15. IEPL与IPLC线路研究',
    cluster: 'airport',
    hubUrl: '/articles/iepl-vs-iplc-line-differences/',
    hubLabel: '阅读IEPL与IPLC专篇',
    homeBody: [
      '在 23 家收录品牌中，有 10 家标注 IEPL、1 家标注 IEPL+内网专线、1 家标注内网专线+IEPL、11 家标注 IPLC 专线，另有 1 家标注未提供。',
      'IEPL（国际以太网专线）与 IPLC（国际私有租用线路）均旨在绕开拥塞的公网国际出口，但专线标签不等于绝对高速，实际体验仍受总带宽与并发密度制约。'
    ],
    subsections: [
      {
        slug: 'iepl-layer2-architecture-deepdive',
        title: 'IEPL 国际以太网专线二层透传架构与多入口调度解析',
        description: '深入分析 IEPL 专线如何结合国内 BGP 入口改善跨省第一跳质量。',
        searchIntent: 'IEPL机场',
        url: '/topics/iepl-layer2-architecture-deepdive/'
      },
      {
        slug: 'iplc-point-to-point-features',
        title: 'IPLC 国际私有租用线路的物理隔离特性与成本局限',
        description: '解析点对点 IPLC 专线在低抖动传输与冗余切换上的工程特点。',
        searchIntent: 'IPLC机场',
        url: '/topics/iplc-point-to-point-features/'
      },
      {
        slug: 'intranet-relay-plus-iepl-model',
        title: '“内网专线 + IEPL”双段接力传输在非一线城市的意义',
        description: '探讨国内省际内网中转如何降低普通家庭宽带连接核心入口的丢包率。',
        searchIntent: '内网专线机场',
        url: '/topics/intranet-relay-plus-iepl-model/'
      }
    ]
  },
  {
    number: '16',
    id: 'sec-16-vless',
    title: '16. VLESS协议技术研究',
    cluster: 'airport',
    hubUrl: '/articles/what-is-vless-protocol/',
    hubLabel: '阅读VLESS专篇',
    homeBody: [
      'VLESS 协议是目前 VpnTop 收录的 23 家机场品牌共同采用的轻量级无状态代理传输协议，去除了冗余内层对称加密开销，依赖外层 TLS 1.3 或 Reality 握手保障安全性。',
      '本板块探讨 VLESS 在高并发转发、XTLS Vision 流控与多平台开源客户端内核上的技术细节。'
    ],
    subsections: [
      {
        slug: 'vless-stateless-header-design',
        title: 'VLESS 无状态协议头设计如何消除双重加密性能损耗',
        description: '对比 VMess 与 VLESS 在高吞吐与移动端省电表现上的架构差异。',
        searchIntent: 'VLESS协议是什么',
        url: '/topics/vless-stateless-header-design/'
      },
      {
        slug: 'vless-xtls-vision-reality',
        title: 'VLESS + XTLS Vision 与 Reality 握手防探测机制解析',
        description: '解释流控消除 TLS-in-TLS 特征及借用外部高信誉指纹的原理。',
        searchIntent: 'VLESS Reality原理',
        url: '/topics/vless-xtls-vision-reality/'
      },
      {
        slug: 'vless-client-core-compatibility',
        title: 'Xray-core、Sing-box 与 Mihomo 内核对 VLESS 参数支持差异',
        description: '避免因客户端内核老旧导致订阅节点导入后无法握手的兼容指南。',
        searchIntent: 'VLESS客户端支持',
        url: '/topics/vless-client-core-compatibility/'
      }
    ]
  },
  {
    number: '17',
    id: 'sec-17-multiplier',
    title: '17. 机场流量倍率研究',
    cluster: 'airport',
    hubUrl: '/articles/airport-traffic-multiplier-calculation/',
    hubLabel: '阅读倍率计算专篇',
    homeBody: [
      '机场节点的计费倍率（如 0.5x、1x、2x、3x）直接决定套餐标称流量与真实可用额度之间的换算比例。未看清倍率表就下单，是导致“月初买套餐、月中就耗尽”的首要原因。',
      '本板块教读者核算真实每 GB 成本，并通过客户端规则自动规避不必要的高倍率消耗。'
    ],
    subsections: [
      {
        slug: 'traffic-multiplier-real-cost',
        title: '机场流量倍率怎么算：200GB 套餐在 2x 与 0.5x 节点下的真实额度',
        description: '用具体公式与常见场景演示节点倍率对实际月度可用流量的影响。',
        searchIntent: '机场流量倍率怎么算',
        url: '/topics/traffic-multiplier-real-cost/'
      },
      {
        slug: 'why-premium-nodes-use-multipliers',
        title: '为什么部分专线或流媒体解锁节点会设置 1.5x–3x 倍率',
        description: '从上游带宽采购成本与负载平衡角度理解服务商倍率定价逻辑。',
        searchIntent: '机场节点倍率原因',
        url: '/topics/why-premium-nodes-use-multipliers/'
      },
      {
        slug: 'rule-based-routing-save-traffic',
        title: '利用客户端精细分流规则减少高倍率节点无效流量消耗',
        description: '实操配置策略组让大文件下载与日常浏览自动分流至不同倍率节点。',
        searchIntent: '分流省流量教程',
        url: '/topics/rule-based-routing-save-traffic/'
      }
    ]
  },
  {
    number: '18',
    id: 'sec-18-stability',
    title: '18. 机场连接稳定性排查',
    cluster: 'airport',
    hubUrl: '/articles/airport-connection-troubleshooting/',
    hubLabel: '阅读排查手册',
    homeBody: [
      '机场节点连接失败或速度骤降，并不总是服务端故障。本地系统时钟误差超过 30 秒、订阅长期未更新、DNS 缓存污染以及多个代理软件端口抢占，都是高频诱因。',
      '本板块提供标准化分步排查方法，帮助用户在几分钟内区分本地环境异常与上游线路波动。'
    ],
    subsections: [
      {
        slug: 'airport-tls-time-sync-fix',
        title: '机场连接失败如何排查：系统时钟偏移导致 TLS 握手超时修复',
        description: '详解 NTP 时间同步误差对 VLESS/TLS 节点的致命影响及一键修复方法。',
        searchIntent: '机场连接失败如何排查',
        url: '/topics/airport-tls-time-sync-fix/'
      },
      {
        slug: 'airport-subscription-update-errors',
        title: '订阅链接更新失败（403/404/超时）常见原因与备用获取策略',
        description: '处理本地运营商屏蔽订阅域名或套餐到期导致的拉取异常。',
        searchIntent: '机场订阅更新失败',
        url: '/topics/airport-subscription-update-errors/'
      },
      {
        slug: 'airport-port-conflict-and-tun',
        title: '系统代理端口冲突与 TUN 虚拟网卡驱动异常排查指南',
        description: '解决游戏加速器、浏览器插件与桌面代理客户端互相抢占路由的问题。',
        searchIntent: '代理端口冲突排查',
        url: '/topics/airport-port-conflict-and-tun/'
      }
    ]
  },
  {
    number: '19',
    id: 'sec-19-tutorials',
    title: '19. 机场客户端使用教程',
    cluster: 'airport',
    hubUrl: '/tutorials/',
    hubLabel: '进入客户端教程中心',
    homeBody: [
      'VpnTop 在第三阶段独立建立了覆盖 Windows、macOS、iOS、Android 及路由器环境的 9 篇完整客户端指南，包含 Clash、Shadowrocket（小火箭）、Clash Meta 与 v2rayNG 等主流工具。',
      '所有教程均严格对照真实操作逻辑编写，并配备原创拓扑与流程示意图，绝不使用虚构界面截图误导新手。'
    ],
    subsections: [
      {
        slug: 'client-selection-by-os',
        title: 'Windows、macOS、iOS 与 Android 客户端选型对照表',
        description: '根据操作习惯与协议支持度为不同系统匹配最稳妥的开源/正规客户端。',
        searchIntent: '机场客户端推荐',
        url: '/topics/client-selection-by-os/'
      },
      {
        slug: 'system-proxy-vs-tun-mode',
        title: '系统代理（System Proxy）与 TUN 模式深度对比及切换时机',
        description: '解释为何命令行工具、桌面应用与游戏流量必须开启 TUN 虚拟网卡。',
        searchIntent: 'Clash TUN模式教程',
        url: '/topics/system-proxy-vs-tun-mode/'
      },
      {
        slug: 'geosite-geoip-ruleset-maintenance',
        title: 'GeoSite 与 GeoIP 分流规则库更新维护与自定义直连清单',
        description: '保持规则库及时更新以确保国内网站直连与海外服务准确分流。',
        searchIntent: '分流规则配置教程',
        url: '/topics/geosite-geoip-ruleset-maintenance/'
      }
    ]
  },
  {
    number: '20',
    id: 'sec-20-faq',
    title: '20. 机场推荐常见问题FAQ',
    cluster: 'airport',
    hubUrl: '/faq/',
    hubLabel: '查看全部30问FAQ',
    homeBody: [
      '围绕新手选型、线路识别、订阅安全、退款维权与设备限制，VpnTop 专门整理了 30 个独立 FAQ 页面，每条问答均提供超过 300 中文字符的详尽解答而非一句话敷衍。',
      '本板块汇集最核心的高频疑问入口，协助读者快速扫清使用障碍并建立正确的安全边界意识。'
    ],
    subsections: [
      {
        slug: 'faq-beginner-buying-decisions',
        title: '新手购前必读：试错成本、月付原则与优惠码核验要点',
        description: '汇总首次购买机场服务前最易忽略的账单与条款核验细节。',
        searchIntent: '新手如何选择机场',
        url: '/topics/faq-beginner-buying-decisions/'
      },
      {
        slug: 'faq-subscription-and-account-safety',
        title: '订阅链接防泄漏、密码隔离与防自动续费安全指南',
        description: '保护个人订阅 Token 不被盗刷及避免账号凭证撞库风险。',
        searchIntent: '订阅链接安全',
        url: '/topics/faq-subscription-and-account-safety/'
      },
      {
        slug: 'faq-dispute-evidence-and-disclosure',
        title: '识别商业推广披露与服务异常时的凭证留存处理建议',
        description: '说明如何看懂站内商业合作标注以及保存订单截图应对争议。',
        searchIntent: '机场售后维权',
        url: '/topics/faq-dispute-evidence-and-disclosure/'
      }
    ]
  }
];
