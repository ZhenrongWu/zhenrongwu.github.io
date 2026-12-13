# language: zh-TW
功能: 社群分享預覽

  網址貼到 Facebook、LINE、X 等平台時，平台會讀取網頁上的分享資訊，
  以大圖卡片顯示該頁的標題、摘要與預覽圖。

  場景大綱: 分享 <網址> 時顯示該頁的標題與摘要
    當 不執行 JavaScript 的爬蟲讀取 "<網址>"
    那麼 分享預覽的標題是 "<標題>"
    並且 分享預覽的摘要與網頁摘要相同
    並且 分享預覽的網址是 "<正式網址>"
    並且 分享預覽以大圖卡片顯示 "https://zhenrongwu.github.io/og-image.jpg"

    例子:
      | 網址       | 標題                  | 正式網址                               |
      | /          | ZHENRONG WU           | https://zhenrongwu.github.io/          |
      | /about     | 關於我 \| ZHENRONG WU | https://zhenrongwu.github.io/about     |
      | /portfolio | 作品集 \| ZHENRONG WU | https://zhenrongwu.github.io/portfolio |
      | /resume    | 履歷 \| ZHENRONG WU   | https://zhenrongwu.github.io/resume    |

  @need-clarification
  場景大綱: 分享 <網址> 時預覽圖符合大圖卡片的尺寸
    當 不執行 JavaScript 的爬蟲讀取 "<網址>"
    那麼 分享預覽圖的尺寸是 1200×630
    並且 分享預覽圖的替代文字是 "吳振榮的個人網站：軟體設計師"

    例子:
      | 網址       |
      | /          |
      | /about     |
      | /portfolio |
      | /resume    |

  場景大綱: 分享 <網址> 時顯示英文的標題、摘要與預覽圖
    當 不執行 JavaScript 的爬蟲讀取 "<網址>"
    那麼 分享預覽的標題是 "<標題>"
    並且 分享預覽的摘要與網頁摘要相同
    並且 分享預覽的網址是 "<正式網址>"
    並且 分享預覽以大圖卡片顯示 "https://zhenrongwu.github.io/og-image-en.jpg"
    並且 分享預覽圖的尺寸是 1200×630
    並且 分享預覽圖的替代文字是 "Zhenrong Wu's personal website: Software Designer"

    例子:
      | 網址          | 標題                     | 正式網址                                  |
      | /en/          | ZHENRONG WU              | https://zhenrongwu.github.io/en/          |
      | /en/portfolio | Portfolio \| ZHENRONG WU | https://zhenrongwu.github.io/en/portfolio |
