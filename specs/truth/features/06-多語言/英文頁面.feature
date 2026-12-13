# language: zh-TW
功能: 英文頁面

  英文版在 /en/ 底下，頁面、選單與版面和中文版相同，只換文字。

  Rule: 英文頁的選單與按鈕留在英文版

    場景大綱: 從英文首頁的導覽列前往 <連結>
      假設 訪客開啟 "/en/" 頁面
      當 他點選導覽列的 "<連結>"
      那麼 網址是 "<網址>"
      並且 頁面主標題是 "<主標題>"

      例子:
        | 連結      | 網址          | 主標題       |
        | About     | /en/about     | About Me     |
        | Portfolio | /en/portfolio | My Portfolio |
        | Resume    | /en/resume    | My Resume    |

    場景: 英文首頁的按鈕帶訪客前往英文作品集
      假設 訪客開啟 "/en/" 頁面
      當 他點選 "View my work"
      那麼 網址是 "/en/portfolio"

    場景: 開啟不存在的英文網址後回到英文首頁
      假設 訪客開啟 "/en/no-such-page" 頁面
      那麼 頁面主標題是 "404"
      並且 畫面顯示 "Page not found"
      當 他點選 "Back to home"
      那麼 網址是 "/en/"
      並且 頁面主標題是 "Hi! I'm Zhenrong Wu"

    場景大綱: 開啟 <網址> 時改用正式網址
      假設 訪客開啟 "<網址>" 頁面
      那麼 網址是 "<正式網址>"
      並且 頁面主標題是 "<主標題>"

      例子:
        | 網址       | 正式網址  | 主標題              |
        | /en        | /en/      | Hi! I'm Zhenrong Wu |
        | /en/about/ | /en/about | About Me            |

  Rule: 英文頁沒有漏翻的中文

    場景大綱: <網址> 的文字都是英文
      假設 訪客開啟 "<網址>" 頁面
      那麼 除了語言選單，畫面沒有中文

      例子:
        | 網址             |
        | /en/             |
        | /en/about        |
        | /en/portfolio    |
        | /en/no-such-page |

    場景: 英文履歷的公司與獎項附上中文原名，其他文字都是英文
      假設 訪客開啟 "/en/resume" 頁面
      那麼 除了語言選單與括號裡的中文原名，畫面沒有中文

  Rule: 不執行 JavaScript 也讀得到英文內容

    場景大綱: 爬蟲直接從 HTML 讀到 <網址> 的內容
      當 不執行 JavaScript 的爬蟲讀取 "<網址>"
      那麼 回應狀態碼是 200
      並且 網頁的語言是 "en"
      並且 網頁標題是 "<標題>"
      並且 正式網址是 "<正式網址>"
      並且 頁面主標題是 "<主標題>"
      並且 網頁作者是 "Zhenrong Wu"
      並且 頁面只有一個主標題
      並且 標題層級沒有跳級

      例子:
        | 網址          | 標題                     | 正式網址                                  | 主標題              |
        | /en/          | ZHENRONG WU              | https://zhenrongwu.github.io/en/          | Hi! I'm Zhenrong Wu |
        | /en/about     | About \| ZHENRONG WU     | https://zhenrongwu.github.io/en/about     | About Me            |
        | /en/portfolio | Portfolio \| ZHENRONG WU | https://zhenrongwu.github.io/en/portfolio | My Portfolio        |
        | /en/resume    | Resume \| ZHENRONG WU    | https://zhenrongwu.github.io/en/resume    | My Resume           |
