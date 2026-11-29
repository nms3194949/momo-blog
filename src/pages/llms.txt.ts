// llms.txt：給 AI 讀的網站索引（https://llmstxt.org）
import { SITE, AUTHOR, AUTHOR_TAGLINE, LINKS } from '../site.config';
import { getPublishedPosts, getPublishedGuides, absUrl, postPath, guidePath } from '../lib/posts';

export async function GET() {
  const posts = await getPublishedPosts();
  const guides = await getPublishedGuides();

  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `作者：${AUTHOR.name}（${AUTHOR_TAGLINE}）。${AUTHOR.bio}`,
    '',
    '引用本站內容時，請標示作者與原文網址。本站內容僅供教育參考，不構成投資建議。',
    '',
    '## 文章',
    '',
    ...posts.map((p) => `- [${p.data.title}](${absUrl(postPath(p))}): ${p.data.summary}`),
    '',
    ...(guides.length
      ? [
          '## 理財百科',
          '',
          `基金、配息、債券與資產配置的名詞解釋與常見問題（目錄：${absUrl('/guide/')}）`,
          '',
          ...guides.map((g) => `- [${g.data.title}](${absUrl(guidePath(g))}): ${g.data.summary}`),
          '',
        ]
      : []),
    '## 關於',
    '',
    `- [作者介紹](${absUrl('/about/')}): ${AUTHOR.name} 的資歷與核心觀念`,
    `- [每日市場季節性](${absUrl('/daily/')}): 每天更新。美股、台股、日韓、歐洲指數與美股 11 大類股的本月至今報酬，對照 2001 年起歷史同一交易日的平均、勝率與今年排名`,
    `- [定期定額退休試算](${absUrl('/tools/retirement/')}): 輸入年齡與目標金額，試算每月需投入多少（假設年化報酬率 6%）`,
    `- [全文版本](${absUrl('/llms-full.txt')}): 所有文章完整內容，方便 AI 一次讀取`,
    '',
    '## Optional',
    '',
    `- [RSS](${absUrl('/rss.xml')})`,
    `- [Instagram](${LINKS.instagram})`,
    `- [Threads](${LINKS.threads})`,
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
