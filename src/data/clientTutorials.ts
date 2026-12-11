export interface ClientTutorialSpec {
  slug: string;
  title: string;
  description: string;
  searchIntent: string;
  softwareName: string;
  platforms: string;
  cluster: 'vpn' | 'guide';
  protocolFocus: string;
  configFormat: string;
  installDetails: string;
  importSteps: string[];
  troubleshooting: string[];
  dnsSettings: string;
  securityNotes: string;
  figureSrc: string;
  figureStep: string;
  figureDesc: string;
  faqs: { q: string; a: string }[];
  internalLinks: { href: string; label: string; note: string }[];
}

export const CLIENT_TUTORIALS: ClientTutorialSpec[] = [
  {
    slug: 'windows-vpn',
    title: 'Windows VPN教程：标准商业 VPN 与 WireGuard 客户端安装配置指南',
    description: '详解 Windows 10/11 环境下商业 VPN 原生客户端与 WireGuard 官方客户端的安装、Kill Switch 开启与防泄漏设置。',
    searchIntent: 'Windows VPN教程',
    softwareName: '商业 VPN 原生客户端 / WireGuard for Windows',
    platforms: 'Windows 10 (64-bit) / Windows 11 (x64 & ARM64)',
    cluster: 'vpn',
    protocolFocus: 'WireGuard、OpenVPN (UDP/TCP)',
    configFormat: '.conf 隧道配置文件（含 PrivateKey、Address、DNS、Endpoint）或商业客户端账号登录',
    installDetails:
      '访问商业 VPN 服务商官方网站或 WireGuard 官方下载页获取经过微软 Authenticode 数字签名的 `.msi` 或 `.exe` 安装包。安装时需授予管理员权限以注册 Wintun 虚拟网卡驱动。安装完成后切勿同时保留多个不同厂商的虚拟网卡驱动处于激活状态，避免路由表冲突。',
    importSteps: [
      '打开商业 VPN 客户端并登录已订阅账号，或在 WireGuard 客户端点击左下角“从文件导入隧道”。',
      '在协议设置中优先选择 WireGuard（追求低延迟与高吞吐）或 OpenVPN TCP 443（应对严格企业防火墙）。',
      '开启客户端内置的“断网保护（Kill Switch）”与“局域网设备访问控制”选项。',
      '点击连接按钮，等待虚拟网卡分配内网隧道 IP 并确认状态栏显示已加密连接。'
    ],
    troubleshooting: [
      '若提示 Wintun 驱动加载失败：重启系统并临时检查本地杀毒软件或安全中心是否拦截了网络适配器驱动安装。',
      '若连接成功但无法打开网页：进入 Windows 网络适配器设置确认虚拟网卡 DNS 已被正确接管，或尝试将 WireGuard MTU 从默认 1420 调低至 1380 或 1280。',
      '若公司内网环境下 UDP 握手超时：在客户端设置中切换为 OpenVPN TCP 443 端口模式再重新握手。'
    ],
    dnsSettings:
      '在商业 VPN 客户端中确保启用“使用隧道内置加密 DNS”并开启“IPv6 泄漏防护”。若使用标准 WireGuard `.conf` 配置文件，应在 `[Interface]` 段显式指定可信 DNS（如服务商内网 DNS），防止 Windows 多宿主名称解析（SMHNR）向本地 ISP 网卡发送并行 DNS 查询。',
    securityNotes:
      '禁止从第三方下载站或网盘获取所谓“破解版/绿色版”商业 VPN 客户端；在公共 Wi-Fi 环境下务必保持 Kill Switch 处于全局阻断状态，确保隧道意外断开时浏览器不会回退至明文公网发送数据。',
    figureSrc: '/images/architecture-diagram.svg',
    figureStep: '步骤 2–4：协议确认与虚拟网卡隧道建立逻辑',
    figureDesc: '本图为 VpnTop 原创架构示意图，展示 Windows 终端通过 TUN 虚拟网卡建立全局加密隧道的逻辑边界，非特定商业软件界面截图。',
    faqs: [
      { q: 'Windows 11 开启商业 VPN 后局域网打印机连不上了怎么办？', a: '在客户端设置中勾选“允许局域网流量（Allow LAN）”或将 `192.168.x.x` 网段加入拆分隧道例外列表即可恢复内网设备互通。' },
      { q: '商业 VPN 客户端和机场 Clash 客户端可以同时打开吗？', a: '强烈不建议同时开启。两者都会修改系统路由表或接管默认网关，同时运行极易导致 DNS 死循环与全网断流。' }
    ],
    internalLinks: [
      { href: '/topics/vpn-client-killswitch-testing/', label: '商业 VPN 断网保护（Kill Switch）实战验证', note: '验证 Windows 断网阻断是否生效' },
      { href: '/topics/wireguard-mtu-tuning-guide/', label: 'WireGuard MTU 参数调优指南', note: '解决宽带分片导致的网页卡顿' },
      { href: '/tutorials/windows-clash/', label: 'Windows Clash 客户端配置教程', note: '了解应用层分流代理工具的操作差异' }
    ]
  },
  {
    slug: 'windows-clash',
    title: 'Windows Clash教程：基于 Mihomo 内核的订阅导入与规则分流实战',
    description: '手把手教学 Windows 平台 Clash 系（Mihomo 内核）客户端的安装、订阅链接导入、System Proxy 与 TUN 模式切换及常见问题排查。',
    searchIntent: 'Clash教程',
    softwareName: 'Clash Verge Rev / Mihomo Party（基于 Mihomo 开源内核）',
    platforms: 'Windows 10 / Windows 11 (x64 / ARM64)',
    cluster: 'guide',
    protocolFocus: 'VLESS、Trojan、Shadowsocks、Hysteria2',
    configFormat: 'YAML 订阅配置文件（包含 proxies、proxy-groups 与 rules 字段）',
    installDetails:
      '由于原版 Clash for Windows 已停止维护，Windows 平台目前建议前往 GitHub 开源仓库下载持续维护的 Mihomo 内核图形端（如 Clash Verge Rev）。安装时注意选择对应系统架构的 `.exe` 安装包，建议安装到纯英文路径以避免部分内核权限调用异常。',
    importSteps: [
      '在服务商控制台复制标准 Clash 订阅链接（注意保管个人 Token，切勿泄露）。',
      '打开客户端左侧“订阅（Profiles）”页面，将订阅 URL 粘贴至顶部输入框并点击“导入”。',
      '选中导入成功的配置文件，进入“代理（Proxies）”页面确认各节点与倍率名称正常显示，并将出站模式设为“规则（Rule）”。',
      '返回“设置（Settings）”开启“系统代理（System Proxy）”，如需接管终端命令行或游戏流量则额外开启“TUN 模式（需安装服务模式）”。'
    ],
    troubleshooting: [
      '订阅导入报 403/404 或网络超时：先校准 Windows 系统时钟误差在 30 秒内；若本地网络屏蔽订阅域名，可先开启备用节点或更换官网提供的备用订阅域名再点更新。',
      '开启系统代理后 Chrome 正常但命令行/Git 无法走代理：命令行工具默认不读取系统 HTTP 代理，需开启 TUN 模式或在终端设置 `http_proxy` 环境变量。',
      '退出软件后浏览器提示“代理服务器无响应”：非正常退出导致 Windows 系统代理开关未自动关闭，手动进入“设置 → 网络和 Internet → 代理”关闭手动代理即可。'
    ],
    dnsSettings:
      '在订阅配置或客户端覆写设置中，建议启用 `enhanced-mode: fake-ip` 并配置可信加密上游（如 DoH），同时在规则集开启 `geosite:cn` 直连与默认 DNS 防泄漏策略，防止本地 ISP 返回污染解析结果。',
    securityNotes:
      '关闭“允许局域网连接（Allow LAN）”开关以防公共网络下同网段设备扫描您的本地代理端口（如 7890）；切勿使用来源不明的在线订阅转换网站处理包含账号凭证的订阅 URL。',
    figureSrc: '/images/vless-handshake-flow.svg',
    figureStep: '步骤 2–4：订阅解析、VLESS 握手与规则分流逻辑',
    figureDesc: '本图为 VpnTop 原创协议与客户端适配示意图，对应 Windows 平台 Mihomo 内核处理 VLESS 节点与 Rule-set 分流的工作流程。',
    faqs: [
      { q: '为什么导入订阅后看到节点名字后面有 1x、2x 的标记？', a: '那是服务商设置的流量计费倍率。使用 2x 节点传输 1GB 数据会扣除 2GB 套餐流量，详细算法可阅读流量倍率专题。' },
      { q: 'System Proxy 和 TUN 模式有什么区别？', a: 'System Proxy 仅接管遵守系统代理设置的浏览器等应用；TUN 模式在系统层创建虚拟网卡，可接管几乎所有桌面程序与命令行流量。' }
    ],
    internalLinks: [
      { href: '/topics/system-proxy-vs-tun-mode/', label: '系统代理与 TUN 模式深度对比', note: '理解何时需要开启虚拟网卡服务' },
      { href: '/articles/airport-connection-troubleshooting/', label: '机场连接不稳定排查手册', note: '快速定位时钟、订阅与端口冲突问题' },
      { href: '/tutorials/clash-meta/', label: 'Clash Meta (Mihomo) 进阶规则教程', note: '掌握覆写脚本与策略组配置' }
    ]
  },
  {
    slug: 'macos-vpn',
    title: 'macOS VPN教程：Apple Silicon 与 Intel Mac 商业 VPN 与代理配置指南',
    description: '覆盖 macOS Sequoia/Sonoma 环境下的商业 VPN 原生应用、WireGuard 及开源代理客户端权限授权、网络扩展与防泄漏配置。',
    searchIntent: 'macOS VPN教程',
    softwareName: '商业 VPN 原生端 / WireGuard / Clash Verge Rev (macOS)',
    platforms: 'macOS 12+ (Apple Silicon M1–M4 及 Intel 芯片)',
    cluster: 'vpn',
    protocolFocus: 'WireGuard、IKEv2、OpenVPN、VLESS',
    configFormat: '`.dmg` 原生应用包、WireGuard `.conf` 或 YAML 订阅配置',
    installDetails:
      '从官网下载对应芯片架构（Universal 通用版或 arm64 版）的 `.dmg` 安装包并拖入“应用程序”文件夹。首次启动若涉及系统网络扩展（Network Extension）或 TUN 虚拟网卡，macOS 会在“系统设置 → 隐私与安全性”中弹出拦截提示，需手动点击“允许”并输入开机密码授权。',
    importSteps: [
      '完成应用拖放安装后，前往“系统设置 → 隐私与安全性”允许网络扩展或系统代理辅助程序运行。',
      '打开客户端登录商业 VPN 账号或导入标准配置文件/订阅链接。',
      '在顶部菜单栏图标中切换工作模式（商业 VPN 默认全局隧道；代理工具建议选规则分流 Rule）。',
      '连接后在终端执行基础出口检测或访问网页确认连通性与 DNS 解析一致性。'
    ],
    troubleshooting: [
      'macOS 更新系统后突然无法连接：大版本升级常重置网络扩展权限，前往“系统设置 → 网络 → VPN 与过滤条件”重新启用对应扩展开关即可。',
      '盒盖休眠唤醒后断网假死：在客户端开启“休眠唤醒自动重连”，或点击菜单栏图标断开重连一次以重建 utun 接口。',
      'iCloud 专用代理（Private Relay）冲突：若开启了 iCloud+ 专用代理，可能与第三方 VPN 路由产生冲突，建议二选一使用。'
    ],
    dnsSettings:
      'macOS 的 `mDNSResponder` 进程对多网卡 DNS 优先级较为敏感。在商业 VPN 中保持内置 DNS 接管与 IPv6 禁用；在代理客户端中启用 Fake-IP 或接管系统 DNS 为 `127.0.0.1` 加密解析端口。',
    securityNotes:
      '确保安装包具备有效 Apple Developer ID 公证（Notarization），避免在终端随便执行不明来源的 `sudo xattr -cr` 绕过 Gatekeeper 安全检查的指令。',
    figureSrc: '/images/client-troubleshooting-flow.svg',
    figureStep: '步骤 3–4：macOS 网络扩展与 DNS 状态排查流程',
    figureDesc: '本图为 VpnTop 原创排查流程图，展示 macOS 终端校准时间、更新配置、排查 DNS 与切换备用节点的标准逻辑。',
    faqs: [
      { q: 'Mac 上使用 Surge / Clash Verge Rev 后 AirDrop 隔空投送失效怎么办？', a: '隔空投送依赖本地 Wi-Fi 直连与 mDNS，确保客户端配置文件中已将 `*.local` 与局域网段设为直连即可。' },
      { q: 'Apple Silicon M 系列芯片运行客户端发热严重吗？', a: '使用原生 arm64 编译的 WireGuard 或 Mihomo 内核占用极低，日常挂机几乎无感；若发热明显请检查是否误用了 Intel 转译版客户端。' }
    ],
    internalLinks: [
      { href: '/tutorials/windows-vpn/', label: 'Windows 平台商业 VPN 配置教程', note: '对比桌面端双平台配置差异' },
      { href: '/articles/dns-webrtc-leak-prevention/', label: 'DNS 与 WebRTC 防泄漏指南', note: '完善 macOS Safari 与 Chrome 隐私设置' },
      { href: '/tutorials/ios-vpn/', label: 'iOS 平台 VPN 与代理配置教程', note: '实现苹果生态多设备协同' }
    ]
  },
  {
    slug: 'ios-vpn',
    title: 'iOS VPN教程：iPhone 与 iPad 系统级 VPN 配置及外区应用获取指南',
    description: '讲解 iPhone/iPad 在 iOS 17/18 环境下配置商业 VPN、WireGuard 与 NEVPNManager 网络扩展、省电策略及防断连设置。',
    searchIntent: 'iOS VPN教程',
    softwareName: '商业 VPN iOS 客户端 / WireGuard / Shadowrocket / Stash',
    platforms: 'iOS 15+ / iPadOS 15+',
    cluster: 'vpn',
    protocolFocus: 'WireGuard、IKEv2、VLESS',
    configFormat: 'App Store 原生应用登录、二维码扫描或标准订阅链接导入',
    installDetails:
      '在 iPhone 或 iPad 上，所有合法 VPN 与代理工具均需通过 Apple App Store 安装（部分应用需切换至非国区 Apple ID 下载）。首次开启连接时，iOS 系统会弹出“添加 VPN 配置”系统级授权框，必须点击“允许”并验证面容 ID（Face ID）或锁屏密码。',
    importSteps: [
      '打开已安装的正规 VPN 或代理应用，登录账号或通过扫码/粘贴导入订阅配置。',
      '当系统弹出“想要添加 VPN 配置”提示时点击“允许”并完成身份验证。',
      '在客户端内选择目标地区节点或开启“按需连接（Connect On Demand）”策略。',
      '观察手机右上角状态栏出现“VPN”标识后，打开 Safari 测试境外页面连通性。'
    ],
    troubleshooting: [
      'Wi-Fi 与 5G 切换时网页转圈：iOS 切换网络接口时旧隧道 Socket 未及时销毁，开启 WireGuard 或启用客户端的“按需连接/网络切换重置”即可明显改善。',
      '锁屏一段时间后连接自动断开：检查 iOS“低电量模式”是否限制了后台刷新，或在“设置 → 通用 → VPN 与设备管理”确认没有多个 VPN 配置互相抢占。',
      '提示无法添加 VPN 配置：确认手机未处于企业监管描述文件限制下，重启设备后再试。'
    ],
    dnsSettings:
      'iOS 系统允许 VPN 扩展接管全局 DNS。在商业 VPN 中直接启用内置防泄漏 DNS；在代理客户端中建议开启“本地 DNS 映射”与 `DoH` 上游，并避免同时开启 Safari 的第三方加密 DNS 冲突插件。',
    securityNotes:
      '切勿从网页弹窗安装来历不明的“企业级描述文件（MDM）”或测试版 TestFlight 未知包，防止设备被植入根证书监听 HTTPS 加密流量；切换外区 Apple ID 时仅登录 App Store，不要在系统“设置”顶部登录 iCloud。',
    figureSrc: '/images/iepl-iplc-topology.svg',
    figureStep: '步骤 1–4：iOS 移动终端接入加密链路与落地出口拓扑',
    figureDesc: '本图为 VpnTop 原创拓扑示意图，说明 iPhone/iPad 经过系统 VPN 扩展封装后接入跨境节点的数据流向，非 App 界面截图。',
    faqs: [
      { q: '为什么切换外区 Apple ID 下载应用时绝对不能登录 iCloud？', a: '在系统设置顶部登录他人共享的 Apple ID 可能导致设备被远程锁死（开启查找我的 iPhone），务必仅在 App Store 商店右上角头像处退出并切换账号。' },
      { q: 'iOS 上只能用一个 VPN 配置吗？', a: 'iOS 系统“VPN 与设备管理”中可保存多份配置，但同一时刻只能激活运行其中一个 VPN 扩展。' }
    ],
    internalLinks: [
      { href: '/tutorials/shadowrocket/', label: 'Shadowrocket 小火箭完整使用教程', note: '深入学习 iOS 主流代理工具规则配置' },
      { href: '/tutorials/macos-vpn/', label: 'macOS VPN 与代理配置指南', note: '同步配置 Mac 桌面端' },
      { href: '/articles/windows-mobile-client-guide/', label: '多平台客户端部署概览', note: '对比桌面端与移动端路由差异' }
    ]
  },
  {
    slug: 'shadowrocket',
    title: 'Shadowrocket小火箭教程：iOS 订阅导入、分流规则与 VLESS 节点配置详解',
    description: '全面介绍 iOS 平台 Shadowrocket（小火箭）的订阅更新、全局路由模式选择（配置/代理/直连）、延迟测试与常见报错处理。',
    searchIntent: 'Shadowrocket如何配置',
    softwareName: 'Shadowrocket（iOS 正版付费工具）',
    platforms: 'iPhone / iPad（iOS 12+）及 Apple Silicon Mac',
    cluster: 'guide',
    protocolFocus: 'VLESS、Trojan、Shadowsocks、WireGuard、Hysteria2',
    configFormat: '通用 Base64 / Clash / Sing-box 订阅链接或单节点二维码',
    installDetails:
      'Shadowrocket 为 Apple App Store 美区等海外区付费应用（由 Shadow Launch Technology Limited 开发）。请使用个人外区 Apple ID 购买正版下载，切勿使用网络上流传的未知共享账号登录设备 iCloud。',
    importSteps: [
      '从服务商后台复制“Shadowrocket / 通用订阅链接”。',
      '打开 Shadowrocket，点击右上角 `+` 号，类型选择 `Subscribe`，将订阅链接粘贴至 `URL` 栏并填写备注后点击“完成”。',
      '返回首页即可看到订阅拉取的所有节点；在“全局路由（Global Routing）”中务必选择“配置（Config）”以启用规则分流，而非“代理（Proxy）”全局模式。',
      '点击任意一个节点，打开顶部总开关（首次需授权 iOS 添加 VPN 配置），随后点击“连通性测试”确认各节点响应状态。'
    ],
    troubleshooting: [
      '订阅添加后节点列表为空：检查是否复制了错误的格式链接，或当前本地网络拦截了订阅域名，可先在“设置 → 订阅”中关闭或开启代理尝试拉取。',
      '国内微信、支付宝打开变慢：说明“全局路由”误选成了“代理（Proxy）”，切回“配置（Config）”并更新一次默认规则文件即可。',
      '连通性测试全部显示超时（Timeout）：检查 iPhone 系统时间是否开启自动同步，或确认所选服务商套餐是否已到期/超流量。'
    ],
    dnsSettings:
      '在 Shadowrocket 底部“配置”页签中，进入当前使用的 `.conf` 配置文件，确保 `[General]` 下的 `dns-server` 设置了可信加密 DNS（或使用系统默认配合分流），在“设置 → 隧道”中可按需启用 IPv6 拦截以防止本地 IPv6 泄漏。',
    securityNotes:
      '在“设置 → 订阅”中建议开启“打开时更新”但保持关闭“允许局域网代理共享”（除非明确需要为同一 Wi-Fi 下其他设备提供 HTTP 代理）。切勿随意导入来源不明的第三方重写（Rewrite）与 MITM HTTPS 解密脚本，防止敏感网页流量被中间人窃取。',
    figureSrc: '/images/vless-handshake-flow.svg',
    figureStep: '步骤 2–4：VLESS 节点导入与规则分流模式',
    figureDesc: '本图为 VpnTop 原创协议适配示意图，对应 Shadowrocket 解析 VLESS 节点并按“配置（Config）”模式分流的底层逻辑。',
    faqs: [
      { q: 'Shadowrocket 的“配置（Config）”和“代理（Proxy）”有什么区别？', a: '“配置”模式根据规则列表让国内网站直连、海外网站走代理，兼顾速度与省流量；“代理”模式则强制所有流量都经由节点转发，容易导致国内应用变慢。' },
      { q: '小火箭如何一键测速并自动选择最快节点？', a: '在首页点击“连通性测试”即可查看各节点 HTTPS 握手耗时；还可在“全局路由”或策略组中选择 `url-test` 自动测速分组。' }
    ],
    internalLinks: [
      { href: '/tutorials/ios-vpn/', label: 'iOS VPN 系统权限与安全获取指南', note: '避免外区账号切换风险' },
      { href: '/articles/airport-traffic-multiplier-calculation/', label: '机场流量倍率计算方法', note: '看懂小火箭节点名称中的倍率标识' },
      { href: '/articles/what-is-vless-protocol/', label: 'VLESS 协议原理解析', note: '理解小火箭支持的新一代无状态协议' }
    ]
  },
  {
    slug: 'android-vpn',
    title: 'Android VPN教程：安卓手机商业 VPN 配置、分应用代理与后台保活指南',
    description: '详述 Android 11–15 系统下商业 VPN 与 WireGuard 客户端安装、分应用绕过（App Bypass）与防止系统杀后台设置。',
    searchIntent: 'Android VPN教程',
    softwareName: '商业 VPN Android 官方 APK / WireGuard for Android',
    platforms: 'Android 9.0 及以上（手机、平板与 Android TV）',
    cluster: 'vpn',
    protocolFocus: 'WireGuard、OpenVPN、IKEv2',
    configFormat: 'Google Play / 官网数字签名 APK、WireGuard `.conf` 或扫码导入',
    installDetails:
      '优先通过 Google Play Store 或商业 VPN 服务商官网下载官方 APK 安装包（核对 SHA-256 校验值或开发商签名）。Android 系统原生内置 `VpnService` 接口，连接时需在系统弹窗中点击“确定”授权创建 VPN 连接。',
    importSteps: [
      '安装并打开商业 VPN 或 WireGuard 官方应用，完成账号登录或导入 `.conf` 配置文件。',
      '点击连接开关并在系统弹窗中授权“网络连接请求”。',
      '在设置中开启“始终开启的 VPN（Always-on VPN）”及“阻断未通过 VPN 的连接”（即系统级 Kill Switch）。',
      '按需在客户端内配置“分应用代理（Split Tunneling）”，将国内银行与网约车应用排除在加密隧道之外。'
    ],
    troubleshooting: [
      '锁屏几分钟后 VPN 图标消失断开：国产定制安卓系统（MIUI/HyperOS、ColorOS、OriginOS）省电策略激进，需在系统“应用管理 → 省电策略”中设为“无限制”，并在最近任务界面锁定该应用卡片。',
      '开启“阻断未通过 VPN 的连接”后无法连接节点本身：部分系统在阻断模式下要求先连接 VPN 再开启阻断，或确认客户端自身已被排除在拦截之外。',
      '移动数据下正常但公司 Wi-Fi 无法握手：切换至 OpenVPN TCP 443 模式测试穿透。'
    ],
    dnsSettings:
      'Android 9+ 系统支持在“设置 → 网络和互联网 → 私人 DNS”中配置全局 DoT。使用 VPN 或代理时，若客户端已接管隧道内加密 DNS，建议将系统“私人 DNS”保持为“关闭”或“自动”，以免与隧道内置 DNS 产生双重解析冲突。',
    securityNotes:
      '切勿安装来历不明的修改版 APK（尤其是请求通讯录、短信、无障碍辅助权限的可疑软件）；正规 VPN 客户端通常只需要网络与后台保活权限，绝不需要读取您的短信或相册。',
    figureSrc: '/images/client-troubleshooting-flow.svg',
    figureStep: '步骤 1–4：Android 后台保活与网络切换排查路径',
    figureDesc: '本图为 VpnTop 原创排查流程图，对应 Android 设备校准时间、检查 DNS 冲突及切换节点的操作逻辑。',
    faqs: [
      { q: 'Android 系统自带的“始终开启的 VPN”安全吗？', a: '非常实用。它是 Android 原生系统级防泄漏机制，配合“阻断未通过 VPN 的连接”可防止隧道意外中断时的明文流量逃逸。' },
      { q: '为什么开启分应用代理把国内 App 排除后，手机续航明显变长了？', a: '因为大量国内短视频、社交和地图应用不再经过加解密封包与绕路转发，显著降低了手机基带与 CPU 唤醒功耗。' }
    ],
    internalLinks: [
      { href: '/tutorials/v2rayng/', label: 'v2rayNG 安卓配置完整教程', note: '学习开源 VLESS 安卓客户端实操' },
      { href: '/tutorials/clash-meta/', label: 'Clash Meta 安卓与桌面端规则教程', note: '掌握 Mihomo 内核分流技巧' },
      { href: '/articles/dns-webrtc-leak-prevention/', label: '移动端 DNS 防泄漏排查', note: '避免私人 DNS 冲突引发断网' }
    ]
  },
  {
    slug: 'clash-meta',
    title: 'Clash Meta教程：Mihomo 内核客户端安装、VLESS 支持与规则覆写指南',
    description: '深入讲解 Clash Meta（现更名 Mihomo）在 Windows/macOS/Android 平台对 VLESS/Reality 的支持、配置文件覆写与策略组调优。',
    searchIntent: 'Clash Meta教程',
    softwareName: 'Clash Meta for Android / Clash Verge Rev / Mihomo Party',
    platforms: 'Windows / macOS / Linux / Android',
    cluster: 'guide',
    protocolFocus: 'VLESS (XTLS Vision / Reality)、Hysteria2、Trojan、Shadowsocks',
    configFormat: 'YAML 配置文件（支持 `geoip.metadb`、`geosite.dat` 与 Rule-Providers）',
    installDetails:
      '由于原版 Clash 内核不支持 VLESS 与 Reality 等新一代传输特性，社区在 Clash.Meta（现已更名为 Mihomo）基础上延续了开源生态。请务必从各图形端（如桌面端 Clash Verge Rev、安卓端 Clash Meta for Android）的官方开源发布页获取最新安装包。安装完成后建议进入内核设置确认当前内核版本，确保其完整支持最新发布的规则集语法、加密指纹与流控选项。',
    importSteps: [
      '安装基于 Mihomo 内核的客户端并确认内核版本处于最新稳定版。',
      '复制服务商提供的 Clash/Meta 专用订阅链接，在“配置/订阅”页点击导入并开启定期自动更新。',
      '如需增强规则精度，可在“订阅覆写（Merge/Script）”中添加自定义直连域名或屏蔽广告规则。',
      '开启代理开关，在“代理”页选择 `Rule` 模式并切换至目标区域节点或自动测速策略组。'
    ],
    troubleshooting: [
      '部分老旧教程里的节点无法导入：核实服务商下发的订阅是否使用了规范的 Mihomo 字段（如 `client-fingerprint`、`reality-opts`），若是旧版客户端内核则需升级客户端。',
      '规则库下载失败导致启动报错：若首次启动拉取 `GeoIP.dat` 或 `GeoSite.dat` 超时，可手动在设置中开启“使用系统代理更新规则”或导入离线规则包。',
      'Android 端切网后延迟异常：开启设置中的“绕过中国大陆 IP”与“保持后台服务”。'
    ],
    dnsSettings:
      'Mihomo 内核拥有强大的内置 DNS 分流引擎，推荐配置 `enhanced-mode: fake-ip` 并将 `default-nameserver` 设为可靠基础解析器、`nameserver` 与 `fallback` 分别指向国内直连 DoH 与海外加密 DoH，实现国内外域名毫秒级无污染分流。',
    securityNotes:
      '在使用“全局 JavaScript 覆写脚本”时，仅使用自己看得懂的轻量规则追加脚本，不要盲目运行来源不明的复杂外部脚本；同时保持客户端仅监听本地回环地址 `127.0.0.1`。',
    figureSrc: '/images/vless-handshake-flow.svg',
    figureStep: '步骤 2–3：Mihomo 内核对 VLESS 与 Reality 协议的完整适配',
    figureDesc: '本图为 VpnTop 原创协议示意图，说明 Mihomo 内核在协议层、TLS/Reality 层与多平台客户端中的协同方式。',
    faqs: [
      { q: 'Clash Meta 和原版 Clash 有什么关系？', a: 'Clash Meta（现称 Mihomo）是开源社区在 Clash 基础上深度扩展的活跃分支内核，完整兼容原版规则语法并新增了 VLESS、Reality、Hysteria2 等现代协议支持。' },
      { q: 'Rule-Providers 外部规则集有什么好处？', a: '它支持按小时或按天自动增量更新最新域名分流表，无需服务商每次修改订阅文件即可保持分流准确度。' }
    ],
    internalLinks: [
      { href: '/tutorials/windows-clash/', label: 'Windows Clash 桌面端入门教程', note: '从零完成桌面端订阅导入' },
      { href: '/topics/geosite-geoip-ruleset-maintenance/', label: 'GeoSite 与 GeoIP 规则库维护', note: '保持分流规则长期准确' },
      { href: '/articles/what-is-vless-protocol/', label: 'VLESS 协议技术详解', note: '理解为何需要 Mihomo 内核支持' }
    ]
  },
  {
    slug: 'v2rayng',
    title: 'v2rayNG教程：Android 开源轻量级 VLESS 客户端安装、路由分流与排障',
    description: '详述 Android 平台经典开源客户端 v2rayNG（基于 Xray-core）的安装、订阅导入、绕过大陆地址路由设置及常见报错解决。',
    searchIntent: 'v2rayNG教程',
    softwareName: 'v2rayNG（开源 Xray-core Android 客户端）',
    platforms: 'Android 6.0+（ARM64 / ARMv7 / x86_64）',
    cluster: 'guide',
    protocolFocus: 'VLESS (XTLS Vision / Reality)、VMess、Trojan、Shadowsocks',
    configFormat: '通用 Base64 订阅链接、`vless://` 单节点分享链接或二维码',
    installDetails:
      'v2rayNG 是 Android 平台上历史悠久且轻量化程度极高的开源代理客户端，底层直接集成最新 Xray-core 内核，对 VLESS 协议拥有原生级最佳支持。建议从其官方 GitHub Releases 下载对应手机 CPU 架构（主流手机均为 `arm64-v8a`）或通用 `universal` APK 安装。',
    importSteps: [
      '打开 v2rayNG，点击左上角菜单进入“订阅分组设置”，点击右上角 `+` 号新建分组。',
      '填写备注名称，将服务商提供的通用/V2Ray 订阅链接粘贴到“地址（Url）”栏并保存。',
      '返回主界面，点击右上角三点菜单选择“更新订阅”，加载全部节点列表。',
      '在左上角“设置 → 路由设置 → 预定义规则”中选择“绕过局域网及大陆地址”，随后返回首页选中一个节点，点击底部右下角启动按钮连接。'
    ],
    troubleshooting: [
      '真连接测试（Real Ping）显示 `-1` 或超时：首先核实手机系统时间是否自动同步；其次确认订阅内节点是否已过期；若刚更新系统或从旧版升级，尝试在设置中开启“启用分片”或升级至最新 v2rayNG 版本。',
      '更新订阅失败：确认复制的是通用订阅而非 Clash 专用 YAML 订阅；若官网订阅域名被本地宽带阻断，可先开启可用节点后再执行更新。',
      '打开国内软件变慢：检查路由设置是否误选成了“全局（All）”，改回“绕过局域网及大陆地址”即可。'
    ],
    dnsSettings:
      '在 v2rayNG“设置”中可开启“启用本地 DNS（Enable Local DNS）”与“启用虚拟 DNS（FakeDNS）”，并将远程 DNS 保持为加密 DoH 或安全解析地址，以杜绝移动网络下的 DNS 抢答污染。',
    securityNotes:
      '由于 v2rayNG 在开源社区知名度高，网络上存在大量仿冒网站捆绑恶意 APK。务必核对安装包签名与官方 GitHub 仓库来源；日常使用时配合“分应用代理”白名单/黑名单排除敏感支付应用。',
    figureSrc: '/images/vless-handshake-flow.svg',
    figureStep: '步骤 2–4：Xray-core 原生驱动 VLESS 协议握手流程',
    figureDesc: '本图为 VpnTop 原创协议示意图，展示 v2rayNG 调用 Xray-core 内核建立 VLESS + TLS/Reality 加密通道的核心逻辑。',
    faqs: [
      { q: 'v2rayNG 和 Clash Meta for Android 该选哪一个？', a: '如果您只需要轻量级、省电且原生支持 VLESS 的“一键开关 + 绕过大陆”体验，选 v2rayNG；如果您需要精细的按域名策略组和流媒体自动分流，选 Clash Meta。' },
      { q: 'v2rayNG 列表里的“真连接测试”和“Ping 测试”有什么区别？', a: '真连接测试会实际通过代理节点向目标测试网址发起 TLS/HTTP 握手，数值直接反映节点当前是否可用；普通测试仅测本地到入口的延迟。' }
    ],
    internalLinks: [
      { href: '/tutorials/android-vpn/', label: 'Android VPN 系统级保活与权限指南', note: '解决国产安卓系统杀后台问题' },
      { href: '/articles/what-is-vless-protocol/', label: 'VLESS 协议工作原理解析', note: '了解 Xray-core 与 VLESS 的原生适配优势' },
      { href: '/airports/', label: '查看23家支持VLESS协议的机场档案', note: '挑选适合 v2rayNG 导入的服务' }
    ]
  },
  {
    slug: 'router-vpn',
    title: '路由器VPN教程：OpenWrt、Merlin 梅林固件全屋网关部署与性能规划',
    description: '解析家用硬路由、软路由（OpenWrt / Asus Merlin）部署 WireGuard 商业 VPN 或代理网关的硬件选型、分流逻辑与排障指南。',
    searchIntent: '路由器VPN教程',
    softwareName: 'OpenWrt (PassWall / OpenClash / WireGuard) / Asuswrt-Merlin',
    platforms: 'x86_64 软路由 / ARM64 高性能硬路由（如 MT7986 / IPQ807x）',
    cluster: 'guide',
    protocolFocus: 'WireGuard、OpenVPN、VLESS、Sing-box / Mihomo',
    configFormat: 'LuCI 插件配置、WireGuard 接口参数或 YAML 订阅同步',
    installDetails:
      '在路由器层面部署加密网关的最大优势是：家中电视盒子（Apple TV）、游戏主机（PS5/Switch）以及物联网设备无需单独安装客户端即可统一受控访问。但加解密与规则匹配高度消耗路由器 CPU，百兆以上带宽建议选用支持 AES/ARMv8 硬件加速的高主频 ARM64 路由器或低功耗 x86 软路由，避免老旧单核路由器 CPU 100% 满载导致全屋断网。',
    importSteps: [
      '确保路由器已刷入稳定版 OpenWrt 或华硕梅林固件，并保留一套纯净的原始配置备份以便随时回滚。',
      '若部署商业 VPN：在 OpenWrt 安装 `luci-proto-wireguard` 软件包，新建 WireGuard 接口并填入服务商提供的密钥与对端 Endpoint，将其划入独立防火墙区域并开启 IP 伪装（Masquerading）。',
      '若部署机场代理分流：安装支持 Mihomo/Sing-box 内核的路由组件，导入订阅地址并严格启用“绕过中国大陆 IP/域名（CN-IP + GeoSite）”规则。',
      '测试有线直连电脑与无线手机端的连通性，观察路由器后台 CPU 负载与内存占用是否处于安全阈值内。'
    ],
    troubleshooting: [
      '开启路由器代理后全屋所有设备（含国内网站）都无法上网：多为防火墙转发规则未放行、DNS 循环解析（dnsmasq 与代理组件端口冲突）或路由器自身系统时间不准导致 TLS 握手全败。',
      '内网 NAS 远程端口映射失效：全屋全局 VPN 隧道会导致外部入站回包走默认加密网关而丢弃，需在策略路由中将 NAS 内网 IP 设为绕过隧道直连。',
      '高并发下载时路由器死机重启：路由器内存溢出（OOM）或闪存空间不足，精简冗余规则集或关闭不必要的流量日志记录。'
    ],
    dnsSettings:
      '路由器网关最核心的难点在于 DNS 防污染与无回环。推荐架构为：客户端 DHCP 下发路由器 IP 作为 DNS → `dnsmasq` 仅作上游转发或由 `mosdns` / `Mihomo DNS` 统一分流国内 DoH 与海外加密 DoH，切忌让代理内核的 DNS 上游再指回 `dnsmasq` 形成死循环。',
    securityNotes:
      '切勿将 OpenWrt 管理后台（80/443 端口）或代理面板（9090 端口）暴露在公网 WAN 口；固件与插件务必从官方源码仓库编译或下载，警惕第三方“集成魔改固件”中可能存在的安全后门。',
    figureSrc: '/images/iepl-iplc-topology.svg',
    figureStep: '步骤 2–4：家庭网关统一承接局域网多设备分流拓扑',
    figureDesc: '本图为 VpnTop 原创网络拓扑示意图，说明路由网关替代单机客户端承接跨境转发的逻辑结构，非路由器后台界面截图。',
    faqs: [
      { q: '普通家用百元硬路由能流畅跑 VLESS 或 WireGuard 吗？', a: '老旧百元硬路由主频低且缺少硬件加解密指令，通常只能跑到 20–50Mbps；若要跑满 200Mbps–1000Mbps 宽带，建议采用现代 ARM64 四核路由或 x86 软路由。' },
      { q: '全屋走路由器代理好，还是各设备单独开客户端好？', a: '如果家里有游戏主机、电视盒子等无法装软件的设备，适合用路由器旁路由（仅让特定设备网关指向旁路由）；日常手机和电脑各自装客户端则更灵活且不会影响家人正常用网。' }
    ],
    internalLinks: [
      { href: '/tutorials/windows-vpn/', label: 'Windows 单机端 VPN 配置对比', note: '对比单机部署与网关部署的灵活性' },
      { href: '/topics/geosite-geoip-ruleset-maintenance/', label: 'GeoSite 与 GeoIP 规则库维护', note: '确保路由器分流精准不误杀国内应用' },
      { href: '/articles/dns-webrtc-leak-prevention/', label: '全屋网关 DNS 防泄漏核查', note: '排查多设备下的 DNS 逃逸路径' }
    ]
  }
];

export function getClientTutorial(slug: string): ClientTutorialSpec | undefined {
  return CLIENT_TUTORIALS.find((t) => t.slug === slug);
}
