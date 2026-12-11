# VpnTop Bing 与 Google 收录准备清单（BING_GOOGLE_SUBMISSION_CHECKLIST）

目标域名：`https://2027vpntop.click`  
说明：本清单用于上线后规范提交站点地图与检查技术收录健康度，不代表承诺获得特定搜索排名或保证收录。

---

## 一、Bing Webmaster Tools 提交清单

1. **站点所有权验证**
   - 登录 Bing Webmaster Tools，添加属性 `https://2027vpntop.click`。
   - 推荐通过 DNS TXT 记录或 HTML 验证文件完成域名所有权校验。
2. **Sitemap 提交**
   - 提交主索引：`https://2027vpntop.click/sitemap.xml`
   - 备选索引：`https://2027vpntop.click/sitemap-index.xml`
3. **Robots 与抓取检查**
   - 使用 Bing URL Inspection 工具测试 `https://2027vpntop.click/` 与 `/airports/shandianshu/`。
   - 确认 `robots.txt` 允许正常抓取且未误封 `/airports/`、`/reviews/`、`/topics/`、`/tutorials/`、`/faq/`。
4. **IndexNow（可选）**
   - 上线后可配置 IndexNow 密钥，在新增评测或专题文章发布时主动推送变更 URL。

---

## 二、Google Search Console（GSC）提交清单

1. **添加资源属性**
   - 推荐使用「Domain（域名）」资源属性绑定 `2027vpntop.click`，同时覆盖 HTTPS 根域与子路径。
2. **Sitemap 提交**
   - 在左侧「Sitemaps」面板提交：`sitemap.xml`（及 `sitemap-index.xml`）。
   - 核对提交状态显示为“成功（Success）”，且发现的 URL 数量与全站规范可收录页面一致（不含 `/search/` 与 `/404`）。
3. **核心 URL 检验**
   - 抽检首页、`/airports/shandianshu/`、`/reviews/shandianshu-review/`、`/tutorials/windows-vpn/` 与 `/faq/faq-01/` 的移动设备易用性与结构化数据（`Organization`、`WebSite`、`Article`、`BreadcrumbList`）识别状态。

---

## 三、上线后常规技术自检项目

- **Sitemap 检查**：确认 `/sitemap.xml` 与 `/sitemap-index.xml` 返回 HTTP 200 且 XML 格式合法，未包含任何 `noindex` 页面。
- **Robots 检查**：确认 `https://2027vpntop.click/robots.txt` 正常访问并正确指向 Sitemap 地址。
- **Canonical 检查**：抽查各品牌档案、60 篇小节、9 篇教程与 30 篇 FAQ 的 `<link rel="canonical">` 是否指向自身唯一规范 HTTPS URL。
- **索引状态与重复页面检查**：观察 GSC“页面索引编制”报告，确保没有因大小写或末尾斜杠导致的重复收录，确认 `/search/` 与 `/404` 保持 `noindex`。
- **死链检查**：定期全站爬取检验内部链接，确保所有 `href` 返回 200，外链推广参数完整保留并带有 `rel="sponsored nofollow noopener noreferrer"`。
