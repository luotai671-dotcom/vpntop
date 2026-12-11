import { HOMEPAGE_SECTIONS, type HomepageSectionMeta, type SubsectionMeta } from './homepageSections';

export interface SubsectionArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface SubsectionArticleData {
  slug: string;
  title: string;
  description: string;
  searchIntent: string;
  sectionNumber: string;
  sectionTitle: string;
  cluster: 'vpn' | 'airport';
  publishedAt: string;
  sections: SubsectionArticleSection[];
  internalLinks: { href: string; label: string; note: string }[];
}

function buildVpnSubsectionBody(sec: HomepageSectionMeta, sub: SubsectionMeta, idx: number): SubsectionArticleSection[] {
  const peer = sec.subsections[(idx + 1) % 3];
  return [
    {
      id: 'knowledge',
      heading: `一、核心概念与背景解析：${sub.title}`,
      paragraphs: [
        `在现代跨境网络工程与个人隐私保护实践中，「${sub.searchIntent}」是技术用户与企业管理员高频关注的焦点。本节围绕「${sub.title}」展开系统剖析，帮助读者跳出营销宣传口径，从底层技术逻辑与可验证事实出发建立客观认知。`,
        `首先必须明确 VpnTop 的基础分类原则：标准商业 VPN（Virtual Private Network）运行于操作系统网络层或内核虚拟网卡层（TUN/TAP），核心使命是通过强加密隧道隐藏真实出口 IP、防范公共 Wi-Fi 中间人嗅探，并依托公开法人主体与第三方独立无日志审计建立制度信任；它与主要侧重应用层规则分流与跨境专线中转的机场代理服务属于两条完全不同的技术路线，两者不可混为一谈。`,
        `结合「${sec.title}」的整体研究脉络，${sub.description} 无论是评估商业 VPN 的加密协议栈、审核其隐私政策声明，还是在桌面与移动终端进行实际参数调试，都需要建立在可复现、可核验的工程标准之上，而非盲从网络上缺乏证据的主观排名。`
      ]
    },
    {
      id: 'analysis',
      heading: '二、技术原理与深度对比分析',
      paragraphs: [
        `从网络工程实现的角度看，围绕「${sub.title}」的评估至少涉及三个相互耦合的层面：协议加密层、服务端运行架构层以及终端系统集成层。在协议加密层，以 WireGuard 为代表的现代内核态协议采用 ChaCha20-Poly1305 与 Curve25519 等固定原语，代码审计面极小，移动漫游切换迅速；而 OpenVPN 依托成熟的 TLS 体系，在 TCP 443 端口穿透严格防火墙时仍具有不可替代的通用性。`,
        `在服务端运行架构层，真正具备高安全水准的商业 VPN 服务商普遍采用无硬盘纯内存（RAM-Only）服务器部署方案。每次服务器重启或断电时，运行镜像与临时会话状态会自动从易失性内存中彻底清除，从物理机制上杜绝了硬盘残留日志的可能性。此外，服务商是否定期委托 PwC、Deloitte、Cure53 等独立安全团队进行渗透测试与无日志专项审计，也是区分合规产品与普通代理的关键分水岭。`,
        `在终端系统集成层，桌面端（Windows / macOS）与移动端（iOS / Android）客户端必须正确处理默认路由接管、IPv6 双栈防逃逸以及 DNS 解析锁定。如果客户端未配置严格的断网保护（Kill Switch）或拆分隧道规则存在漏洞，即便后端加密强度再高，本地浏览器或系统后台进程仍可能通过本地运营商出口直接发出明文请求，造成真实 IP 暴露。`
      ]
    },
    {
      id: 'criteria',
      heading: '三、可落地的判断标准与实操检查步骤',
      paragraphs: [
        `为了方便读者在实际选型与日常运维中快速落地，VpnTop 建议按照以下五步核验流程对「${sub.searchIntent}」相关对象进行逐项检验：`,
        `第一步，核对公开主体与审计报告年份。访问服务商官网隐私页面，确认其注册司法管辖区是否位于强制数据留存地区之外，并查看最近 12–24 个月内是否公开发布过独立第三方审计摘要，而非仅凭一句“我们绝不记录日志”的口头承诺。`,
        `第二步，检验客户端透明度与协议支持。优先选择客户端源码开源或支持标准 WireGuard / OpenVPN 配置文件导出的服务，在 Windows 或 macOS 上核查安装包数字签名，确认支持手动切换加密协议与端口（如 UDP 与 TCP 443）。`,
        `第三步，执行终端防泄漏与断网测试。建立连接后，通过独立的 DNS 与 WebRTC 检测页面确认当前出口 DNS 归属地与隧道出口一致；随后模拟拔掉网线或禁用底层网卡，验证 Kill Switch 是否立即阻断所有本地明文流量。`,
        `第四步，评估资费周期与退款保障边界。国际商业 VPN 常以 1–2 年长周期套餐拉低月均单价，但首期优惠结束后的次年自动续费往往恢复高额原价。下单前务必记下取消自动续费的操作路径，并确认 30 天退款保障是否支持当前支付渠道（注意官网直购与 App Store 内购的退款流程差异）。`,
        `第五步，保持工具边界意识。即便使用了合规商业 VPN，也应同步在浏览器启用 HTTPS-Only 模式、收敛浏览器指纹，并为重要账号开启双因素认证（2FA），构建纵深防御体系。`
      ]
    },
    {
      id: 'scenarios',
      heading: '四、典型使用场景与适配边界',
      paragraphs: [
        `在真实世界中，「${sub.title}」所对应的方案主要服务于三类典型人群：第一类是经常在机场、酒店、咖啡馆等公共未加密 Wi-Fi 环境下办公的差旅人士，需要通过全设备 TUN 加密隧道防范同局域网 ARP 欺骗与流量劫持；第二类是跨国远程协作工程师或合规敏感型团队，需要可审计的无日志基础设施与稳定的多国固定出口策略；第三类是注重个人数字隐私、希望减少本地 ISP 对访问元数据记录的普通用户。`,
        `相反，如果您的主要诉求是针对特定地区的低延迟游戏加速、或者需要极其精细的国内外域名分流与按月轻量级流量消费（例如每月仅花费 8–20 元访问常规海外资料），那么标准商业 VPN 往往并非性价比最高的选择，此时更适合结合本站的[机场品牌档案](/airports/)与[机场交互对比工具](/airport-rankings/#interactive-comparison)评估应用层分流方案。`
      ]
    },
    {
      id: 'faq',
      heading: '五、常见问题解答（FAQ）',
      paragraphs: [
        `问：针对「${sub.searchIntent}」，普通用户最容易忽略的风险是什么？ 答：最容易忽略的是“重加密宣传、轻终端防泄漏”。许多用户只看服务商宣传多少位加密算法，却从未在自己电脑上关闭 WebRTC 真实 IP 暴露或禁用未受隧道保护的 IPv6 流量，导致保护形同虚设。`,
        `问：开源商业 VPN 客户端一定比闭源客户端更安全吗？ 答：开源代码允许独立安全研究员审计其是否存在后门或遥测采集，透明度显著更高；但普通用户仍需确保从官方发布渠道下载经过签名验证的二进制安装包，避免下载到被第三方篡改的编译版本。`,
        `问：下一步应该继续阅读站内哪些相关内容？ 答：建议继续浏览同板块的「${peer.title}」，或前往[客户端教程中心](/tutorials/)查看对应操作系统的分步配置指南。`
      ]
    },
    {
      id: 'summary',
      heading: '六、本节总结与行动建议',
      paragraphs: [
        `综上所述，围绕「${sub.title}」的理性决策应当遵循“先核验合规与审计证据、再测试本地协议与防泄漏表现、最后匹配合理订阅周期”的原则。VpnTop 坚持不做任何无依据的绝对速度承诺，建议您在充分理解商业 VPN 与机场代理边界的基础上，根据自身实际场景稳妥部署。`
      ]
    }
  ];
}

function buildAirportSubsectionBody(sec: HomepageSectionMeta, sub: SubsectionMeta, idx: number): SubsectionArticleSection[] {
  const peer = sec.subsections[(idx + 1) % 3];
  return [
    {
      id: 'knowledge',
      heading: `一、核心知识与研究背景：${sub.title}`,
      paragraphs: [
        `在 VpnTop 构建的机场内容集群中，「${sub.searchIntent}」是读者在选购、配置与排障过程中最常检索的核心议题之一。本小节围绕「${sub.title}」展开系统拆解，结合本站收录的 23 家机场固定数据档案，为读者提供可直接落地的技术参考与避坑准则。`,
        `在进入具体技术与选型细节前，必须再次重申 VpnTop 的内容边界声明：机场中转服务属于应用层代理分流工具（普遍采用 VLESS 协议并依托 IEPL/IPLC 专线或中转线路承载），它不等同于经过独立第三方无日志安全审计的商业 VPN 服务商。同时，本站展示的 1–23 号排序为固定展示顺序，绝非第三方权威测速机构的综合排名。`,
        `围绕「${sec.title}」的研究主线，${sub.description} 读者在阅读过程中应当学会区分“品牌方已提供的公开参数”（如起步价格、协议名称、优惠码、专线标识）与“尚未经过独立长周期验证的数据”（如真实节点数、晚高峰并发上限、全年在线率与退款执行情况）。`
      ]
    },
    {
      id: 'analysis',
      heading: '二、技术细节与市场现状深度分析',
      paragraphs: [
        `以 VpnTop 当前收录的 23 家机场样本为参照，所有 23 家品牌均已采用 VLESS 协议作为核心传输标准，起步价格分布在 8 元/月至 30 元/月之间（例如展示顺序第 1 位的闪电鼠与第 2 位的大佬云均为 8 元/月起步，第 7 位极连云为 18 元/月起步），线路标注则主要集中于 IEPL、IPLC 专线与内网专线+IEPL 架构。`,
        `然而，从工程实质来看，决定「${sub.title}」实际效果的关键往往隐藏在基础参数表之外的四个变量中：第一是本地宽带运营商（电信、联通、移动或校园网）到国内入口机房第一跳的互联质量；第二是服务商对单台专线入口的并发超售控制；第三是节点流量倍率（0.5x、1x、2x 等）对账面月流量的折算影响；第四是用户本地代理客户端的内核版本与分流规则配置准确度。`,
        `正因存在上述动态变量，任何不交代本地宽带前提、不展示采样时间段的“全网第一测速榜单”都不具备科学参考价值。真正理性的做法，是先利用基础参数缩小候选池，再通过最短单月周期在自身网络环境中进行连续观察与记录。`
      ]
    },
    {
      id: 'criteria',
      heading: '三、判断标准与可操作实施方法',
      paragraphs: [
        `针对「${sub.searchIntent}」这一实际需求，VpnTop 建议按以下四步标准化方法执行操作与核验：`,
        `第一步：使用数据源联动工具初筛。打开[23家品牌交互对比工具](/airport-rankings/#interactive-comparison)，按照预算上限（例如 10 元以下、11–18 元或 19–24 元）、线路标签与优惠码有无进行过滤，锁定 2–3 家候选品牌，并点击品牌名称进入其独立档案页核对“待核验”项目清单。`,
        `第二步：核对专属优惠码与付费周期。对于提供优惠码的品牌（如闪电鼠 sd88、大佬云 dly88、云界线 yjx888、榴莲云 ll88、环球梯 hq66、神行加速 sx0077、极连云 jly888 等），可在档案页点击一键复制优惠码并在官网结算页验证；首次购买务必坚持单月付费原则，切勿在未实测前冲动下单年付套餐。`,
        `第三步：部署正规开源客户端并启用规则分流。在桌面端选用 v2rayN、Clash Verge Rev 或 Sing-box，移动端选用 v2rayNG、Shadowrocket 或 Stash，导入订阅后将代理模式设为 Rule（规则分流），同步校准本地系统时间（误差控制在 30 秒内）并开启 DoH / Fake-IP DNS 解析。`,
        `第四步：建立个人实测台账。在连续两周的晚高峰（20:30–22:30）记录常用站点的首字节打开速度、面板实际扣减流量倍率以及异常公告响应情况，据此决定次月是否续费或切换备用线路。`
      ]
    },
    {
      id: 'scenarios',
      heading: '四、适用场景与风险提示',
      paragraphs: [
        `本节探讨的方法与工具组合，主要适用于需要精细化国内外域名分流、访问海外开源代码库与技术文档、处理跨境电商日常查询或观看海外流媒体的个人桌面与移动终端用户。通过合理配置 Rule-set 规则，可以让国内银行、支付、网盘与本地服务保持高速直连，仅将必要流量路由至代理节点。在跨平台协同场景下，桌面端建议结合本地 TUN 虚拟网卡与系统代理按需切换，移动端则需重点做好后台保活与蜂窝/Wi-Fi 切换时的路由重建，从而在续航与连通率之间取得平衡。`,
        `但需特别注意隐私与资金安全红线：切勿将包含个人账号 Token 的订阅链接分享给陌生人或上传至未知的第三方在线订阅转换网站；注册账号时务必使用独立别名邮箱与独立密码；同时不要在未经过独立审计的代理节点环境下免密或无双重认证（2FA）操作高敏感金融资产。此外，若您是在机场、酒店等不可信公共 Wi-Fi 下处理敏感办公通信，仍应优先选用具备防火墙级 Kill Switch 与第三方无日志审计的商业 VPN。`
      ]
    },
    {
      id: 'faq',
      heading: '五、常见问题解答（FAQ）',
      paragraphs: [
        `问：针对「${sub.searchIntent}」，为什么 VpnTop 强调不能仅凭 IEPL 或 IPLC 标签下结论？ 答：因为专线标签只代表跨境段的传输通道形式，无法反映服务商购买的物理带宽总量与同时在线人数比。超售严重的专线节点在晚高峰同样会出现丢包与卡顿，必须以本地实测为准。`,
        `问：如果遇到客户端导入订阅后全部节点超时怎么办？ 答：请优先检查设备系统时钟是否与网络时间同步、是否同时开启了多个代理软件或游戏加速器导致端口冲突，并参考[连接不稳定排查指南](/articles/airport-connection-troubleshooting/)逐项排除。`,
        `问：还可以参考本站哪些关联内容？ 答：建议进一步阅读同板块的「${peer.title}」，或前往[机场推荐30问FAQ中心](/faq/)查阅更多细粒度解答。`
      ]
    },
    {
      id: 'summary',
      heading: '六、总结与延伸阅读',
      paragraphs: [
        `围绕「${sub.title}」，核心结论可以归纳为：以真实需求定预算、以开源客户端与规则分流保体验、以单月试错控风险、以端到端 HTTPS 与账号隔离守底线。VpnTop 提供的 23 家品牌档案、深度评测与交互对比工具共用同一份固化数据源，欢迎结合自身网络环境理性参考。`
      ]
    }
  ];
}

const ARTICLE_MAP = new Map<string, SubsectionArticleData>();

for (const sec of HOMEPAGE_SECTIONS) {
  sec.subsections.forEach((sub, idx) => {
    const sections =
      sec.cluster === 'vpn'
        ? buildVpnSubsectionBody(sec, sub, idx)
        : buildAirportSubsectionBody(sec, sub, idx);

    const internalLinks =
      sec.cluster === 'vpn'
        ? [
            {
              href: sec.hubUrl,
              label: `返回所属专题：${sec.title.replace(/^\d+\.\s*/, '')}`,
              note: '查看该主题集群下的完整评估框架'
            },
            {
              href: sec.subsections[(idx + 1) % 3].url,
              label: sec.subsections[(idx + 1) % 3].title,
              note: '同板块关联小节延伸阅读'
            },
            {
              href: '/articles/vpn-vs-airport-architecture/',
              label: '商业VPN与机场中转服务的底层架构差异',
              note: '厘清全局加密隧道与分流代理的安全边界'
            },
            {
              href: '/tutorials/windows-vpn/',
              label: 'Windows 平台商业 VPN 配置教程',
              note: '查看桌面端安装与防泄漏实操步骤'
            }
          ]
        : [
            {
              href: sec.hubUrl,
              label: `返回所属专题：${sec.title.replace(/^\d+\.\s*/, '')}`,
              note: '浏览本集群完整资料与工具入口'
            },
            {
              href: sec.subsections[(idx + 1) % 3].url,
              label: sec.subsections[(idx + 1) % 3].title,
              note: '同板块下一关联研究小节'
            },
            {
              href: '/airport-rankings/#interactive-comparison',
              label: '23家机场品牌交互式筛选对比工具',
              note: '按价格、线路、协议与优惠码实时筛选'
            },
            {
              href: '/airports/shandianshu/',
              label: '主推品牌档案：闪电鼠（8元/月 · IEPL+内网专线）',
              note: '查看展示顺序第1位品牌的完整资料与优惠码'
            }
          ];

    ARTICLE_MAP.set(sub.slug, {
      slug: sub.slug,
      title: sub.title,
      description: sub.description,
      searchIntent: sub.searchIntent,
      sectionNumber: sec.number,
      sectionTitle: sec.title,
      cluster: sec.cluster,
      publishedAt: '2026-12-10',
      sections,
      internalLinks
    });
  });
}

export const ALL_SUBSECTION_ARTICLES: SubsectionArticleData[] = Array.from(ARTICLE_MAP.values());

export function getSubsectionArticle(slug: string): SubsectionArticleData | undefined {
  return ARTICLE_MAP.get(slug);
}
