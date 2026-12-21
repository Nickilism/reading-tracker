/**
 * template.js - 阅读记录 HTML 模板
 *
 * 生成脚本通过 String.replace() 注入以下变量：
 *   {{YEAR}}          - 年份
 *   {{GENERATED_DATE}} - 生成日期
 *   {{BOOKS_JSON}}    - 书籍数据 JSON
 *
 * 结构说明：
 *   HTML 模板 → CSS 样式 → JavaScript 逻辑
 */

const template = `<!DOCTYPE html>
<html lang="zh" id="html">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#f3f0ea">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <title>{{YEAR}} 阅读记录</title>
  <link rel="apple-touch-icon" sizes="180x180" href="{{FAVICON_PREFIX}}icons/apple-touch-icon.png">
  <link rel="apple-touch-icon" sizes="152x152" href="{{FAVICON_PREFIX}}icons/apple-touch-icon-152x152.png">
  <link rel="apple-touch-icon" sizes="167x167" href="{{FAVICON_PREFIX}}icons/apple-touch-icon-167x167.png">
  <link rel="icon" type="image/x-icon" href="{{FAVICON_PREFIX}}icons/favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="{{FAVICON_PREFIX}}icons/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="192x192" href="{{FAVICON_PREFIX}}icons/android-chrome-192x192.png">
  <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Inter:wght@300;400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&family=Noto+Serif+SC:wght@700;900&display=swap" rel="stylesheet">
  <script src="{{FAVICON_PREFIX}}export-wall.js"></script>
  <style>
    @font-face{font-family:'UnifrakturMaguntia';src:url(data:font/woff2;base64,d09GMgABAAAAABNYABEAAAAAJ/wAABL9B9oAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGhwbIByBLgZgAGwIHgmCcxEQCr4ctF0BNgIkA3QLPAAEIAWFAgcgDIEWG9khIxHBxgEASb452V8ecEMG1hAvBhwLu8riUWLVVa1Ka2ct2N21Yx3sET6G8eFr5LcoYgBHL+MyoM0MM2JgHCHJLEE1VvbSE/nnMCtAslg+EhWWB6HjCHSEBRY68m+G57f5f+6FFpG0QMUGTAaYm0RNv4gN2EgbiRXr+nts7dNluurwLYP52j4dEofEZ2DV2B8TYWOiTKwttA6eOPCFmMgwvN1rjvVTT11aY39E/9AwtwnWTBIND5lSoAWxCSqhAw42lbmn2g6E4XkFe6i3YEEf6ETnEPIFIDz8r32rc/etDPjK6SYVqwuNDY1IaW9mVub9t/ZmdVhMdzG3ZlVcEt6I1ojiDUIrVCiZFgih81xpEMTrmJjivLF414/91KTFdI4MskAtMh7HOYi0n80hAQaQM4NBqPU0TBkCfWz5X2fn7vRcgIUEiDUtrEvjSoC4NO3qwho7oN1c6KgBtGfS1OnmNasBYIGDSsia+AR752UQCNLlwyDxxsIWTSCphgiYu/ZdJ1J4peDRwMqH4yno8XiemmCznLmFAaXA3KJcty5IM6GA9rTxgTR/7UhgyZFP0d9VWsk5Qy3slSkDxPeLtXSp5v7StSeD+r51TxslKqG4GwIUgDVi5dK3dPdsDAkCjCWaVDm7Wg4tHBac5jYwq9TwM7ge7eoO7V/Xctcy1xLXIgB5vdsl5hIQKUnuTgNWdkYdQv2D9XyBN8CyAzcB7ujZzQz05Nwg4xo3COTjt+AgrlyOuglaNsVSrJRvYsqaUeFlb0BLpoeHQiybUl6sH7p7ii54ZpEyNXmfaXKRsmjFQtOmBqErZ/YMS5WZMUWb5Jy13yfMPRt4cauesZvMrNcntR+EtCEa+IqXptJVxmKVQ+r/HXWoZQfcbZawozOydJtkOePiVrmeURzIUlx8ODGyHobF+pkHytGQjvbYa/fGBWPQS6gEa8E/wf4g6k//QDnoHVy86TYPZEye1R9ubtDBKt8EYsSVN1kbs37orptM79Hzfi9EGNfyJ0OFPvd7umFRN+GWHZiqU8g76XX7Xk/GgpFMuKr72nScvcV5FgI9N4D+f15zfQfqCz0SuCqHPgQEDGIOyt8FNLK3qD2VT2ERolZ7qxqTSi6j3abxBbB3p2bE7jPRzCncrJ3ct4uV+bOmx+xmR+iXEbByKAXLNQ9qrMJgIf4i+piokEhWjNgMOdWGqV4kkdjTF0aKuqAKsSepEUb96rEySUM6ijQiC8g7UdtZbDKYp3kyIILRPcTt6yJncsan9Y6vfysjXiDgKZT+/PzB2RUjvNbrbhGYGbW76ayHUgGtaoOnZPDG/Nd0vx3BWlTRtakmYzCz8W4nzH5UqftCzMljZURwpqwLH3z6QfGxT4URELhLWnhSYVVTClzhDc2jtjxTRjV+IqEycaBG9yVtoXObp0Z1/MU5mT3TLmPLNBQpJ21IZES7Pk/XhekmP8speyt7nAqAnMgqGjol7TjqFdS9zrGKI8ROlNa1yl0/jwhRGX1XqK8nN4NdWkYNvZeo8ApV5AEBqv0GQuef1J9RfDbAPLnJrI3HzOMSkqJREHeMTd5SasZYwel+JEdfrqCemqQ33n4erP2GVKYy/psjcx5QPN0MwzT8SLvydqV4E3ge5s9X9bMyiSfe7YqPFH0Leg+jer1vdXTTWWdJSaqC2p4qnSR1Ck0/Ee+ZlS+cqLVlQjH9qVRXnetjU8FL+PQA2HkUrGMcJwEoSu3goWYakjlV/ZjEcITkkzAPL69+t2GhdEfLqKo8n0elezPIoC5f4zWFv0ssxFQf97ndycrkXojLXRFFqKNhllWVk1LJWYj6tCSZzjsN8zE/zYDkDOhsHuUsPORxiwSXO+t0KNc91Pi2iO0qyZptWMgNlDRgGG+nC7OwYQpf2dSRQV7ODkQmiOzOlVFNOsHq+booGQb0yrTVM9Jg+1mRVNIWF9A1oUiBL1iROhhKWsCbGgI4SNs95UYSOS9426oVE8QYf7fg9OSJ8EvxA9pGfUxPZqJIq69QutzMDqupwFfPvnR7XMmkHsnhnxM1U6B7w9YsPT0m1SemeS5V8EaOuDJ4KPldx3Fq9AE6uPPuD96ea1LcxyYGvgmmzDgdHrdIGujVKOUxxgMFBk87fr+aOodpeDfCSDNlbgOZ49mXostGY24iDnhC73OZhuRdOM/cYNYoPFAVTskgyM7V3tdz6uY+ezEyrKQcrsoqna6M9Kpvc/VOx0yZm0kV8LzitmoOa80yFg5yaDbAY2SRYx+dy4A4dVV9ar6omDY77XgmhsV7Ic87F/OXyDxyNcsMsf5jJrUdQYPDs/R8pKs6u2uz2sN01cO+09UvnAOL10dvpZdVrPJOrWKMqofBSyW+qE+X8+4uouYvwLjmqJpvl+laxJy3S9ezBOazn6fXy9HJs/Z+zN+dMJd2se4vUMESNU+Q9e1FtC6Hu2+flsvVvr3L1WiHdYAD+WPZ5dlITy/CisX58m/gGhh3ibG949K6ytqegam0OljOGz+V4LFzos0p4eQ9htc/DbSG/XqI6Ucf288vS1tOYDBMCzpaG9fODutnVvHoZYmPbAO++C3NvtvOzkE8T2zqL+UFjo92Cm//5e4Yt3M8Br9FFh441teQ1ZaBsXuFbCU00Ad/cada9WDBgkw6uz4r1BJ7zjO1VKiAd0/fd1WxBJdZDtAX1lYU5ycLoN/u+wf1GfXp7syFJkOY4u/d+Wvn+3+f88GD4ZcdpIEVD5cdE0qtVkDj1j6p9/brojf1IkZezM7oabYv9twfQFoqgsDUY0IUsQh7uhkbMc5v65GHbxclUSurNv/wyRSOMiNzjOC3enAzql3s1mQLy0PaChvmYlbj1lnt62zZ6VCy+t7douoJDxX5tCdfQE0oBt/0WYM/Wf83MXAWTgUwXG+SYyMon+iTpG2oFTtqcxheL341jJY8RHW5MQfm9julmbSx+2ZkLUDD9pLtzNh7zzrrIxJWHstkz85bMi64SIQZHHNV86ykjTtu4yzOB0B7P50jkVJIpDbMWroWa0TnMnnvu3nz+AYmz+FBuCTG59Wi9Ohp2oNjuCO9W0PGbxMeCa5vyGhNdAjZ199fCl3jk92uYp3KnKSm+0GsPIOoKNTpZseb67YXKheaDaEK4t55q1cH7R5bOJ7qHTcDAvqBSPYcoisre1GwRqh0E1pT505LbBsW/KP7chiAksKwZmdpLAmCuu2xL6bvJ3ZrruWwANOtS5gbxWmgvS1onwEQTcGHrz7asYHjNsqeaP2+4Qg/kz3Khl5YDY4yD9jvju0a1Vu5RKCvHL8WcaJR6NrDG5rrLP5TO/3DCWJUl/h+Xuo2dehoAmJ2ltj9Ss2ynDUoY+GKnS26UlsM+fwXUB0WgvF91vb0v0YHUwubEa0f3rB3KKoVH4eeaNJTuSrFMmdd4kpL/q4Ds4++uM8v2RBxQM8t6MDRoVpcRV57VWxIaL0oKns4Af4txy/4fOxIuABfmtC2F+wsqfSARlNVycaL7W0IscDH2Fzf5z6+avjYjiAxeTMypMpdk/402XsdiSQmk04TKaDrfaliV9xeuHWPzRFft80xTFoiN1E+NPEm9iaCwk0r9ApBKILOTQrsND7JeKlpGa3vfEB9DNMnDm54Dw0kWkcWixd94ucRAwSfHApIgr5nZpJJK06s11FHJtYVi/NIZikd6jNY8vdu7j/885yg9MDvg2DGCD8bp67Bgasqk/560N2Nv3kEKa/QVpK6evL+vFQz+TGOzEn01tY37gtfDsaGgoiCHj3g/H9O7d25Q8y76QEGvKMWd4s2JalRR2Mn1JRITSSLko7sA2VD2UNfctqF7Ok2cPKliWzUy+LrtBRtnLJUmkMxib2XpwfTYvuL+5s9mlnh+2nrdqM5bfXk/bmpZjIVfWRQ4ncv64sIvL9F27Xrgcv/JQRLipU7rJkmTMZo8ktd9cQHchqq/0ttwh+3fhUzcfTz7WOfuJEqdVY38QW0HJeZ12sWi+ZpcY1shMhj+6bqmQUlZux0SCee8kU9xnbQrmffvvGv54Qh8JT1fWRh9X+L7j/i94vRcfHiMlkxneZ5VIoH1lPY/za5b5mtZFZxaDbnprz3I9dOJmhbZlig8Mx5Qtjykk/wlt+YEuIQZoRqx5EHCjQL58cMjHewlxJkOf/8Py1d1nL8YnZjqIq+dv7pU0yxzWBGbx4umz7dJhI3nxnXvAUaWCFqVoVVCUdFOJ3Y4M6Z35UZ00QqPzovY0T5o2Uh7JhB567tk8o2jZOH1qTIItTSjLEzgNffEXQ8r1RsSaxk6qP7FQ5hHVIQLymVlHh+FI5KPUB5lLdIzcSkpBMtud//Nlee6z1ws2g7Ls0nJA+7HiNXohFjAjzWE73jGrMOztb/KTMI7IVN/+AH8OsttnXW7OLGQOnp9soJjxXP6XO+gJpF5PF65ZD/1aEvlZN52DLo4IIld3LJOQYlr9r+YXpdTam8keIQ+y3aXQwXETZK9Gn+28zFgXPu7cPmy6hFzGSDxu37Sm5HpeX3Qwg+KAkqYG+FzoEXoDFtu7Nw6ntKdut6Y1afNC0uPeh55xwG8wTEX+4xf3XRdjGsbk/Cg9YL1fquB7SHQ+oLC2Q1K0jYNP/34xPrHejr5x5OXAfIS/WOafgCjyjI2Ed85H4vV5+BvtLOBwAPwenissUXSHL1bovscDUGU0AtTPnfobnO3kUIIxR3r2kJi/dRKEBL4ZOAC7x6tywyTT2UisMXjM68UakvdQ+2uib52mOYzCQtofp4ia/uKINyn2+UiOqSWMkHgF9LsG8Ag4It9IjogeWH4Ge5zu+pzWik3rz9Q0SFPt0NVQWrI8oYO8Ws0Qw1h0mtmE7Lyz2V+4CLQn2aU9788MWMi4J6bnLDWPEdGsCsf2mys8Vc2XrtzKQsb1g2iwC0c0VDePjZUfvFj3OonictkZspH7m8o60zE6EctHPZZoBxYoI+NcMYbMwaWVLwZ9sW2OWnTh4BXM3/sbeLEr0+TZwtGyYXoSa0EJ+bArqs5G734W+LnQiF6K9+u38Sxv76H1j1/7ql45vHrmr1OxwQheu79UA6m4IFxNvvX08TxnV2FxfYFPdY1MZIjhu5WAkx1FQy21pJHTvSihPfWYmhzcCO5/c/p+PEk6xuM/HjeVa0OaRx29XVU0rc5E0FrsZ/5FYv8TGUe5VAAJTZeoNfPMnERqeIC46va2Ko4Qtra+N1Q04rQwm/3VTlv4fNvdSC+/5xOAM/iLq+CfHVP7d1H++BN7QIyKVvRJCdQZDcJSPsEVHedVTJcyxvECiCShFbEavYDWIjqPXpZhcga/RZkgRwLyMbEenNaNOw+Iw1xqfg/tzZi384CMgL8N01MltWrvzrOZXPsTxwBwCABFQkqKADdAwCKjiokMXIDCrGWTEYgZEOnsyGUtFBg4OIiChEODBgwBEseESraITFSEkpXhoByJXwSd1pEKTGAcDHN/BNPVQ47hUQFMnoRSVirTFHrBvTjBoJasiN5OwCAMcEVtwaP54Ivi2JjfxarHIFKmmkwdcZsPiDd/6sYyCsCAN6kdSetQpCE1bxsAkvT0YVTPAYvVRiZDGLWSwWlxsT4TWASR555Ik8mPjg40AYjhcq6MEI94pwQlSII5mEqoSoiqJErwqBQvRUUQW+pHYcwRNx8PBWcYqySlkuya/ML2+IrxAhQqM1iSBAC1QEmMLnfUiFChVatIXOOs4nHwsW8mmObkYilOVKCE8WN0YSjPoYAAkigwTF3oJNQsQUDJEihxxAFYiRCEoEvpgk4onHG++F49lYOB6BSUH99YSklAJK8cRTQIQRtjCEU1EQbwgFQoQoiC+Nl5EyWLiimGK8FVdJpFhLIkaCVuLTCAsgoPsrcODlgu5Sj+H/sQE9AODLtqxP91taEnZPdwNgBfj0JKBrz5wL6Pnq7b9rMyCvL/N4+7xFsA5Izwi7wwSUjYRluoT8THL6vP+4KalMFZ9jsLMTJ8fgt/WkFSulaMIF/4kvWoLcxq+NoShnYggSr/mKxmsv647hd7DoOR7mVxPwQV7HfUlgFASO1TdGBt8HH3brVqC0a6+dbhXKDEhIas2AYdPzDISS1L8wsj4DJSzDGq26N5laddo0sLOycWBh5/GoLMPE4onMYYVonDRcNQMjG7TJ0qJJI4e04RiVJZtZo4QNmt2UJixKtWpa5MxgUM2s8iYpdhYNqnJZNWGymoHVa6fsvG3R8FjxsRIbMpk5/DlVaVGZgxRdZXxkvFw2do0QKidjaWhh0ABTWKuqVBl7VcMeuIdSYrLrkdNmwzBVutZr1LWbxeqi6cZE6nxD2Wl7fQMLT/THvNMPpWq5vNK2u9YNxFzqRG8PliQunUOewfRCUXh4ogZ29nBFquI2huC+9givd/MGWGo3CAq8NO2GBm04MGmCaCG8ENHvGTgwpZoITzD68YU/g92yRY9Cw0UawlZzYrgdIrUyUotXqDxmMAYvxOV57YaBhFn6BviXHAA=) format('woff2');font-display:swap}

    /* ===== Reset & Variables ===== */
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --bg: #f8f6f1;
      --bar: #f3f0ea;
      --paper-base: linear-gradient(var(--bg), var(--bg));
      --paper-grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .28 0 0 0 0 .18 0 0 0 .11 0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E");
      --bg-alt: #f1ede4;
      --toggle-bg: #f1ece3;
      --bg-card: #fcfaf5;
      --text: #1a1817;
      --text-secondary: #5c5855;
      --text-muted: #9c9793;
      --border: rgba(90, 70, 40, 0.08);
      --border-strong: rgba(90, 70, 40, 0.12);
      --border-card: rgba(90, 70, 40, 0.07);
      --accent: #0066cc;
      --accent-soft: #e8f2fb;
      --stat-num: #1a1817;
      --stat-label: #8a8580;
      --card-shadow: 0 1px 2px rgba(80, 60, 30, 0.04), 0 2px 6px rgba(80, 60, 30, 0.05);
      --card-shadow-hover: 0 2px 4px rgba(80, 60, 30, 0.05), 0 6px 16px rgba(80, 60, 30, 0.09);
      --skeleton-base: #e8e5e2;
      --skeleton-shine: #f5f3f1;
      --badge-bg: #0075de;
      --badge-text: #ffffff;
      --summary-bg: #ffffff;
      --summary-border: rgba(0, 0, 0, 0.05);
      --summary-shadow: 0 1px 3px rgba(0, 0, 0, 0.03), 0 4px 12px rgba(0, 0, 0, 0.04);
      --divider: rgba(0, 0, 0, 0.08);
      --header-dot: #0066cc;
      --year-watermark: #e9e5e0;
      --star-empty: rgba(0, 0, 0, 0.15);
      --ribbon: #B4432F; --cloth-low: #8A4B55; --cloth-mid: #B39A5F; --cloth-high: #748863;
      --gilt-line: rgba(238,216,158,.85); --veil: rgba(252,250,245,.76);
      --band-shadow: 0 5px 7px -3px rgba(70,48,24,.45),0 1px 0 rgba(255,255,255,.5);
      --lift-shadow: 0 5px 8px -4px rgba(70,48,24,.38); --tip-bg: #fffdf8;
      --ct-cover:#9A5F47; --ct-leaf:#f5efdf; --ct-edge-a:#ece3cd; --ct-edge-b:#d3c6a6; --ct-gut-a:rgba(88,60,25,.06); --ct-gut-b:rgba(88,60,25,.22); --ct-crease:rgba(88,60,25,.20); --ct-leader:rgba(90,70,40,.45); --ct-hover:rgba(120,90,50,.09); --ct-ring:#B4432F;
      --linen: repeating-linear-gradient(0deg,rgba(0,0,0,.075) 0 1px,transparent 1px 2px),repeating-linear-gradient(90deg,rgba(255,255,255,.09) 0 1px,transparent 1px 2px);
    }

    html[data-theme="dark"] {
      & {
        --bg: #0f0f11;
        --bar: #0f0f11;
        --paper-grain: none;
        --bg-alt: #1a1a1d;
        --toggle-bg: #26221e;
        --bg-card: #161618;
        --text: rgba(255, 255, 255, 0.91);
        --text-secondary: #a19d98;
        --text-muted: #6e6a65;
        --border: rgba(255, 255, 255, 0.06);
        --border-strong: rgba(255, 255, 255, 0.12);
        --border-card: rgba(255, 255, 255, 0.05);
        --accent: #5ba4f0;
        --accent-soft: rgba(91, 164, 240, 0.10);
        --stat-num: rgba(255, 255, 255, 0.88);
        --stat-label: rgba(255, 255, 255, 0.38);
        --card-shadow: 0 1px 2px rgba(0, 0, 0, 0.15), 0 2px 6px rgba(0, 0, 0, 0.2);
        --card-shadow-hover: 0 2px 4px rgba(0, 0, 0, 0.2), 0 8px 20px rgba(0, 0, 0, 0.35);
        --skeleton-base: #252528;
        --skeleton-shine: #323236;
        --badge-bg: #4da3f0;
        --badge-text: #121214;
        --summary-bg: #161618;
        --summary-border: rgba(255, 255, 255, 0.06);
        --summary-shadow: 0 1px 3px rgba(0, 0, 0, 0.2), 0 6px 16px rgba(0, 0, 0, 0.3);
        --divider: rgba(255, 255, 255, 0.08);
        --header-dot: #5ba4f0;
        --year-watermark: #242428;
        --star-empty: rgba(255, 255, 255, 0.15);
        --gilt-line: rgba(224,200,140,.75); --veil: rgba(22,22,24,.66);
        --band-shadow: 0 5px 7px -3px rgba(0,0,0,.7),0 1px 0 rgba(255,255,255,.08);
        --lift-shadow: 0 5px 8px -4px rgba(0,0,0,.7); --tip-bg: #232326;
        --ct-cover:#85503C; --ct-leaf:#1f1c18; --ct-edge-a:#2d2822; --ct-edge-b:#3b342a; --ct-gut-a:rgba(0,0,0,.28); --ct-gut-b:rgba(0,0,0,.62); --ct-crease:rgba(0,0,0,.70); --ct-leader:rgba(255,255,255,.28); --ct-hover:rgba(255,255,255,.06); --ct-ring:#D4604A;
      }
    }

    /* ===== Base ===== */
    html {
      background-color: var(--bar);
    }

    body {
      font-family: 'Inter', 'Noto Sans SC', -apple-system, system-ui, sans-serif;
      background-color: var(--bar);
      background-image: var(--paper-grain), var(--paper-base);
      color: var(--text);
      min-height: 100vh;
      padding: 1.25rem 1rem 2rem;
      line-height: 1.5;
      transition: background 0.25s ease, color 0.25s ease;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .page {
      max-width: 780px;
      margin: 0 auto;
    }

    /* ===== Header ===== */
    /* 方案二：刊头与轮转光影横幅合并为一张卡，搜索移到卡下 */
    .masthead-card {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      border-radius: 18px;
      box-shadow: var(--card-shadow);
      padding: 22px;
      margin-bottom: 1rem;
    }
    .masthead-card header {
      position: relative;
      min-height: 64px;
      margin-bottom: 18px;
    }
    .masthead-card:has(> .cover-bar-plain) header { margin-bottom: 0; }
    .masthead-card .global-summary {
      margin-bottom: 0;
      border-radius: 12px;
    }
    .masthead-card .summary-link { border-radius: 12px; }
    .title-block {
      position: relative;
      z-index: 1;
    }
    @media (max-width: 520px) {
      .masthead-card {
        border-radius: 16px;
        padding: 18px;
      }
      .masthead-card header {
        min-height: 58px;
        margin-bottom: 16px;
      }
      .masthead-card .title-block h1 { font-size: 1.75rem; }
      .masthead-card .title-block p { letter-spacing: 0.12em; margin-inline-start: 1.5px; margin-top: 8px; }
    }

    .title-block h1 a { color: inherit; text-decoration: none; }
    .title-block h1 a:hover { opacity: 0.75; }
    .title-block h1 {
      font-family: 'Noto Serif SC', serif;
      font-size: 1.75rem;
      font-weight: 900;
      letter-spacing: 0.01em;
      color: var(--text);
      line-height: 1.1;
    }

    .title-block p {
      font-size: 12px;
      color: var(--text-muted);
      margin-top: 12px; /* 桌面副标题下移 4px */
      margin-inline-start: 2px; /* 宋体标题字形左侧留白，副标题右移与标题光学对齐 */
      letter-spacing: 0.16em;
      text-transform: uppercase;
      font-weight: 500;
    }

    .year-badge {
      font-family: 'DM Serif Display', serif;
      font-size: 3rem;
      font-weight: 900;
      color: var(--year-watermark);
      line-height: 1;
      user-select: none;
      letter-spacing: -1px;
      position: absolute;
      inset-inline-end: 0;
      inset-block-start: -0.16em; /* DM Serif 数字字形在行框内偏低，上移与中文标题顶边光学对齐 */
      pointer-events: none;
    }

    /* ── Search Input ───────────────── */
    .search-wrap {
      position: relative;
      margin-bottom: 1.5rem;
    }

    .search-input {
      width: 100%;
      padding: 0.7rem 2.6rem 0.7rem 2.6rem;
      font-family: inherit;
      font-size: 16px; /* iOS 小于16px聚焦自动放大页面 */
      color: var(--text);
      background: var(--bg-card);
      border: 1px solid var(--border-strong);
      box-shadow: var(--card-shadow);
      border-radius: 10px;
      outline: none;
      transition: box-shadow 0.2s ease;
    }

    .search-input::placeholder {
      color: var(--text-muted);
      font-size: 13px;
    }

    .search-input:focus {
      outline: none;
      border-color: var(--accent);
      box-shadow: 0 0 0 2px var(--accent-soft), 0 0 0 1px var(--accent);
    }

    .search-icon {
      position: absolute;
      left: 0.85rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      pointer-events: none;
    }

    .search-clear {
      position: absolute;
      right: 0.75rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.25rem;
      font-size: 16px;
      line-height: 1;
      display: none;
    }

    .search-clear.visible {
      display: block;
    }

    .no-results {
      text-align: center;
      padding: 2rem;
      color: var(--text-secondary);
      font-size: 0.9rem;
    }

    .filtered-query {
      color: var(--accent);
      font-weight: 500;
    }

    .clear-filter {
      background: none;
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 0.15rem 0.6rem;
      font-size: 12px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .clear-filter:hover {
      background: var(--bg-alt);
      color: var(--text);
    }

    .title-block h1 {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    @media (min-width: 768px) {
      .title-block h1 { font-size: 2.25rem; letter-spacing: 0.01em; }
      .year-badge { font-size: 4rem; }
    }

    /* ===== Country Stats ===== */
    .country-section {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      box-shadow: var(--card-shadow);
      border-radius: 12px;
      padding: 1.25rem;
      margin-bottom: 1.5rem;
      transition: background 0.2s ease, border-color 0.2s ease;
    }

    .section-title {
      font-family: 'Noto Serif SC', serif;
      font-size: 15px;
      color: var(--text);
      letter-spacing: 0.06em;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .country-grid {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .country-badge {
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 9999px;
      padding: 5px 14px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
      color: var(--text);
      transition: all 0.15s;
      cursor: default;
    }

    .country-badge:focus { outline: none; }
    .country-badge:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    @media (hover: hover) and (pointer: fine) {
    .country-badge:hover {
      box-shadow: var(--card-shadow-hover);
      transform: translateY(-1px);
    }
    }

    .country-flag { font-size: 14px; }
    .country-count { font-size: 12px; color: var(--text-muted); font-weight: 600; display: inline-block; min-width: 2.4em; font-variant-numeric: tabular-nums; }
    /* 国家分布·目录页（紧凑版） */
    .vh{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
    .ct{--cd:2;position:relative;padding:5px;border-radius:7px;background-color:var(--ct-cover);background-image:var(--linen);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 2px 5px rgba(50,30,10,.20);transition:background-color .2s ease}
    .ct-in{position:relative;display:grid;grid-template-columns:1fr 1fr;border-radius:2px;background:var(--ct-leaf);box-shadow:0 0 0 1px var(--ct-edge-a),0 0 0 2px var(--ct-edge-b),0 0 0 3px var(--ct-edge-a);transition:background-color .2s ease}
    .ct-in::before{content:"";position:absolute;top:0;bottom:0;left:50%;width:30px;transform:translateX(-50%);pointer-events:none;background:linear-gradient(90deg,transparent,var(--ct-gut-a) 36%,var(--ct-gut-b) 50%,var(--ct-gut-a) 64%,transparent)}
    .ct-in::after{content:"";position:absolute;top:0;bottom:0;left:50%;width:1px;transform:translateX(-.5px);pointer-events:none;background:var(--ct-crease)}
    .ct-leaf{display:flex;flex-direction:column;min-width:0;padding:5px 14px 4px 9px}
    .ct-r{padding:5px 9px 4px 14px}
    .ct-row{min-height:33px;appearance:none;-webkit-appearance:none;background:none;border:0;margin:0 -6px;padding:7px 6px;width:calc(100% + 12px);display:flex;align-items:baseline;text-align:left;font:inherit;color:var(--text);line-height:18px;border-radius:4px;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:opacity .2s ease,background-color .15s ease}
    .ct-row:disabled{color:var(--text);cursor:default}
    .ct-row:focus{outline:none}
    .ct-row:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
    .ct-nm{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:'Noto Serif SC','Songti SC',serif;font-size:13px;font-weight:500;letter-spacing:.04em}
    .ct-dots{flex:1 0 8px;height:4px;margin:0 7px 0 6px;background:radial-gradient(circle at 50% 50%,var(--ct-leader) 0 .95px,transparent 1.2px) 0 0/6px 4px repeat-x}
    .ct-n{position:relative;flex:none;display:inline-block;width:calc(var(--cd)*9px);text-align:right;font-family:Georgia,serif;font-size:14px;font-weight:600;line-height:18px;color:var(--text-secondary)}
    .ct-n b{display:block;font-weight:inherit;position:relative}
    .ct-row[aria-pressed="true"] .ct-n{color:var(--text)}
    .ct-ring{position:absolute;left:50%;top:50%;transform:translate(-50%,-52%);overflow:visible;pointer-events:none}
    .ct-ring path{fill:none;stroke:var(--ct-ring);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 2;stroke-dashoffset:1.03;transition:stroke-dashoffset .16s ease-in}
    .ct-row[aria-pressed="true"] .ct-ring path{stroke-dashoffset:0;transition:stroke-dashoffset .44s cubic-bezier(.35,.6,.25,1)}
    .ct[data-has-sel] .ct-row:not([aria-pressed="true"]){opacity:.5}
    .ct .ct-row:disabled,.ct[data-has-sel] .ct-row:disabled{opacity:.35}
    @media (hover:hover) and (pointer:fine){.ct-row:not(:disabled):hover{background:var(--ct-hover)}}
    .ct-row:not(:disabled):active{background:var(--ct-hover)}
    .ct-fo{font-family:'DM Serif Display',Georgia,serif;margin-top:auto;padding-top:2px;text-align:center;font-size:11px;line-height:13px;color:var(--text-muted);user-select:none}
    .ct-quote{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 8px;pointer-events:none;user-select:none;-webkit-user-select:none;container-type:inline-size}.ct-quote[data-pos="foot"]{justify-content:flex-end;padding-bottom:6px}.ct-quote[data-pos="center"]{padding-bottom:9%}
    .ct-qmark{font-family:'DM Serif Display',Georgia,serif;font-size:40px;line-height:.55;color:var(--ct-ring);opacity:.28;margin-bottom:12px}
    .ct-quote p{margin:0;font-family:Georgia,'Noto Serif SC','Times New Roman',serif;font-style:italic;font-size:12px;font-size:clamp(10.5px,calc(100cqi / 11.9),12.8px);line-height:1.64;letter-spacing:.004em;color:var(--text)}.ct-quote .ct-ln{display:block;white-space:nowrap}@container (max-width:126px){.ct-quote p{font-size:10.5px;line-height:1.6;text-wrap:balance}.ct-quote .ct-ln{display:inline;white-space:normal}}@container (min-width:200px){.ct-quote p{font-size:15px;font-size:min(15.5px,calc(100cqi / 27));line-height:1.68;white-space:nowrap}.ct-quote .ct-ln{display:inline}}
    #countryFoot{margin-top:8px;font-family:'Noto Serif SC',serif}
    .ct{perspective:1200px}
    /* arrows both sides */.ct-arrow{position:absolute;bottom:6px;z-index:3;color:var(--ct-ring);font-size:14px;pointer-events:none;animation:ctNudge 1.8s ease-in-out infinite}.ct-arrow.r{right:10px}.ct-arrow.l{left:10px;animation-name:ctNudgeL}.ct-arrow[hidden]{display:none}@media (min-width:900px){.ct-arrow{bottom:15px}.ct-arrow.r{right:34px}.ct-arrow.l{left:34px}}@keyframes ctNudge{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}@keyframes ctNudgeL{0%,100%{transform:translateX(0)}50%{transform:translateX(-3px)}}@media (prefers-reduced-motion:reduce){.ct-arrow{animation:none}}.ct-edge{position:absolute;top:0;bottom:0;width:30px;z-index:6;background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
    .ct-edge.l{left:0}.ct-edge.r{right:0}
    .ct-flip{position:absolute;top:5px;bottom:5px;width:calc(50% - 5px);z-index:8;pointer-events:none;transform-style:preserve-3d}
    .ct-flip.next{right:5px;transform-origin:left center;animation:ctFlipNext .62s cubic-bezier(.3,.6,.3,1) forwards}
    .ct-flip.prev{left:5px;transform-origin:right center;animation:ctFlipPrev .62s cubic-bezier(.3,.6,.3,1) forwards}
    .ct-face{position:absolute;inset:0;background:var(--ct-leaf);box-shadow:0 6px 18px rgba(50,30,10,.35);overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden}
    .ct-face .ct-leaf{height:100%}
    .ct-back{transform:rotateY(180deg)}
    .ct-face::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.28),transparent 45%,rgba(255,255,255,.25) 70%,rgba(0,0,0,.18));animation:ctShade .62s ease forwards}
    @keyframes ctFlipNext{from{transform:rotateY(0)}to{transform:rotateY(-180deg)}}
    @keyframes ctFlipPrev{from{transform:rotateY(0)}to{transform:rotateY(180deg)}}
    @keyframes ctShade{0%{opacity:.2}50%{opacity:1}100%{opacity:.2}}
    @media (prefers-reduced-motion:reduce){.ct-flip{display:none}}
    @media (min-width:900px){.ct{padding:6px}.ct-flip{top:6px;bottom:6px;width:calc(50% - 6px)}.ct-flip.next{right:6px}.ct-flip.prev{left:6px}.ct-in::before{width:56px}.ct-leaf{padding:16px 38px 12px 32px}.ct-r{padding:16px 32px 12px 38px}.ct-row{padding:11px 6px;min-height:41px}.ct-nm{font-size:15px}.ct-n{font-size:15px}.ct-fo{padding-top:8px;font-size:12px}.ct-quote{padding-left:0;padding-right:0;margin-left:-30px;margin-right:-24px}}
    @media (max-width:380px){.ct-leaf{padding:4px 12px 3px 7px}.ct-r{padding:4px 7px 3px 12px}}
    .ct-book{margin:0 auto;border-radius:2px;box-shadow:0 0 0 1px var(--ct-edge-a),0 0 0 2px var(--ct-edge-b),0 0 0 3px var(--ct-edge-a)}
    .ct-page{background-color:var(--ct-leaf);overflow:hidden;transition:background-color .2s ease}
    .ct-page.l{background-image:linear-gradient(90deg,transparent 80%,var(--ct-gut-a) 93%,var(--ct-gut-b) 100%)}
    .ct-page.r{background-image:linear-gradient(270deg,transparent 80%,var(--ct-gut-a) 93%,var(--ct-gut-b) 100%)}
    .ct-page .ct-leaf{height:100%}
    button.ct-arrow{background:none;border:0;padding:6px 8px;cursor:pointer;font-family:inherit;z-index:10}
    .ct-arrow:focus-visible{outline:2px solid var(--accent);outline-offset:-2px;border-radius:4px}
    @media (prefers-reduced-motion:reduce){.ct *,.ct{transition:none!important;animation:none!important}}


    /* ===== Chart ===== */
    .chart-wrap {
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      box-shadow: var(--card-shadow);
      border-radius: 12px;
      padding: 1.25rem;
      margin-bottom: 1.5rem;
      transition: background 0.2s ease, border-color 0.2s ease;
    }

    .chart-container {
      position: relative;
      height: 160px;
    }

    /* ===== Filters ===== */
    .filters {
      display: block;
      margin-bottom: 1.5rem;
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      box-shadow: var(--card-shadow);
      border-radius: 12px;
      padding: 1.25rem;
    }

    .filter-label { cursor: pointer;
      flex: 1 1 auto;
      font-family: 'Noto Serif SC', serif;
      font-size: 15px;
      color: var(--text);
      letter-spacing: 0.06em;
      font-weight: 700;
      line-height: 1;
      margin-bottom: 0.5rem;
    }

    .filter-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.04em;
      padding: 5px 14px;
      border-radius: 9999px;
      border: 1px solid var(--border);
      background: var(--bg-card);
      color: var(--text);
      cursor: pointer;
      transition: all 0.15s;
      -webkit-tap-highlight-color: transparent;
    }
    .filter-btn:focus { outline: none; }
    .filter-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

    @media (hover: hover) and (pointer: fine) {
    .filter-btn:hover {
      border-color: var(--text);
      color: var(--text);
    }
    }

    .filter-btn.active {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }

    /* ===== Cover Wall ===== */
    .wall-section {
      margin-top: 2rem;
      border-top: 1px solid var(--border);
      padding-top: 1.5rem;
    }

    .wall-header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      margin-bottom: 1.25rem;
    }

    #wall-count, #booklist-count { font-family: 'Noto Serif SC', serif; font-weight: 600; }
    #booklist-count { font-size: 11px; color: var(--text-muted); letter-spacing: 0.1em; white-space: nowrap; }
    .wall-header h2 {
      font-family: 'Noto Serif SC', serif;
      font-size: 1.1rem;
      font-weight: 700;
      letter-spacing: 0.06em;
    }

    /* 点击“书影留存”导出墙面图片（见 export-wall.js） */
    .wall-header h2.wall-export {
      cursor: pointer;
    }

    .wall-header h2.wall-export:hover {
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .wall-header h2.wall-exporting {
      opacity: 0.45;
      cursor: wait;
    }

    .wall-header span {
      font-size: 11px;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.1em;
      font-weight: 600;
    }



    /* 书影留存排序 */
    .wall-sort{display:inline-flex;border:1px solid var(--border);border-radius:999px;background:var(--bg-card);padding:2px;gap:2px}
    .wall-sort button{font-family:inherit;font-size:11px;font-weight:600;color:var(--text-muted);background:none;border:0;border-radius:999px;padding:3px 9px;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:color .15s ease,background-color .15s ease}
    .wall-sort button.active{background:var(--text);color:var(--bg-card)}
    @media (hover:hover) and (pointer:fine){.wall-sort button:not(.active):hover{color:var(--text)}}
    .wall-sort button:focus{outline:none}
    .wall-sort button:focus-visible{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--accent)}
    .wall-header{gap:8px}.wall-header h2{flex:none;white-space:nowrap}#wall-count{white-space:nowrap}.wall-head-r,.booklist-head-r{gap:6px;flex:none}.wall-sort{flex:none;gap:1px;padding:2px}.wall-sort button{font-size:11px;line-height:1.2;padding:3px 6px;white-space:nowrap}.wall-fold{position:relative;flex:none;gap:0;padding:7px 8px;white-space:nowrap}.wall-fold span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}.booklist-title{white-space:nowrap}

    /* 书影留存折叠 */
    .wall-head-r { display:flex; align-items:center; gap:12px; }
    /* wall buttons sync */.wall-fold {
      display:inline-flex; align-items:center; gap:6px;
      font-family:inherit; font-size:11px; font-weight:600;
      color:var(--text-muted); background:var(--bg-card);
      border:1px solid var(--border); border-radius:999px;
      padding:4px 11px 4px 12px; cursor:pointer;
      -webkit-tap-highlight-color:transparent; touch-action:manipulation;
      transition:color .15s ease,border-color .15s ease;
    }
    @media (hover:hover) and (pointer:fine){ .wall-fold:hover{ color:var(--text); } }
    .wall-fold:focus{ outline:none; }
    .wall-fold:focus-visible{ box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--accent); }
    .wall-fold i{
      width:7px;height:7px;flex:none;
      border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;
      transform:rotate(-135deg) translate(-1px,-1px);
      transition:transform .35s ease;
    }
    .wall-section.folded .wall-fold i{ transform:rotate(45deg) translate(-1px,-1px); }
    .wall-header{ transition:margin-bottom .35s ease; }
    .wall-section.folded .wall-header{ margin-bottom:0; }
    .wall-body{
      display:grid; grid-template-rows:1fr;
      transition:grid-template-rows .45s cubic-bezier(.25,.8,.35,1),opacity .3s ease,visibility 0s;
    }
    .wall-body-in{ overflow:hidden; min-height:0; }
    .wall-section.folded .wall-body{
      grid-template-rows:0fr; opacity:0; visibility:hidden;
      transition:grid-template-rows .45s cubic-bezier(.25,.8,.35,1),opacity .25s ease,visibility 0s .45s;
    }
    @media (prefers-reduced-motion:reduce){
      .wall-body,.wall-section.folded .wall-body,.wall-header,.wall-fold i{ transition:none; }
    }

    #cover-wall {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }

    @media (min-width: 600px) {
      #cover-wall { grid-template-columns: repeat(5, 1fr); gap: 12px; }
    }

    @media (min-width: 900px) {
      #cover-wall { grid-template-columns: repeat(5, 1fr); gap: 14px; }
    }

    .cover-link {
      display: block;
      border-radius: 8px;
      overflow: hidden;
      background: var(--bg-alt);
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }

    .cover-link:hover {
      transform: scale(1.03);
      box-shadow: var(--card-shadow-hover);
    }

    .cover-img-wrap { position: relative; }
    .cover-img-wrap img { display: block; width: 100%; height: auto; }

    .cover-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0,0,0,0.85) 30%, transparent 70%);
      opacity: 0;
      transition: opacity 0.25s ease;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 10px 9px;
    }

    .cover-link:hover .cover-overlay { opacity: 1; }
    .cover-title { font-size: 11px; font-weight: 600; color: #fff; line-height: 1.3; margin-bottom: 2px; }
    .cover-author { font-size: 9px; color: rgba(255,255,255,0.7); margin-bottom: 3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .cover-rating { font-size: 11px; color: #f5a623; }

    /* ===== Collapsible Book List ===== */
    .booklist-section {
      margin-top: 1.5rem;
      background: var(--bg-card);
      border: 1px solid var(--border-card);
      box-shadow: var(--card-shadow);
      border-radius: 12px;
      overflow: hidden;
      transition: border-color 0.2s ease;
    }

    /* 书籍清单标题行：排序胶囊 + 收起/展开与书影留存同款（.wall-sort/.wall-fold） */
    .booklist-head {
      background: var(--toggle-bg);
      padding: 12px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .booklist-title {
      font-family: 'Noto Serif SC', serif;
      font-size: 15px;
      font-weight: 700;
      color: var(--text);
      letter-spacing: 0.06em;
      flex: none;
    }

    .booklist-head-r { display: flex; align-items: center; gap: 12px; }
    .booklist-fold[aria-expanded="false"] i { transform: rotate(45deg) translate(-1px,-1px); }
    @media (max-width: 520px) {
      .booklist-head { padding: 12px; gap: 6px; }
      .booklist-head-r { gap: 6px; }
    }

    .booklist-content { display: none; padding: 0; }
    .booklist-content.open { display: block; }

    .book-row {
      background: var(--bg-card);
      border-top: 1px solid var(--border);
      padding: 14px 18px;
    }

    .book-row:first-child { border-top: none; }

    .book-info { /* block layout; dates float right inside */ }

    .book-title {
      font-family: 'Noto Serif SC', serif;
      font-size: 14px;
      font-weight: 700;
      color: var(--text);
      margin-bottom: 3px;
      line-height: 1.4;
    }

    .book-title-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 3px;
    }

    .book-title-row .book-title { margin-bottom: 0; }

    .report-btn {
      display: inline-flex;
      align-items: center;
      padding: 2px 10px;
      border: 1px solid var(--accent);
      border-radius: 999px;
      color: var(--accent);
      font-size: 11px;
      font-weight: 600;
      text-decoration: none;
      white-space: nowrap;
      transition: background 0.15s, color 0.15s;
    }

    .report-btn:hover {
      background: var(--accent);
      color: var(--bg);
    }

    .book-author {
      font-size: 11px;
      color: var(--text-muted);
      margin-bottom: 8px;
      font-weight: 500;
    }

    .book-review {
      font-size: 12px;
      color: var(--text-secondary);
      line-height: 1.6;
      margin-top: 8px;
      word-break: break-word;
      overflow-wrap: break-word;
      clear: right;
    }

    .review-more-btn {
      background: none;
      border: none;
      padding: 4px 0;
      font-family: inherit;
      font-size: 11px;
      font-weight: 600;
      color: var(--accent);
      cursor: pointer;
      margin-top: 4px;
      transition: color 0.15s;
    }

    .review-more-btn:hover { color: var(--accent-hover); }

    .book-meta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

    .month-tag {
      font-size: 10px;
      padding: 2px 8px;
      border-radius: 9999px;
      font-weight: 600;
      letter-spacing: 0.04em;
    }

    .star-rating { font-size: 11px; letter-spacing: 1px; }

    .star-filled {
      background: linear-gradient(to right, #f5a623 100%, #f5a623 100%);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .star-half {
      background: linear-gradient(to right, #f5a623 0%, #f5a623 50%, var(--star-empty) 50%, var(--star-empty) 100%);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .star-empty { color: var(--star-empty); }
    .rating-num { font-size: 10px; color: var(--text-muted); font-weight: 600; }
    .pages-tag { font-size: 10px; color: var(--text-muted); }

    .book-dates {
      float: right;
      margin-left: 12px;
      margin-bottom: 4px;
      font-size: 10px;
      color: var(--text-muted);
      line-height: 1.7;
      white-space: nowrap;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    }

    /* ===== Footer ===== */
    footer {
      margin-top: 2.5rem;
      padding-top: 1rem;
      font-size: 11px;
      color: var(--text-muted);
      text-align: center;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      font-weight: 500;
    }

    /* ===== Responsive ===== */
    @media (max-width: 480px) {
      /* Mobile: compact top header to match homepage (index.html) */
      body {
        padding: 1.25rem 0.75rem 1.5rem;
      }
      .title-block h1 {
        font-size: 1.55rem;
      }
    }

    /* ===== Book Notes Panel ===== */
    .panel-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.3);
      z-index: 999;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s ease, visibility 0s 0.3s;
      pointer-events: none;
    }
    .panel-overlay.active {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transition: opacity 0.3s ease, visibility 0s 0s;
    }
    html[data-theme="dark"] {
      .panel-overlay { background: rgba(0, 0, 0, 0.5); }
    }

    .book-panel {
      position: fixed;
      top: 0;
      right: 0;
      width: min(480px, 90vw);
      height: 100vh;
      background: var(--bg);
      z-index: 1000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      display: flex;
      flex-direction: column;
      box-shadow: -4px 0 24px rgba(0, 0, 0, 0.1);
    }
    .book-panel.active {
      transform: translateX(0);
    }

    .panel-close {
      position: absolute;
      top: 16px;
      right: 16px;
      background: none;
      border: none;
      font-size: 20px;
      color: var(--text-muted);
      cursor: pointer;
      padding: 4px 8px;
      z-index: 2;
      transition: color 0.15s;
    }
    .panel-close:hover { color: var(--text); }

    .panel-header {
      display: flex;
      gap: 16px;
      padding: 24px 24px 16px;
      border-bottom: 1px solid var(--border);
    }
    .panel-cover {
      width: 80px;
      height: 110px;
      border-radius: 4px;
      object-fit: cover;
      flex-shrink: 0;
    }
    .panel-book-info {
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-width: 0;
    }
    .panel-title {
      font-size: 16px;
      font-weight: 600;
      color: var(--text);
      line-height: 1.4;
      margin-bottom: 4px;
    }
    .panel-author {
      font-size: 11px;
      color: var(--text-secondary);
      margin-bottom: 0;
    }
    .panel-report-btn {
      align-self: flex-start;
      margin-bottom: 8px;
    }
    .panel-rating { margin-top: 5px;
      font-size: 11px;
      color: var(--text-muted);
    }
    .panel-rating-score {
      font-weight: 600;
      color: var(--text);
    }

    .panel-body {
      flex: 1;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-gutter: stable;
      padding: 0 24px 24px;
    }

    .panel-section {
      padding: 16px 0;
      border-bottom: 1px solid var(--border);
    }
    .panel-section:last-child { border-bottom: none; }

    .panel-section-title {
      font-size: 11px;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.1em;
      font-weight: 600;
      margin-bottom: 10px;
    }

    .panel-summary-toggle {
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      user-select: none;
    }
    .panel-summary-arrow {
      font-size: 10px;
      color: var(--text-muted);
      transition: transform 0.2s;
    }
    .panel-summary-text {
      font-size: 13px;
      line-height: 1.7;
      color: var(--text-secondary);
      margin-top: 8px;
    }
    .panel-summary-text.collapsed {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .panel-review-card {
      background: var(--bg-alt);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 14px 16px;
      margin-top: 8px;
    }
    .panel-review-text {
      font-size: 14px;
      line-height: 1.7;
      color: var(--text);
    }
    .panel-review-text.collapsed {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .panel-review-toggle {
      background: none;
      border: none;
      font-size: 12px;
      font-weight: 600;
      color: var(--accent);
      cursor: pointer;
      margin-top: 6px;
      padding: 0;
    }

    .panel-tabs {
      display: flex;
      gap: 0;
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      background: var(--bg);
      z-index: 1;
    }
    .panel-tab {
      flex: 1;
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      padding: 10px 4px;
      font-family: inherit;
      font-size: 13px;
      font-weight: 500;
      color: var(--text-muted);
      cursor: pointer;
      transition: color 0.15s, border-color 0.15s;
      text-align: center;
    }
    .panel-tab:hover { color: var(--text-secondary); }
    .panel-tab.active {
      color: var(--text);
      border-bottom-color: var(--text);
    }

    .panel-tab-content {
      display: none;
      padding: 12px 0;
      min-height: 100px;
    }
    .panel-tab-content.active { display: block; }

    .panel-note-item {
      padding: 10px 0;
      border-bottom: 1px solid var(--border);
    }
    .panel-note-item:last-child { border-bottom: none; }
    .panel-note-text {
      font-size: 14px;
      line-height: 1.7;
      color: var(--text);
    }
    .panel-note-chapter {
      font-size: 11px;
      color: var(--text-muted);
      margin-top: 4px;
    }
    .panel-note-count {
      font-size: 11px;
      color: var(--text-muted);
      margin-top: 4px;
    }

    .panel-quote {
      border-left: 3px solid var(--border);
      background: var(--bg-alt);
      padding: 8px 12px;
      margin-bottom: 8px;
      font-size: 13px;
      color: var(--text-secondary);
      line-height: 1.6;
      border-radius: 0 4px 4px 0;
    }

    .panel-thought-content {
      font-size: 14px;
      line-height: 1.7;
      color: var(--text);
      margin-top: 6px;
    }

    .panel-empty {
      text-align: center;
      padding: 2rem 1rem;
      color: var(--text-muted);
      font-size: 13px;
    }

    /* Back button (mobile only) */
    .panel-back-btn {
      display: none;
    }

    /* Mobile: full-screen push from right */
    @media (max-width: 599px) {
      .panel-overlay { display: none; }
      .panel-back-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        position: sticky;
        top: 0;
        left: 0;
        width: 44px;
        height: 44px;
        padding-top: env(safe-area-inset-top, 0);
        background: color-mix(in srgb, var(--bg) 80%, transparent);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        border: none;
        font-size: 24px;
        color: var(--text);
        cursor: pointer;
        z-index: 10;
        padding-left: 0;
        padding-right: 0;
        flex-shrink: 0;
      }
      .book-panel {
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        height: 100dvh;
        border-radius: 0;
        transform: translateX(100%);
        box-shadow: none;
        overflow-y: auto;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
      }
      .book-panel.active { transform: translateX(0); }
      .panel-close { display: none; }
      .panel-header { padding: 12px 20px 14px; }
      .panel-body { flex: 1; padding: 0 20px 20px; overflow: visible; }
      .panel-cover { width: 60px; height: 82px; }
    }
    /* ===== 封面墙横条 ===== */
    @property --r { syntax: '<length>'; inherits: true; initial-value: 0px; }
    .cover-bar {
      --wall-base: #f1eade; --wall-veil: rgba(244, 242, 239, 0.80); --wall-text: #1a1817;
      --wall-halo: 0 0 10px rgba(255, 255, 255, 0.95), 0 0 3px rgba(255, 255, 255, 0.9);
      --wall-color-filter: saturate(0.95) brightness(1.2); --wall-color-opacity: 0.62;
    }
    html[data-theme="dark"] {
      .cover-bar {
        --wall-base: #1c1917; --wall-veil: rgba(28, 25, 23, 0.76); --wall-text: #fff;
        --wall-halo: 0 1px 8px rgba(0, 0, 0, 0.75);
        --wall-color-filter: brightness(0.68); --wall-color-opacity: 1;
      }
    }
    .global-summary.cover-bar {
      flex-wrap: nowrap; background: var(--bg-card); /* 封面未加载时占位与年度卡同色 */
      border-color: var(--border-strong);
      --x: 50%; --y: 50%; --spot: 220px; transition: --r 0.5s ease, background-color 0.8s ease; /* 占位暖白到墙底色渐变，防瞬间变灰 */
    }
    .global-summary.cover-bar:has(img) { background: var(--wall-base); }
    .cover-bar.lit { --r: var(--spot); }
    .cover-bar:focus-within { --r: 2400px; }
    /* 格子比例锁定封面中位宽高比 0.692，封面完整显示不裁切；横条高度由封面墙撑起，随宽度走 */
    .wall-color, .wall::after, .summary-nums { position: absolute; inset: 0; }
    .wall { display: grid; grid-template-columns: repeat(16, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); }
    .wall-bw { position: relative; flex: 1; aspect-ratio: 5.536; } /* 16 列 × 0.692 ÷ 2 行，数据未到时先占位 */
    .wall img { width: 100%; aspect-ratio: 0.692; object-fit: contain; }
    .wall-bw img { filter: grayscale(1) sepia(0.15); }
    .wall-bw::after { content: ''; background: var(--wall-veil); }
    .wall-color {
      filter: var(--wall-color-filter);
      opacity: var(--wall-color-opacity);
      -webkit-mask-image: radial-gradient(circle at var(--x) var(--y), #000 calc(var(--r) * 0.35), transparent var(--r));
      mask-image: radial-gradient(circle at var(--x) var(--y), #000 calc(var(--r) * 0.35), transparent var(--r));
    }
    .wall img.wall-swapping { transition: opacity 0.6s ease; }
    /* 三个数字左下角一行小字，像图注，封面墙是主角（对齐首页） */
    .summary-nums {
      display: flex; justify-content: flex-end; align-items: flex-end;
      padding: 0 14px 10px; gap: 16px; text-shadow: var(--wall-halo); pointer-events: none;
    }
    .cover-bar .summary-value { color: var(--wall-text); font-size: 1.05rem; line-height: 1.25; }
    /* 年初书少（有封面 1–7 本）：整张横幅卡片不显示 */
    .global-summary.cover-bar.cover-bar-plain { display: none; }
    @media (max-width: 520px) {
      .global-summary.cover-bar { --spot: 150px; }
      .wall { grid-template-columns: repeat(8, minmax(0, 1fr)); }
      .wall-bw { aspect-ratio: 2.768; } /* 8 列 × 0.692 ÷ 2 行 */
      .wall img:nth-child(n+17) { display: none; }
    }
    @media (prefers-reduced-motion: reduce) { .global-summary.cover-bar { transition: none; } }
    .global-summary { position: relative; display: flex; border-radius: 14px; overflow: hidden; border: 1px solid var(--border-strong); margin-bottom: 1.5rem; cursor: pointer; touch-action: pan-y; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; }
    .global-summary.cover-bar { isolation: isolate; contain: paint; }
    .summary-value { font-family: 'DM Serif Display', serif; font-weight: 700; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
    .unit { font-family: 'DM Serif Display', 'Noto Serif SC', serif; font-size: 0.75em; font-weight: 900; }

    button.country-badge { font-family: inherit; color: inherit; cursor: pointer; }
    button.country-badge[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: #fff; }
    button.country-badge[aria-pressed="true"] .country-count { color: #fff; }
    button.country-badge:disabled { opacity: .35; cursor: default; }
    #clearPicked { border-color: var(--accent); color: var(--accent); }

    /* ===== 墨纸版：封面铺满标题卡背景（点统计「页」切换墨纸/窗景，与首页共用选择） ===== */
    .masthead-card { position: relative; }
    .masthead-toggle-label { cursor: pointer; pointer-events: auto; position: relative; z-index: 3; }
    .masthead-card.cover-bg {
      overflow: hidden; padding: 0; aspect-ratio: 3.691;
      --wall-color-filter: saturate(1.05) brightness(1) contrast(1.02); --wall-color-opacity: 1;
    }
    .masthead-card.cover-bg header { position: relative; z-index: 4; min-height: 0; margin: 0; padding: 22px 22px 0; pointer-events: none; }
    .masthead-card.cover-bg .title-block a { pointer-events: auto; }
    .masthead-card.cover-bg .title-block h1 { line-height: 1; text-shadow: 0 1px 0 rgba(255,255,255,0.55), 0 0 14px rgba(250,249,246,0.75); }
    .masthead-card.cover-bg .title-block p { color: #6f6a61; transform: translateY(-4px); /* 下边缘与第一行封面下边缘对齐 */ }
    .masthead-card.cover-bg .year-badge { color: rgba(26,24,23,0.20); font-weight: 900; inset-block-start: 11px; inset-inline-end: 22px; transform: translateZ(0); }
    .masthead-card.cover-bg .global-summary { position: absolute; inset: 0; border: 0; border-radius: 0; margin: 0; }
    .masthead-card.cover-bg .wall { grid-template-rows: repeat(3, minmax(0, 1fr)); height: 100%; }
    .masthead-card.cover-bg .wall-bw { display: none; }
    .masthead-card.cover-bg .cover-bar { --wall-color-filter: saturate(1) brightness(1.01) contrast(0.85); --wall-color-opacity: 0.83; }
    .masthead-card.cover-bg .wall-color { -webkit-mask-image: none; mask-image: none; }
    .masthead-card.cover-bg .wall img { height: 100%; min-height: 0; aspect-ratio: auto; object-fit: cover; }
    .masthead-card.cover-bg .wall img:nth-child(n+49) { display: none; }
    .masthead-card.cover-bg .wall-color img { filter: grayscale(1) sepia(0.15); opacity: 0.5; transition: filter 0.6s ease, opacity 0.6s ease; }
    .masthead-card.cover-bg .wall-color img.on { filter: none; opacity: 1; }
    .masthead-card.cover-bg .wall-color img.no-trans { transition: none; }
    .masthead-card.cover-bg .cover-bar:focus-within .wall-color img { filter: none; opacity: 1; }
    /* 窗景版搜索：撤掉光斑遮罩，逐格彩色层渐变显隐（命中渐入彩色，其余灰白） */
    .masthead-card:not(.cover-bg) .cover-bar.searching .wall-color { -webkit-mask-image: none; mask-image: none; }
    .masthead-card:not(.cover-bg) .cover-bar.searching .wall-color img { opacity: 0; transition: opacity 0.6s ease; }
    .masthead-card:not(.cover-bg) .cover-bar.searching .wall-color img.on { opacity: 1; }
    @media (prefers-reduced-motion: reduce) {
      .masthead-card:not(.cover-bg) .cover-bar.searching .wall-color img { transition: none; }
    }
    .masthead-card.cover-bg .global-summary::after {
      content: ''; display: block; position: absolute; inset: 0; z-index: 2; pointer-events: none; opacity: 1;
      background: radial-gradient(ellipse 55% 45% at 22% 18%, rgba(250,249,246,0.75), rgba(250,249,246,0.25) 55%, transparent 75%), rgba(250,249,246,0.05);
    }
    .masthead-card.cover-bg .summary-nums { z-index: 3; padding: 0 22px 16px; text-shadow: 0 1px 0 rgba(255,255,255,0.8), 0 0 12px rgba(250,249,246,0.9), 0 0 22px rgba(250,249,246,0.7); }
    /* 书少横幅隐藏时墨纸版退回普通标题卡 */
    .masthead-card.cover-bg:has(> .cover-bar-plain) { aspect-ratio: auto; padding: 22px; }
    .masthead-card.cover-bg:has(> .cover-bar-plain) header { padding: 0; }
    /* 窗景版显式声明，防止 Safari 切换后残留墨纸版格高 */
    .masthead-card:not(.cover-bg) { aspect-ratio: auto; }
    .masthead-card:not(.cover-bg) .global-summary { position: relative; inset: auto; }
    .masthead-card:not(.cover-bg) .wall { grid-template-rows: repeat(2, minmax(0, 1fr)); height: auto; align-content: start; }
    .masthead-card:not(.cover-bg) .wall-bw { height: auto; aspect-ratio: 5.536; }
    .masthead-card:not(.cover-bg) .wall img { height: 100%; min-height: 0; aspect-ratio: 0.692; object-fit: contain; object-position: center; }
    .masthead-card:not(.cover-bg) .wall-color { top: 0; left: 0; right: 0; bottom: auto; height: 100%; }
    .masthead-card:not(.cover-bg) .wall img:nth-child(n+33) { display: none; }
    html[data-theme="dark"] {
      .masthead-card.cover-bg .title-block h1 { text-shadow: 0 1px 8px rgba(0,0,0,0.55); }
      .masthead-card.cover-bg .title-block p { color: #b8b2aa; }
      .masthead-card.cover-bg .year-badge { color: rgba(255,255,255,0.20); }
      .masthead-card.cover-bg { --wall-color-filter: saturate(1.05) brightness(1) contrast(1.02); --wall-color-opacity: 1; }
      .masthead-card.cover-bg .global-summary::after { background: radial-gradient(ellipse 50% 41% at 22% 18%, rgba(15,15,17,0.35), rgba(15,15,17,0.14) 55%, transparent 75%), rgba(15,15,17,0.05); }
      .masthead-card.cover-bg .summary-nums { text-shadow: 0 1px 8px rgba(0,0,0,0.75); }
    }
    @media (max-width: 520px) {
      .masthead-card.cover-bg { aspect-ratio: 1.845; }
      .masthead-card.cover-bg header { padding: 18px 20px 0; }
      .masthead-card.cover-bg .title-block p { transform: translateY(-2px); }
      .masthead-card.cover-bg .year-badge { inset-block-start: 12px; inset-inline-end: 20px; }
      .masthead-card.cover-bg .summary-nums { padding: 0 20px 12px; }
      .masthead-card.cover-bg .wall img:nth-child(n+17) { display: block; }
      .masthead-card.cover-bg .wall img:nth-child(n+25) { display: none; }
      .masthead-card:not(.cover-bg) .wall-bw { aspect-ratio: 2.768; }
      .masthead-card.cover-bg:has(> .cover-bar-plain) { padding: 18px; }
    }
    /* ===== 翻页钟：墨纸版随机格子翻页 ===== */
    .flip { position: absolute; z-index: 1; perspective: 200px; pointer-events: none; }
    .flip::after { content: ''; position: absolute; left: 0; right: 0; top: calc(50% - 0.5px); height: 1px; background: #000; opacity: 0.3; z-index: 5; animation: flipSeam 1s linear forwards; }
    .flip-half { background: var(--wall-base); filter: saturate(1) brightness(1.01) contrast(0.85); opacity: 1; position: absolute; left: 0; right: 0; height: 50%; overflow: hidden; -webkit-backface-visibility: hidden; backface-visibility: hidden; }
    .flip-half > img { position: absolute; left: 0; width: 100%; height: 200%; object-fit: cover; display: block; }
    .flip-top { top: 0; transform-origin: 50% 100%; }
    .flip-top > img { top: 0; }
    .flip-bottom { bottom: 0; transform-origin: 50% 0; }
    .flip-bottom > img { bottom: 0; }
    .flip-half::after { content: ''; position: absolute; inset: 0; background: #000; opacity: 0; }
    .flip-static { z-index: 1; }
    .flip-flap-top { z-index: 3; animation: flipTop 0.46s ease-in forwards; }
    .flip-flap-top::after { animation: flipShadeIn 0.46s ease-in forwards; }
    .flip-flap-bottom { z-index: 2; transform: rotateX(90deg); animation: flipBottom 0.46s 0.46s ease-out forwards; }
    .flip-flap-bottom::after { opacity: 0.5; animation: flipShadeOut 0.46s 0.46s ease-out forwards; }
    @keyframes flipTop { to { transform: rotateX(-90deg); } }
    @keyframes flipBottom { to { transform: rotateX(0deg); } }
    @keyframes flipShadeIn { to { opacity: 0.5; } }
    @keyframes flipShadeOut { to { opacity: 0; } }
    @keyframes flipSeam { 0%, 85% { opacity: 0.3; } 100% { opacity: 0; } }
    .masthead-card.cover-bg .flip-half > img.look-g { filter: grayscale(1) sepia(0.15); opacity: 0.415; } /* 与静止灰同配方：灰度50%压墙底色 */
    .masthead-card.cover-bg .flip-half > img.look-c { filter: none; opacity: 0.83; } /* 与静止彩色同滤镜 */
    .masthead-card.cover-bg .flip-half > img.look-c-in { filter: none; opacity: 0.83; } /* 翻入的彩色半页；浅色与 look-c 相同 */
    html[data-theme="dark"] {
      /* 暗色灰→彩：彩色先以灰格亮度（41.5%）出现，再平滑升到 83%，避免先提亮再变彩 */
      .masthead-card.cover-bg .flip-half > img.look-c-in { animation: lookCIn 0.8s ease 0.15s both; }
      @keyframes lookCIn { from { opacity: 0.415; } to { opacity: 0.83; } }
    }


  
    /* ===== 主题三段按钮 + 下拉露出搜索行（iOS 式） ===== */
    .search-reveal { max-height: 0; overflow: hidden; opacity: 0; transition: max-height 0.35s ease, opacity 0.3s ease, margin 0.35s ease; margin-bottom: 0; }
    body.search-open .search-reveal { max-height: 72px; opacity: 1; margin-bottom: 1rem; overflow: visible; }
    .search-row { display: flex; gap: 10px; align-items: center; }
    .search-row .search-wrap { flex: 1; margin-bottom: 0; }
    .theme-seg { display: flex; flex: none; background: var(--toggle-bg, #f1ece3); border: 1px solid var(--border-strong); border-radius: 999px; padding: 3px; gap: 2px; }
    .theme-seg button { border: 0; background: transparent; width: 34px; height: 28px; border-radius: 999px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); cursor: pointer; padding: 0; }
    .theme-seg button svg { width: 16px; height: 16px; }
    html[data-theme="dark"] .theme-seg { background: #1c1c20; }
    .theme-seg button.on { background: var(--bg-card); color: var(--text); box-shadow: var(--card-shadow); }
    @media (prefers-reduced-motion: reduce) { .search-reveal { transition: none; } }
  
    /* ===== 每月阅读量书堆图（交接文档设计，多选适配） ===== */
    .ms{color:var(--text);font-family:"Songti SC","Noto Serif SC",serif}
    .ms-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-top:-8px}
    .ms-t{font-family:'Noto Serif SC',serif;font-size:15px;color:var(--text);letter-spacing:.06em;font-weight:700;flex:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
    .ms-r{font-family:"Songti SC","Noto Serif SC",serif;font-size:13px;color:var(--text-muted);white-space:nowrap;line-height:1;margin-top:0}
    .ms-r b{font-size:30px;font-weight:600;color:var(--text);margin:0 3px}
    .ms-g{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:2px;margin-top:10px;padding:0 3px}
    .ms-m{all:unset;cursor:pointer;display:flex;flex-direction:column;-webkit-tap-highlight-color:transparent}
    .ms-s{height:var(--shelf-h,118px);display:flex;flex-direction:column-reverse;align-items:center}
    .ms-s svg{display:block;flex:none;max-width:30px;height:13px;overflow:visible;position:relative;filter:drop-shadow(0 1px .6px rgba(60,40,20,.28));transition:opacity .3s,filter .3s,transform .3s}
    .ms-s span{font-size:11px;color:var(--text-muted);line-height:18px}
    .ms-s .rb{opacity:0;transition:opacity .3s}
    .ms-w{height:8px;margin-top:0;border-radius:2px;background:linear-gradient(#E4D3B4 0 2px,#C7AD84 2px,#AD9069);box-shadow:0 5px 7px -2px rgba(90,62,30,.28)}
    html[data-theme="dark"] .ms-w{background:linear-gradient(#5a4a33 0 2px,#453723 2px,#332818)}
    .ms-ls{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:2px;padding:0 3px;margin-top:9px;font-size:11px;font-family:'DM Serif Display',Georgia,serif;letter-spacing:.02em;color:var(--text-muted);text-align:center}
    .ms-g.has svg{opacity:.38;filter:saturate(.25)}
    .ms-g.has .ms-m.on svg{opacity:1;filter:drop-shadow(0 2px 2px rgba(60,40,20,.35));transform:translateY(-3px)}
    .ms-g .ms-m.on .rb{opacity:1}
    .ms-g .ms-m.on .rb-new{transform-box:fill-box;transform-origin:50% 0;animation:rbGrow .55s cubic-bezier(.25,.8,.35,1) both}
    @keyframes rbGrow{from{transform:scaleY(.08);opacity:0}15%{opacity:1}60%{transform:scaleY(1.06)}to{transform:scaleY(1);opacity:1}}
    /* 筛选后数量变化的月份：书自下而上逐本垒起（参数同 shelf-anim-preview）；用 translate 独立属性，不冲掉桌面 scaleX/选中上移的 transform；--ms-o 保住未选月份淡化终态 */
    .ms-g.has svg{--ms-o:.38}
    .ms-g.has .ms-m.on svg{--ms-o:1}
    @keyframes stackIn{0%{translate:0 -16px;opacity:0}60%{opacity:var(--ms-o,1)}82%{translate:0 1.5px}100%{translate:0 0;opacity:var(--ms-o,1)}}
    .ms-s svg.stack-in{animation:stackIn .38s cubic-bezier(.25,.8,.35,1) both;animation-delay:calc(var(--k,0)*45ms)}
    @media (prefers-reduced-motion:reduce){.ms-s svg.stack-in{animation:none}}
    .ms-m.on span{color:var(--text);font-weight:700;transform:translateY(-3px)}
    .ms-ls .on{color:var(--text);font-weight:700}
    .ms-m:focus-visible{outline:2px solid var(--accent);border-radius:4px}
    .ms-f{font-size:11px;color:var(--text-muted);margin-top:10px;text-align:right}
    @media (prefers-reduced-motion:reduce){.ms-s svg,.ms-s .rb{transition:none;animation:none}}
  
    /* 书影留存筛选动画：FLIP 移位 + 淡入淡出 */
    #cover-wall { position: relative; }
    .cover-item { will-change: transform, opacity; }
    .cover-item.wall-leaving { position: absolute; pointer-events: none; z-index: 1; }
  
    @media (max-width: 520px) {
      .country-grid { gap: 6px; }
      .country-badge { padding: 4px 8px; gap: 3px; font-size: 11.5px; }
      .country-count { min-width: 1.6em; }
      .filter-btn { padding: 4px 8px; gap: 3px; font-size: 11.5px; }
    }
      .filter-btn.active .country-count { color: rgba(255,255,255,0.75); }
      .filter-btn[hidden] { display: none; }
      .country-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 12px; margin-top: -8px; }
    .country-head .section-title { margin-bottom: 0; cursor: pointer; flex: none; }
      @media (min-width: 601px) { .cover-bar .summary-value { font-size: calc(1.05rem + 4px); } }
      @media (min-width: 900px) { .ms-s{height:var(--shelf-h-d,175px)} .ms-s svg{height:19px;max-width:none;transform:scaleX(.85)} .ms-m.on svg{transform:translateY(-3px) scaleX(.85)} }
      .cover-item { min-width: 0; }
        .panel-read-time{font-size:12px;color:var(--text-muted);margin:-4px 0 10px}
    .book-title{cursor:pointer}
      .global-summary{touch-action:none}
      .year-tag{display:inline-block;font-size:10px;font-weight:600;color:var(--accent);background:var(--accent-soft);padding:1px 6px;border-radius:6px;margin-right:8px;vertical-align:1px}.panel-meta{margin:5px 0;display:flex;align-items:center;flex-wrap:wrap;gap:6px;font-size:11px;color:var(--text-muted)}.panel-dates{font-variant-numeric:tabular-nums}
      .panel-title-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.panel-title-row .panel-report-btn{margin:0;white-space:nowrap;font-size:11px;padding:1px 8px}      button{-webkit-tap-highlight-color:transparent}
          .footer-quote{text-transform:none;letter-spacing:normal;font-family:UnifrakturMaguntia,Georgia,serif;font-size:26px;line-height:1.25;color:var(--text-secondary);text-align:center;margin:0}.footer-quote small{display:block;font-style:normal;letter-spacing:.25em;font-size:10px;color:var(--text-muted);margin-top:8px}
      .title-block p.subtitle,.title-block p#subtitle,.title-block p{font-family:Georgia,"Times New Roman",serif}
      footer > a{margin-top:14px}
      a.year-badge{z-index:6;pointer-events:auto}
      .title-block .year-badge{position:static;font-family:'DM Serif Display',Georgia,serif;font-size:14px;font-weight:400;letter-spacing:.02em;color:inherit;pointer-events:auto}
      .masthead-card.cover-bg .title-block .year-badge{color:inherit;font-weight:400;transform:none}
      .masthead-card.cover-bg .year-big{display:none}
      .masthead-card:not(.cover-bg) .year-inline{display:none}
      .masthead-card:not(.cover-bg) .title-block .year-big{position:absolute;font-size:3rem;font-weight:900;letter-spacing:-1px;color:var(--year-watermark);inset-inline-end:0;inset-block-start:-0.16em}
      @media (min-width:768px){.masthead-card:not(.cover-bg) .title-block .year-big{font-size:4rem}}
      /* 桌面墨纸版：年份恢复封面墙右上角大数字，副标题旁小年份仅手机 */
      @media (min-width:900px){.masthead-card.cover-bg .year-inline{display:none}.masthead-card.cover-bg .title-block .year-big{display:block;position:absolute;font-size:4rem;font-weight:900;letter-spacing:-1px;line-height:1;color:rgba(26,24,23,0.20);inset-block-start:-11px;inset-inline-end:0;transform:translateZ(0)}html[data-theme="dark"] .masthead-card.cover-bg .title-block .year-big{color:rgba(255,255,255,0.20)}}
      html{scroll-behavior:smooth}
  
    /* ===== 筛选卡片：书脊分数尺（6.0–10.0，41格） ===== */
    .fc-ruler{margin-top:18px}
    .fc-scale{position:relative;height:14px;margin:0 8px 8px;font:11px/14px Georgia,"Times New Roman",serif;color:var(--text-muted)}
    .fc-scale span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}
    .fc-scale .fc-l{transform:none}.fc-scale .fc-r{transform:translateX(-100%)}
    .fc-wrap{position:relative;z-index:0;height:64px;margin:0 8px;touch-action:none;cursor:pointer;user-select:none;-webkit-user-select:none}
    .fc-band{position:absolute;left:0;right:0;top:0;height:20px;z-index:2;border-radius:6px;overflow:hidden;display:flex;box-shadow:var(--band-shadow)}
    .fc-seg{height:100%;background:var(--linen),linear-gradient(rgba(255,255,255,.1),rgba(0,0,0,.1)),var(--c)}
    .fc-seg.low{flex:20 0 0;--c:var(--cloth-low)}.fc-seg.mid{flex:5 0 0;--c:var(--cloth-mid)}.fc-seg.high{flex:16 0 0;--c:var(--cloth-high)}
    .fc-sheen{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(255,255,255,.36) 0,rgba(255,255,255,.1) 26%,rgba(0,0,0,0) 48%,rgba(0,0,0,.14) 78%,rgba(0,0,0,.36) 100%),linear-gradient(90deg,rgba(0,0,0,.3) 0,rgba(0,0,0,0) 5%,rgba(0,0,0,0) 95%,rgba(0,0,0,.3) 100%)}
    .fc-gilt{position:absolute;left:5px;right:5px;height:1px;background:linear-gradient(90deg,var(--gilt-line),#fff3cf 50%,var(--gilt-line));opacity:.9;pointer-events:none}
    .fc-gilt.t{top:3px}.fc-gilt.b{bottom:3px}
    .fc-ticks{position:absolute;left:5px;right:5px;top:3px;height:5px;pointer-events:none;background:repeating-linear-gradient(90deg,var(--gilt-line) 0 1px,transparent 1px calc(100%/41))}
    .fc-ticks.long{height:8px;background:repeating-linear-gradient(90deg,var(--gilt-line) 0 1px,transparent 1px calc(500%/41))}
    .fc-hub{position:absolute;top:0;bottom:0;width:6px;pointer-events:none;background:linear-gradient(90deg,rgba(0,0,0,.32),rgba(255,255,255,.2) 32%,rgba(255,255,255,.02) 68%,rgba(0,0,0,.34));box-shadow:inset 1px 0 0 var(--gilt-line),inset -1px 0 0 var(--gilt-line)}
    .fc-hub.h1{left:calc(48.78% - 3px)}.fc-hub.h2{left:calc(60.98% - 3px)}
    .fc-veil{position:absolute;top:0;bottom:0;left:0;width:0;background:var(--veil);transition:left .32s ease,width .32s ease;pointer-events:none}
    .fc-stitch{display:none;position:absolute;top:24px;height:2px;left:0;width:0;z-index:0;pointer-events:none;transition:left .32s ease,width .32s ease,opacity .3s;background:repeating-linear-gradient(90deg,var(--ribbon) 0 4px,transparent 4px 7px);border-radius:1px;opacity:.85}
    .fc-wrap.idle .fc-stitch{opacity:.3}
    .fc-wrap.drag .fc-veil,.fc-wrap.drag .fc-stitch{transition:none}
    .fc-knob{position:absolute;top:10px;left:0;width:14px;height:40px;margin-left:-7px;z-index:1;pointer-events:none;will-change:transform;filter:drop-shadow(0 2px 1.5px rgba(40,16,8,.32))}
    .fc-knob.on{filter:drop-shadow(0 4px 3px rgba(40,16,8,.4))}
    .fc-rb{position:absolute;left:0;top:0;display:block;transform-origin:50% 10px;overflow:visible}
    .fc-knob:focus-visible{outline:2px solid var(--accent);outline-offset:2px;border-radius:2px}
    .fc-tip{position:absolute;left:50%;top:-40px;transform:translateX(-50%) translateY(4px);opacity:0;transition:opacity .15s,transform .15s;background:var(--tip-bg);color:var(--text);border:1px solid var(--border-strong);border-radius:6px;padding:2px 7px;font:600 13px/18px Georgia,serif;white-space:nowrap;box-shadow:0 2px 6px rgba(40,24,8,.2)}
    .fc-tip::after{content:'';position:absolute;left:50%;bottom:-4px;width:6px;height:6px;margin-left:-3px;background:var(--tip-bg);border-right:1px solid var(--border-strong);border-bottom:1px solid var(--border-strong);transform:rotate(45deg)}
    .fc-knob.on .fc-tip{opacity:1;transform:translateX(-50%)}
    .fc-range{display:flex;justify-content:center;align-items:baseline;gap:8px;margin-top:2px;line-height:1;color:var(--text-muted);font-size:12px}
    .fc-range .fc-v{font:15px/1 Georgia,serif;color:var(--text);letter-spacing:.01em}
    .fc-range i{font-style:normal;color:var(--text-muted)}
    .fc-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:18px}
    .fc-tab{all:unset;box-sizing:border-box;position:relative;overflow:hidden;cursor:pointer;text-align:center;padding:16px 4px 11px;border:1px solid var(--border-strong);border-radius:8px;background:var(--bg-alt);display:flex;flex-direction:column;gap:5px;align-items:center;justify-content:center;min-height:62px;transition:transform .25s,background .25s,border-color .25s,opacity .3s,filter .3s,box-shadow .25s}
    .fc-tab::before{content:'';position:absolute;left:0;right:0;top:0;height:6px;background:var(--linen),var(--c);box-shadow:inset 0 -1px 0 var(--gilt-line),inset 0 -2px 0 rgba(0,0,0,.14)}
    .fc-tab.low{--c:var(--cloth-low)}.fc-tab.mid{--c:var(--cloth-mid)}.fc-tab.high{--c:var(--cloth-high)}
    .fc-tab .fc-n{font-size:13px;font-weight:700;color:var(--text);line-height:1.25;text-wrap:balance;font-family:"Songti SC","Noto Serif SC",serif}
    .fc-tab .fc-c{font:11px/1 'Inter',sans-serif;color:var(--text-muted);font-variant-numeric:tabular-nums}
    @media (hover:hover) and (pointer:fine){.fc-tab:hover{border-color:color-mix(in srgb,var(--c) 55%,var(--border-strong))}}
    .fc-tab:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
    .fc-tab .fc-tag{position:absolute;top:0;right:9px;width:7px;height:16px;background:var(--ribbon);transform-origin:50% 0;transform:scaleY(0);clip-path:polygon(0 0,100% 0,100% 100%,50% 76%,0 100%);transition:transform .2s}
    .fc-tab.on{background:color-mix(in srgb,var(--c) 14%,var(--bg-card));border-color:var(--c);transform:translateY(-2px);box-shadow:var(--lift-shadow)}
    .fc-tab.on .fc-c{color:var(--text);font-weight:600}
    .fc-tab.on .fc-tag{transform:scaleY(1);animation:fcGrow .5s cubic-bezier(.25,.8,.35,1) both}
    @keyframes fcGrow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
    .fc-tabs.has .fc-tab:not(.on){opacity:.55;filter:saturate(.45)}
    .fc-rep{all:unset;box-sizing:border-box;display:flex;align-items:baseline;gap:8px;width:100%;margin-top:16px;padding-top:13px;border-top:1px dashed var(--border-strong);cursor:pointer;-webkit-tap-highlight-color:transparent}
    .fc-rep:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
    .fc-rep svg{width:18px;height:18px;flex:none;align-self:center;fill:none;stroke:var(--text-secondary);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;transition:stroke .25s}
    .fc-rep .fc-rl{font-size:13px;font-weight:700;color:var(--text);font-family:"Songti SC","Noto Serif SC",serif}
    .fc-rep .fc-rc{transform:translateY(1px);font:11px/1 'Inter',sans-serif;color:var(--text-muted);font-variant-numeric:tabular-nums}
    .fc-sw{align-self:center;margin-left:auto;width:38px;height:22px;border-radius:11px;background:var(--toggle-bg);box-shadow:inset 0 1px 2px rgba(0,0,0,.18),0 0 0 1px var(--border-strong);position:relative;transition:background .25s}
    .fc-sw i{position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#f4efe4;box-shadow:0 1px 2px rgba(0,0,0,.3);transition:transform .25s cubic-bezier(.3,.8,.3,1)}
    .fc-rep[aria-checked="true"] .fc-sw{background:var(--ribbon)}
    .fc-rep[aria-checked="true"] .fc-sw i{transform:translateX(16px)}
    .fc-rep[aria-checked="true"] svg{stroke:var(--ribbon)}
    .fc-foot{display:none;font-size:11px;color:var(--text-muted);margin-top:14px;text-align:right;min-height:14px;text-wrap:balance}
    #clearPicked{margin-top:12px}
    @media (max-width:360px){.fc-tab .fc-n{font-size:12px}}
    @media (prefers-reduced-motion:reduce){.fc-tab .fc-tag{animation:none!important}.fc-veil,.fc-stitch,.fc-tab,.fc-tip,.fc-sw,.fc-sw i{transition:none!important}}
  </style>
<script>
    /* 主题三态：亮/暗/自动，存本机；首屏前定好防闪 */
    (function () {
      var pref = 'auto';
      try { pref = localStorage.getItem('reading-tracker-theme') || 'auto'; } catch (e) {}
      var dark = pref === 'dark' || (pref === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      document.documentElement.dataset.themePref = pref;
    })();
  </script>
</head>
<body>
  <div class="page">

    <!-- ===== Header ===== -->
    <div class="search-reveal"><div class="search-row">
    <div class="search-wrap" id="searchWrap">
      <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input type="text" class="search-input" id="searchInput" placeholder="搜索书名或作者..." aria-label="搜索书名或作者" autocomplete="off">
      <button class="search-clear" id="searchClear" aria-label="清除搜索">✕</button>
    </div>
      <div class="theme-seg" role="group" aria-label="主题">
        <button type="button" data-theme-pref="light" aria-label="亮色"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>
        <button type="button" data-theme-pref="auto" aria-label="自动"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/></svg></button>
        <button type="button" data-theme-pref="dark" aria-label="暗色"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg></button>
      </div>
    </div></div>

    <section class="masthead-card cover-bg" id="mastheadCard">
    <header>
      <div class="title-block">
        <h1><a class="home-link" href="../index.html">阅读记录</a></h1>
        <p><span id="subtitle">Nickilism</span><span class="year-inline"> · <a class="year-badge" href="#coverWallSection" style="text-decoration:none;cursor:pointer">{{YEAR}}</a></span></p><a class="year-badge year-big" href="#coverWallSection" style="text-decoration:none;cursor:pointer">{{YEAR}}</a>
      </div>
    </header>

    <!-- ===== Stats Grid ===== -->
    <div class="global-summary cover-bar" id="globalSummary" aria-label="本年书封墙">
    <div class="wall wall-bw" aria-hidden="true"></div><div class="wall wall-color" aria-hidden="true"></div>
    <div class="summary-nums">
    <span class="summary-value masthead-toggle-label"><span id="total-pages">0</span><span class="unit">页</span></span>
    </div></div>
    </section>
    <script>
      // 隐蔽开关：默认墨纸版，点统计里的「页」切换墨纸/窗景，选择与首页共用
      (function () {
        var card = document.getElementById('mastheadCard');
        try {
          if (localStorage.getItem('reading-tracker-masthead') === 'old') card.classList.remove('cover-bg');
        } catch (e) {}
        card.addEventListener('click', function (e) {
          var label = document.querySelector('.masthead-toggle-label');
          if (!label) return;
          var r = label.getBoundingClientRect();
          if (!(e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom)) return;
          e.preventDefault();
          e.stopPropagation();
          var isNew = card.classList.toggle('cover-bg');
          var bar = document.getElementById('globalSummary');
          bar.style.display = 'none';
          void bar.offsetHeight;
          bar.style.display = '';
          bar.querySelectorAll('.wall').forEach(function (wall) {
            Array.from(wall.children).forEach(function (img) { wall.appendChild(img); });
          });
          void bar.offsetHeight;
          try { localStorage.setItem('reading-tracker-masthead', isNew ? 'new' : 'old'); } catch (err) {}
          window.dispatchEvent(new CustomEvent('masthead-toggle', { detail: isNew }));
        }, true);
      })();
    </script>


    <!-- ===== Country Stats ===== -->
    <div class="country-section">
      <div class="country-head"><span class="section-title" id="countryTitle" role="button" tabindex="0" title="点击取消所有选中国家">国家分布</span><span class="ms-r" id="countryReadout" aria-hidden="true"><span class="ms-rp"></span><b class="ms-rn">0</b><span class="ms-rs"></span></span><span class="vh" id="countryReadoutLive" aria-live="polite" aria-atomic="true"></span></div>
      <div class="ct" id="country-grid" role="group" aria-label="国家分布，点选国家筛选，可多选"></div>
      <div class="ms-f" id="countryFoot"></div>
    </div>

    <!-- ===== Chart ===== -->
    <div class="chart-wrap">
      <section class="ms" id="monthShelf">
        <div class="ms-h"><span class="ms-t" id="shelfTitle" role="button" tabindex="0" title="点击取消所有选中月份">每月分布</span><span class="ms-r" aria-live="polite"></span></div>
        <div class="ms-g"></div>
        <div class="ms-w"></div>
        <div class="ms-ls" aria-hidden="true"></div>
        <div class="ms-f"></div>
      </section>
    </div>

    <!-- ===== Filters ===== -->
    <div class="filters" id="filters">
      <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
        <linearGradient id="rbG" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#8d3221"/><stop offset=".22" stop-color="#B4432F"/><stop offset=".5" stop-color="#C75C42"/><stop offset=".78" stop-color="#B4432F"/><stop offset="1" stop-color="#86301f"/></linearGradient>
        <linearGradient id="rbS" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".3" stop-color="#000" stop-opacity=".14"/><stop offset=".6" stop-color="#000" stop-opacity="0"/></linearGradient>
        <pattern id="rbW" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1" height="2" fill="#000" opacity=".11"/></pattern>
      </defs></svg>
      <div class="ms-h">
        <span class="filter-label ms-t" role="button" tabindex="0" title="点击清除所有筛选">评分分布</span>
        <span class="ms-r" aria-live="polite">命中<b id="fcHit">0</b>本</span>
      </div>
      <div class="fc-ruler">
        <div class="fc-scale" aria-hidden="true">
          <span class="fc-l" style="left:0">6.0</span><span style="left:48.78%">8.0</span><span style="left:60.98%">8.5</span><span class="fc-r" style="left:100%">10.0</span>
        </div>
        <div class="fc-wrap idle" id="fcWrap">
          <div class="fc-stitch" id="fcSA"></div><div class="fc-stitch" id="fcSB"></div>
          <div class="fc-knob" id="fcKLo" role="slider" tabindex="0" aria-label="最低分" aria-valuemin="6.0" aria-valuemax="10.0" aria-valuenow="6.0"><span class="fc-tip"></span><svg class="fc-rb" viewBox="0 0 14 40" width="14" height="40" aria-hidden="true"><path d="M0 0H14V40L7 33L0 40Z" fill="url(#rbG)"/><path d="M0 0H14V40L7 33L0 40Z" fill="url(#rbW)"/><path d="M0 0H14V40L7 33L0 40Z" fill="url(#rbS)"/><path d="M2.2 10V36M11.8 10V36" stroke="#D9B36A" stroke-opacity=".85" stroke-width="1"/><path d="M0 0H14V40L7 33L0 40Z" fill="none" stroke="#6f2518" stroke-opacity=".4" stroke-width=".6"/></svg></div>
          <div class="fc-knob" id="fcKHi" role="slider" tabindex="0" aria-label="最高分" aria-valuemin="6.0" aria-valuemax="10.0" aria-valuenow="10.0"><span class="fc-tip"></span><svg class="fc-rb" viewBox="0 0 14 40" width="14" height="40" aria-hidden="true"><path d="M0 0H14V40L7 33L0 40Z" fill="url(#rbG)"/><path d="M0 0H14V40L7 33L0 40Z" fill="url(#rbW)"/><path d="M0 0H14V40L7 33L0 40Z" fill="url(#rbS)"/><path d="M2.2 10V36M11.8 10V36" stroke="#D9B36A" stroke-opacity=".85" stroke-width="1"/><path d="M0 0H14V40L7 33L0 40Z" fill="none" stroke="#6f2518" stroke-opacity=".4" stroke-width=".6"/></svg></div>
          <div class="fc-band" id="fcBand">
            <div class="fc-seg low"></div><div class="fc-seg mid"></div><div class="fc-seg high"></div>
            <div class="fc-sheen"></div><div class="fc-gilt t"></div><div class="fc-gilt b"></div>
            <div class="fc-ticks"></div><div class="fc-ticks long"></div>
            <div class="fc-hub h1"></div><div class="fc-hub h2"></div>
            <div class="fc-veil" id="fcVA"></div><div class="fc-veil" id="fcVB"></div>
          </div>
        </div>
        <div class="fc-range"><span>评分</span><span class="fc-v" id="fcRLo">6.0</span><i>—</i><span class="fc-v" id="fcRHi">10.0</span><span>分</span></div>
      </div>
      <div class="fc-tabs" id="fcTabs">
        <button type="button" class="fc-tab low" data-k="low" aria-pressed="false"><span class="fc-tag"></span><span class="fc-n">7.9分以下</span><span class="fc-c">×0</span></button>
        <button type="button" class="fc-tab mid" data-k="normal" aria-pressed="false"><span class="fc-tag"></span><span class="fc-n">8.0–8.4分</span><span class="fc-c">×0</span></button>
        <button type="button" class="fc-tab high" data-k="high" aria-pressed="false"><span class="fc-tag"></span><span class="fc-n">8.5分及以上</span><span class="fc-c">×0</span></button>
      </div>
      <button type="button" class="fc-rep" id="fcRep" role="switch" aria-checked="false">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 3.5c2.6-1.2 5.2-1.2 8 .4 2.8-1.6 5.4-1.6 8-.4v12.5c-2.6-1.2-5.2-1.2-8 .4-2.8-1.6-5.4-1.6-8-.4z"/><path d="M10 4v12.5"/></svg>
        <span class="fc-rl">阅读报告</span><span class="fc-rc" id="fcRepC">×0</span>
        <span class="fc-sw"><i></i></span>
      </button>
      <div class="fc-foot" id="fcFoot">拖动书签选分数段，或点选分档</div>
    </div>

    <!-- ===== Cover Wall ===== -->
    <div class="wall-section" id="coverWallSection">
      <div class="wall-header">
        <h2>书影留存</h2>
        <div class="wall-head-r">
          <span id="wall-count">— 本</span>
          <div class="wall-sort" id="wallSort" role="group" aria-label="书影留存排序"><button type="button" data-wsort="finish" class="active" aria-pressed="true">时间</button><button type="button" data-wsort="rating" aria-pressed="false">评分</button><button type="button" data-wsort="pages" aria-pressed="false">页数</button></div>
          <button type="button" class="wall-fold" id="wallFold" aria-expanded="true" aria-controls="coverWallBody"><span id="wallFoldLabel">收起</span><i aria-hidden="true"></i></button>
        </div>
      </div>
      <div class="wall-body" id="coverWallBody"><div class="wall-body-in"><div id="cover-wall"></div></div></div>
      <script>try{if(localStorage.getItem('reading-tracker-wall-folded')==='1'){var _ws=document.getElementById('coverWallSection');_ws.classList.add('folded');document.getElementById('wallFold').setAttribute('aria-expanded','false');document.getElementById('wallFoldLabel').textContent='展开';}}catch(e){}</script>
    </div>

    <!-- ===== Book Notes Panel ===== -->
    <div class="panel-overlay" id="panelOverlay"></div>
    <div class="book-panel" id="bookPanel">
      <button class="panel-back-btn" id="panelBackBtn" aria-label="返回">‹</button>
      <button class="panel-close" id="panelClose" aria-label="关闭">✕</button>
      <div class="panel-header" id="panelHeader"></div>
      <div class="panel-body" id="panelBody"></div>
    </div>

    <!-- ===== Book List ===== -->
    <div class="booklist-section">
      <div class="booklist-head">
        <span class="booklist-title">书籍清单</span>
        <div class="booklist-head-r">
          <span id="booklist-count">— 本</span>
          <div class="wall-sort" id="sort-bar" role="group" aria-label="书籍清单排序">
            <button type="button" class="sort-btn active" data-sort="finish">时间 ↓</button>
            <button type="button" class="sort-btn" data-sort="rating">评分 ↓</button>
            <button type="button" class="sort-btn" data-sort="pages">页数 ↓</button>
          </div>
          <button type="button" class="wall-fold booklist-fold" id="booklist-toggle" aria-expanded="true" aria-controls="booklist-content" onclick="toggleBooklist()"><span id="booklistFoldLabel">收起</span><i aria-hidden="true"></i></button>
        </div>
      </div>
      <div class="booklist-content" id="booklist-content"></div>
    </div>

    <!-- ===== Footer ===== -->
<footer id="footer" style="display: flex; align-items: center; justify-content: center; gap: 0; flex-direction: column;"><div class="footer-quote">Beware the man of a single book.<small>THOMAS AQUINAS</small></div><a href="https://github.com/Nickilism/reading-tracker" target="_blank" style="color: var(--text-muted); text-decoration: none; display: inline-flex; align-items: center; margin-left: 0.25em; line-height: 1; margin-bottom: 2px;"><svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" style="display: block;"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg></a></footer>
  <script>/* StPageFlip page-flip@2.0.7 (MIT, Nodlik) 内嵌,零外联 */
/**
 * Skipped minification because the original files appears to be already minified.
 * Original file: /npm/page-flip@2.0.7/dist/js/page-flip.browser.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t=t||self).St={})}(this,(function(t){"use strict";class e{constructor(t,e){this.state={angle:0,area:[],position:{x:0,y:0},hardAngle:0,hardDrawingAngle:0},this.createdDensity=e,this.nowDrawingDensity=this.createdDensity,this.render=t}setDensity(t){this.createdDensity=t,this.nowDrawingDensity=t}setDrawingDensity(t){this.nowDrawingDensity=t}setPosition(t){this.state.position=t}setAngle(t){this.state.angle=t}setArea(t){this.state.area=t}setHardDrawingAngle(t){this.state.hardDrawingAngle=t}setHardAngle(t){this.state.hardAngle=t,this.state.hardDrawingAngle=t}setOrientation(t){this.orientation=t}getDrawingDensity(){return this.nowDrawingDensity}getDensity(){return this.createdDensity}getHardAngle(){return this.state.hardAngle}}class i extends e{constructor(t,e,i){super(t,i),this.image=null,this.isLoad=!1,this.loadingAngle=0,this.image=new Image,this.image.src=e}draw(t){const e=this.render.getContext(),i=this.render.convertToGlobal(this.state.position),s=this.render.getRect().pageWidth,n=this.render.getRect().height;e.save(),e.translate(i.x,i.y),e.beginPath();for(let t of this.state.area)null!==t&&(t=this.render.convertToGlobal(t),e.lineTo(t.x-i.x,t.y-i.y));e.rotate(this.state.angle),e.clip(),this.isLoad?e.drawImage(this.image,0,0,s,n):this.drawLoader(e,{x:0,y:0},s,n),e.restore()}simpleDraw(t){const e=this.render.getRect(),i=this.render.getContext(),s=e.pageWidth,n=e.height,h=1===t?e.left+e.pageWidth:e.left,r=e.top;this.isLoad?i.drawImage(this.image,h,r,s,n):this.drawLoader(i,{x:h,y:r},s,n)}drawLoader(t,e,i,s){t.beginPath(),t.strokeStyle="rgb(200, 200, 200)",t.fillStyle="rgb(255, 255, 255)",t.lineWidth=1,t.rect(e.x+1,e.y+1,i-1,s-1),t.stroke(),t.fill();const n={x:e.x+i/2,y:e.y+s/2};t.beginPath(),t.lineWidth=10,t.arc(n.x,n.y,20,this.loadingAngle,3*Math.PI/2+this.loadingAngle),t.stroke(),t.closePath(),this.loadingAngle+=.07,this.loadingAngle>=2*Math.PI&&(this.loadingAngle=0)}load(){this.isLoad||(this.image.onload=()=>{this.isLoad=!0})}newTemporaryCopy(){return this}getTemporaryCopy(){return this}hideTemporaryCopy(){}}class s{constructor(t,e){this.pages=[],this.currentPageIndex=0,this.currentSpreadIndex=0,this.landscapeSpread=[],this.portraitSpread=[],this.render=e,this.app=t,this.currentPageIndex=0,this.isShowCover=this.app.getSettings().showCover}destroy(){this.pages=[]}createSpread(){this.landscapeSpread=[],this.portraitSpread=[];for(let t=0;t<this.pages.length;t++)this.portraitSpread.push([t]);let t=0;this.isShowCover&&(this.pages[0].setDensity("hard"),this.landscapeSpread.push([t]),t++);for(let e=t;e<this.pages.length;e+=2)e<this.pages.length-1?this.landscapeSpread.push([e,e+1]):(this.landscapeSpread.push([e]),this.pages[e].setDensity("hard"))}getSpread(){return"landscape"===this.render.getOrientation()?this.landscapeSpread:this.portraitSpread}getSpreadIndexByPage(t){const e=this.getSpread();for(let i=0;i<e.length;i++)if(t===e[i][0]||t===e[i][1])return i;return null}getPageCount(){return this.pages.length}getPages(){return this.pages}getPage(t){if(t>=0&&t<this.pages.length)return this.pages[t];throw new Error("Invalid page number")}nextBy(t){const e=this.pages.indexOf(t);return e<this.pages.length-1?this.pages[e+1]:null}prevBy(t){const e=this.pages.indexOf(t);return e>0?this.pages[e-1]:null}getFlippingPage(t){const e=this.currentSpreadIndex;if("portrait"===this.render.getOrientation())return 0===t?this.pages[e].newTemporaryCopy():this.pages[e-1];{const i=0===t?this.getSpread()[e+1]:this.getSpread()[e-1];return 1===i.length||0===t?this.pages[i[0]]:this.pages[i[1]]}}getBottomPage(t){const e=this.currentSpreadIndex;if("portrait"===this.render.getOrientation())return 0===t?this.pages[e+1]:this.pages[e-1];{const i=0===t?this.getSpread()[e+1]:this.getSpread()[e-1];return 1===i.length?this.pages[i[0]]:0===t?this.pages[i[1]]:this.pages[i[0]]}}showNext(){this.currentSpreadIndex<this.getSpread().length&&(this.currentSpreadIndex++,this.showSpread())}showPrev(){this.currentSpreadIndex>0&&(this.currentSpreadIndex--,this.showSpread())}getCurrentPageIndex(){return this.currentPageIndex}show(t=null){if(null===t&&(t=this.currentPageIndex),t<0||t>=this.pages.length)return;const e=this.getSpreadIndexByPage(t);null!==e&&(this.currentSpreadIndex=e,this.showSpread())}getCurrentSpreadIndex(){return this.currentSpreadIndex}setCurrentSpreadIndex(t){if(!(t>=0&&t<this.getSpread().length))throw new Error("Invalid page");this.currentSpreadIndex=t}showSpread(){const t=this.getSpread()[this.currentSpreadIndex];2===t.length?(this.render.setLeftPage(this.pages[t[0]]),this.render.setRightPage(this.pages[t[1]])):"landscape"===this.render.getOrientation()&&t[0]===this.pages.length-1?(this.render.setLeftPage(this.pages[t[0]]),this.render.setRightPage(null)):(this.render.setLeftPage(null),this.render.setRightPage(this.pages[t[0]])),this.currentPageIndex=t[0],this.app.updatePageIndex(this.currentPageIndex)}}class n extends s{constructor(t,e,i){super(t,e),this.imagesHref=i}load(){for(const t of this.imagesHref){const e=new i(this.render,t,"soft");e.load(),this.pages.push(e)}this.createSpread()}}class h{static GetDistanceBetweenTwoPoint(t,e){return null===t||null===e?1/0:Math.sqrt(Math.pow(e.x-t.x,2)+Math.pow(e.y-t.y,2))}static GetSegmentLength(t){return h.GetDistanceBetweenTwoPoint(t[0],t[1])}static GetAngleBetweenTwoLine(t,e){const i=t[0].y-t[1].y,s=e[0].y-e[1].y,n=t[1].x-t[0].x,h=e[1].x-e[0].x;return Math.acos((i*s+n*h)/(Math.sqrt(i*i+n*n)*Math.sqrt(s*s+h*h)))}static PointInRect(t,e){return null===e?null:e.x>=t.left&&e.x<=t.width+t.left&&e.y>=t.top&&e.y<=t.top+t.height?e:null}static GetRotatedPoint(t,e,i){return{x:t.x*Math.cos(i)+t.y*Math.sin(i)+e.x,y:t.y*Math.cos(i)-t.x*Math.sin(i)+e.y}}static LimitPointToCircle(t,e,i){if(h.GetDistanceBetweenTwoPoint(t,i)<=e)return i;const s=t.x,n=t.y,r=i.x,o=i.y;let a=Math.sqrt(Math.pow(e,2)*Math.pow(s-r,2)/(Math.pow(s-r,2)+Math.pow(n-o,2)))+s;i.x<0&&(a*=-1);let g=(a-s)*(n-o)/(s-r)+n;return s-r+n===0&&(g=e),{x:a,y:g}}static GetIntersectBetweenTwoSegment(t,e,i){return h.PointInRect(t,h.GetIntersectBeetwenTwoLine(e,i))}static GetIntersectBeetwenTwoLine(t,e){const i=t[0].y-t[1].y,s=e[0].y-e[1].y,n=t[1].x-t[0].x,h=e[1].x-e[0].x,r=t[0].x*t[1].y-t[1].x*t[0].y,o=e[0].x*e[1].y-e[1].x*e[0].y,a=i*o-s*r,g=n*o-h*r,l=-(r*h-o*n)/(i*h-s*n),d=-(i*o-s*r)/(i*h-s*n);if(isFinite(l)&&isFinite(d))return{x:l,y:d};if(Math.abs(a-g)<.1)throw new Error("Segment included");return null}static GetCordsFromTwoPoint(t,e){const i=Math.abs(t.x-e.x),s=Math.abs(t.y-e.y),n=Math.max(i,s),h=[t];function r(t,e,i,s,n){return e>t?t+n*(i/s):e<t?t-n*(i/s):t}for(let o=1;o<=n;o+=1)h.push({x:r(t.x,e.x,i,n,o),y:r(t.y,e.y,s,n,o)});return h}}class r extends e{constructor(t,e,i){super(t,i),this.copiedElement=null,this.temporaryCopy=null,this.isLoad=!1,this.element=e,this.element.classList.add("stf__item"),this.element.classList.add("--"+i)}newTemporaryCopy(){return"hard"===this.nowDrawingDensity?this:(null===this.temporaryCopy&&(this.copiedElement=this.element.cloneNode(!0),this.element.parentElement.appendChild(this.copiedElement),this.temporaryCopy=new r(this.render,this.copiedElement,this.nowDrawingDensity)),this.getTemporaryCopy())}getTemporaryCopy(){return this.temporaryCopy}hideTemporaryCopy(){null!==this.temporaryCopy&&(this.copiedElement.remove(),this.copiedElement=null,this.temporaryCopy=null)}draw(t){const e=t||this.nowDrawingDensity,i=this.render.convertToGlobal(this.state.position),s=this.render.getRect().pageWidth,n=this.render.getRect().height;this.element.classList.remove("--simple");const h=`\n            display: block;\n            z-index: ${this.element.style.zIndex};\n            left: 0;\n            top: 0;\n            width: ${s}px;\n            height: ${n}px;\n        `;"hard"===e?this.drawHard(h):this.drawSoft(i,h)}drawHard(t=""){const e=this.render.getRect().left+this.render.getRect().width/2,i=this.state.hardDrawingAngle,s=t+"\n                backface-visibility: hidden;\n                -webkit-backface-visibility: hidden;\n                clip-path: none;\n                -webkit-clip-path: none;\n            "+(0===this.orientation?`transform-origin: ${this.render.getRect().pageWidth}px 0; \n                   transform: translate3d(0, 0, 0) rotateY(${i}deg);`:`transform-origin: 0 0; \n                   transform: translate3d(${e}px, 0, 0) rotateY(${i}deg);`);this.element.style.cssText=s}drawSoft(t,e=""){let i="polygon( ";for(const t of this.state.area)if(null!==t){let e=1===this.render.getDirection()?{x:-t.x+this.state.position.x,y:t.y-this.state.position.y}:{x:t.x-this.state.position.x,y:t.y-this.state.position.y};e=h.GetRotatedPoint(e,{x:0,y:0},this.state.angle),i+=e.x+"px "+e.y+"px, "}i=i.slice(0,-2),i+=")";const s=e+`transform-origin: 0 0; clip-path: ${i}; -webkit-clip-path: ${i};`+(this.render.isSafari()&&0===this.state.angle?`transform: translate(${t.x}px, ${t.y}px);`:`transform: translate3d(${t.x}px, ${t.y}px, 0) rotate(${this.state.angle}rad);`);this.element.style.cssText=s}simpleDraw(t){const e=this.render.getRect(),i=e.pageWidth,s=e.height,n=1===t?e.left+e.pageWidth:e.left,h=e.top;this.element.classList.add("--simple"),this.element.style.cssText=`\n            position: absolute; \n            display: block; \n            height: ${s}px; \n            left: ${n}px; \n            top: ${h}px; \n            width: ${i}px; \n            z-index: ${this.render.getSettings().startZIndex+1};`}getElement(){return this.element}load(){this.isLoad=!0}setOrientation(t){super.setOrientation(t),this.element.classList.remove("--left","--right"),this.element.classList.add(1===t?"--right":"--left")}setDrawingDensity(t){this.element.classList.remove("--soft","--hard"),this.element.classList.add("--"+t),super.setDrawingDensity(t)}}class o extends s{constructor(t,e,i,s){super(t,e),this.element=i,this.pagesElement=s}load(){for(const t of this.pagesElement){const e=new r(this.render,t,"hard"===t.dataset.density?"hard":"soft");e.load(),this.pages.push(e)}this.createSpread()}}class a{constructor(t,e,i,s){this.direction=t,this.corner=e,this.topIntersectPoint=null,this.sideIntersectPoint=null,this.bottomIntersectPoint=null,this.pageWidth=parseInt(i,10),this.pageHeight=parseInt(s,10)}calc(t){try{return this.position=this.calcAngleAndPosition(t),this.calculateIntersectPoint(this.position),!0}catch(t){return!1}}getFlippingClipArea(){const t=[];let e=!1;return t.push(this.rect.topLeft),t.push(this.topIntersectPoint),null===this.sideIntersectPoint?e=!0:(t.push(this.sideIntersectPoint),null===this.bottomIntersectPoint&&(e=!1)),t.push(this.bottomIntersectPoint),(e||"bottom"===this.corner)&&t.push(this.rect.bottomLeft),t}getBottomClipArea(){const t=[];return t.push(this.topIntersectPoint),"top"===this.corner?t.push({x:this.pageWidth,y:0}):(null!==this.topIntersectPoint&&t.push({x:this.pageWidth,y:0}),t.push({x:this.pageWidth,y:this.pageHeight})),null!==this.sideIntersectPoint?h.GetDistanceBetweenTwoPoint(this.sideIntersectPoint,this.topIntersectPoint)>=10&&t.push(this.sideIntersectPoint):"top"===this.corner&&t.push({x:this.pageWidth,y:this.pageHeight}),t.push(this.bottomIntersectPoint),t.push(this.topIntersectPoint),t}getAngle(){return 0===this.direction?-this.angle:this.angle}getRect(){return this.rect}getPosition(){return this.position}getActiveCorner(){return 0===this.direction?this.rect.topLeft:this.rect.topRight}getDirection(){return this.direction}getFlippingProgress(){return Math.abs((this.position.x-this.pageWidth)/(2*this.pageWidth)*100)}getCorner(){return this.corner}getBottomPagePosition(){return 1===this.direction?{x:this.pageWidth,y:0}:{x:0,y:0}}getShadowStartPoint(){return"top"===this.corner?this.topIntersectPoint:null!==this.sideIntersectPoint?this.sideIntersectPoint:this.topIntersectPoint}getShadowAngle(){const t=h.GetAngleBetweenTwoLine(this.getSegmentToShadowLine(),[{x:0,y:0},{x:this.pageWidth,y:0}]);return 0===this.direction?t:Math.PI-t}calcAngleAndPosition(t){let e=t;if(this.updateAngleAndGeometry(e),e="top"===this.corner?this.checkPositionAtCenterLine(e,{x:0,y:0},{x:0,y:this.pageHeight}):this.checkPositionAtCenterLine(e,{x:0,y:this.pageHeight},{x:0,y:0}),Math.abs(e.x-this.pageWidth)<1&&Math.abs(e.y)<1)throw new Error("Point is too small");return e}updateAngleAndGeometry(t){this.angle=this.calculateAngle(t),this.rect=this.getPageRect(t)}calculateAngle(t){const e=this.pageWidth-t.x+1,i="bottom"===this.corner?this.pageHeight-t.y:t.y;let s=2*Math.acos(e/Math.sqrt(i*i+e*e));i<0&&(s=-s);const n=Math.PI-s;if(!isFinite(s)||n>=0&&n<.003)throw new Error("The G point is too small");return"bottom"===this.corner&&(s=-s),s}getPageRect(t){return"top"===this.corner?this.getRectFromBasePoint([{x:0,y:0},{x:this.pageWidth,y:0},{x:0,y:this.pageHeight},{x:this.pageWidth,y:this.pageHeight}],t):this.getRectFromBasePoint([{x:0,y:-this.pageHeight},{x:this.pageWidth,y:-this.pageHeight},{x:0,y:0},{x:this.pageWidth,y:0}],t)}getRectFromBasePoint(t,e){return{topLeft:this.getRotatedPoint(t[0],e),topRight:this.getRotatedPoint(t[1],e),bottomLeft:this.getRotatedPoint(t[2],e),bottomRight:this.getRotatedPoint(t[3],e)}}getRotatedPoint(t,e){return{x:t.x*Math.cos(this.angle)+t.y*Math.sin(this.angle)+e.x,y:t.y*Math.cos(this.angle)-t.x*Math.sin(this.angle)+e.y}}calculateIntersectPoint(t){const e={left:-1,top:-1,width:this.pageWidth+2,height:this.pageHeight+2};"top"===this.corner?(this.topIntersectPoint=h.GetIntersectBetweenTwoSegment(e,[t,this.rect.topRight],[{x:0,y:0},{x:this.pageWidth,y:0}]),this.sideIntersectPoint=h.GetIntersectBetweenTwoSegment(e,[t,this.rect.bottomLeft],[{x:this.pageWidth,y:0},{x:this.pageWidth,y:this.pageHeight}]),this.bottomIntersectPoint=h.GetIntersectBetweenTwoSegment(e,[this.rect.bottomLeft,this.rect.bottomRight],[{x:0,y:this.pageHeight},{x:this.pageWidth,y:this.pageHeight}])):(this.topIntersectPoint=h.GetIntersectBetweenTwoSegment(e,[this.rect.topLeft,this.rect.topRight],[{x:0,y:0},{x:this.pageWidth,y:0}]),this.sideIntersectPoint=h.GetIntersectBetweenTwoSegment(e,[t,this.rect.topLeft],[{x:this.pageWidth,y:0},{x:this.pageWidth,y:this.pageHeight}]),this.bottomIntersectPoint=h.GetIntersectBetweenTwoSegment(e,[this.rect.bottomLeft,this.rect.bottomRight],[{x:0,y:this.pageHeight},{x:this.pageWidth,y:this.pageHeight}]))}checkPositionAtCenterLine(t,e,i){let s=t;const n=h.LimitPointToCircle(e,this.pageWidth,s);s!==n&&(s=n,this.updateAngleAndGeometry(s));const r=Math.sqrt(Math.pow(this.pageWidth,2)+Math.pow(this.pageHeight,2));let o=this.rect.bottomRight,a=this.rect.topLeft;if("bottom"===this.corner&&(o=this.rect.topRight,a=this.rect.bottomLeft),o.x<=0){const t=h.LimitPointToCircle(i,r,a);t!==s&&(s=t,this.updateAngleAndGeometry(s))}return s}getSegmentToShadowLine(){const t=this.getShadowStartPoint();return[t,t!==this.sideIntersectPoint&&null!==this.sideIntersectPoint?this.sideIntersectPoint:this.bottomIntersectPoint]}}class g{constructor(t,e){this.flippingPage=null,this.bottomPage=null,this.calc=null,this.state="read",this.render=t,this.app=e}fold(t){this.setState("user_fold"),null===this.calc&&this.start(t),this.do(this.render.convertToPage(t))}flip(t){if(this.app.getSettings().disableFlipByClick&&!this.isPointOnCorners(t))return;if(null!==this.calc&&this.render.finishAnimation(),!this.start(t))return;const e=this.getBoundsRect();this.setState("flipping");const i=e.height/10,s="bottom"===this.calc.getCorner()?e.height-i:i,n="bottom"===this.calc.getCorner()?e.height:0;this.calc.calc({x:e.pageWidth-i,y:s}),this.animateFlippingTo({x:e.pageWidth-i,y:s},{x:-e.pageWidth,y:n},!0)}start(t){this.reset();const e=this.render.convertToBook(t),i=this.getBoundsRect(),s=this.getDirectionByPoint(e),n=e.y>=i.height/2?"bottom":"top";if(!this.checkDirection(s))return!1;try{if(this.flippingPage=this.app.getPageCollection().getFlippingPage(s),this.bottomPage=this.app.getPageCollection().getBottomPage(s),"landscape"===this.render.getOrientation())if(1===s){const t=this.app.getPageCollection().nextBy(this.flippingPage);null!==t&&this.flippingPage.getDensity()!==t.getDensity()&&(this.flippingPage.setDrawingDensity("hard"),t.setDrawingDensity("hard"))}else{const t=this.app.getPageCollection().prevBy(this.flippingPage);null!==t&&this.flippingPage.getDensity()!==t.getDensity()&&(this.flippingPage.setDrawingDensity("hard"),t.setDrawingDensity("hard"))}return this.render.setDirection(s),this.calc=new a(s,n,i.pageWidth.toString(10),i.height.toString(10)),!0}catch(t){return!1}}do(t){if(null!==this.calc&&this.calc.calc(t)){const t=this.calc.getFlippingProgress();this.bottomPage.setArea(this.calc.getBottomClipArea()),this.bottomPage.setPosition(this.calc.getBottomPagePosition()),this.bottomPage.setAngle(0),this.bottomPage.setHardAngle(0),this.flippingPage.setArea(this.calc.getFlippingClipArea()),this.flippingPage.setPosition(this.calc.getActiveCorner()),this.flippingPage.setAngle(this.calc.getAngle()),0===this.calc.getDirection()?this.flippingPage.setHardAngle(90*(200-2*t)/100):this.flippingPage.setHardAngle(-90*(200-2*t)/100),this.render.setPageRect(this.calc.getRect()),this.render.setBottomPage(this.bottomPage),this.render.setFlippingPage(this.flippingPage),this.render.setShadowData(this.calc.getShadowStartPoint(),this.calc.getShadowAngle(),t,this.calc.getDirection())}}flipToPage(t,e){const i=this.app.getPageCollection().getCurrentSpreadIndex(),s=this.app.getPageCollection().getSpreadIndexByPage(t);try{s>i&&(this.app.getPageCollection().setCurrentSpreadIndex(s-1),this.flipNext(e)),s<i&&(this.app.getPageCollection().setCurrentSpreadIndex(s+1),this.flipPrev(e))}catch(t){}}flipNext(t){this.flip({x:this.render.getRect().left+2*this.render.getRect().pageWidth-10,y:"top"===t?1:this.render.getRect().height-2})}flipPrev(t){this.flip({x:10,y:"top"===t?1:this.render.getRect().height-2})}stopMove(){if(null===this.calc)return;const t=this.calc.getPosition(),e=this.getBoundsRect(),i="bottom"===this.calc.getCorner()?e.height:0;t.x<=0?this.animateFlippingTo(t,{x:-e.pageWidth,y:i},!0):this.animateFlippingTo(t,{x:e.pageWidth,y:i},!1)}showCorner(t){if(!this.checkState("read","fold_corner"))return;const e=this.getBoundsRect(),i=e.pageWidth;if(this.isPointOnCorners(t))if(null===this.calc){if(!this.start(t))return;this.setState("fold_corner"),this.calc.calc({x:i-1,y:1});const s=50,n="bottom"===this.calc.getCorner()?e.height-1:1,h="bottom"===this.calc.getCorner()?e.height-s:s;this.animateFlippingTo({x:i-1,y:n},{x:i-s,y:h},!1,!1)}else this.do(this.render.convertToPage(t));else this.setState("read"),this.render.finishAnimation(),this.stopMove()}animateFlippingTo(t,e,i,s=!0){const n=h.GetCordsFromTwoPoint(t,e),r=[];for(const t of n)r.push(()=>this.do(t));const o=this.getAnimationDuration(n.length);this.render.startAnimation(r,o,()=>{this.calc&&(i&&(1===this.calc.getDirection()?this.app.turnToPrevPage():this.app.turnToNextPage()),s&&(this.render.setBottomPage(null),this.render.setFlippingPage(null),this.render.clearShadow(),this.setState("read"),this.reset()))})}getCalculation(){return this.calc}getState(){return this.state}setState(t){this.state!==t&&(this.app.updateState(t),this.state=t)}getDirectionByPoint(t){const e=this.getBoundsRect();if("portrait"===this.render.getOrientation()){if(t.x-e.pageWidth<=e.width/5)return 1}else if(t.x<e.width/2)return 1;return 0}getAnimationDuration(t){const e=this.app.getSettings().flippingTime;return t>=1e3?e:t/1e3*e}checkDirection(t){return 0===t?this.app.getCurrentPageIndex()<this.app.getPageCount()-1:this.app.getCurrentPageIndex()>=1}reset(){this.calc=null,this.flippingPage=null,this.bottomPage=null}getBoundsRect(){return this.render.getRect()}checkState(...t){for(const e of t)if(this.state===e)return!0;return!1}isPointOnCorners(t){const e=this.getBoundsRect(),i=e.pageWidth,s=Math.sqrt(Math.pow(i,2)+Math.pow(e.height,2))/5,n=this.render.convertToBook(t);return n.x>0&&n.y>0&&n.x<e.width&&n.y<e.height&&(n.x<s||n.x>e.width-s)&&(n.y<s||n.y>e.height-s)}}class l{constructor(t,e){this.leftPage=null,this.rightPage=null,this.flippingPage=null,this.bottomPage=null,this.direction=null,this.orientation=null,this.shadow=null,this.animation=null,this.pageRect=null,this.boundsRect=null,this.timer=0,this.safari=!1,this.setting=e,this.app=t;const i=new RegExp("Version\\/[\\d\\.]+.*Safari/");this.safari=null!==i.exec(window.navigator.userAgent)}render(t){if(null!==this.animation){const e=Math.round((t-this.animation.startedAt)/this.animation.durationFrame);e<this.animation.frames.length?this.animation.frames[e]():(this.animation.onAnimateEnd(),this.animation=null)}this.timer=t,this.drawFrame()}start(){this.update();const t=e=>{this.render(e),requestAnimationFrame(t)};requestAnimationFrame(t)}startAnimation(t,e,i){this.finishAnimation(),this.animation={frames:t,duration:e,durationFrame:e/t.length,onAnimateEnd:i,startedAt:this.timer}}finishAnimation(){null!==this.animation&&(this.animation.frames[this.animation.frames.length-1](),null!==this.animation.onAnimateEnd&&this.animation.onAnimateEnd()),this.animation=null}update(){this.boundsRect=null;const t=this.calculateBoundsRect();this.orientation!==t&&(this.orientation=t,this.app.updateOrientation(t))}calculateBoundsRect(){let t="landscape";const e=this.getBlockWidth(),i=e/2,s=this.getBlockHeight()/2,n=this.setting.width/this.setting.height;let h=this.setting.width,r=this.setting.height,o=i-h;return"stretch"===this.setting.size?(e<2*this.setting.minWidth&&this.app.getSettings().usePortrait&&(t="portrait"),h="portrait"===t?this.getBlockWidth():this.getBlockWidth()/2,h>this.setting.maxWidth&&(h=this.setting.maxWidth),r=h/n,r>this.getBlockHeight()&&(r=this.getBlockHeight(),h=r*n),o="portrait"===t?i-h/2-h:i-h):e<2*h&&this.app.getSettings().usePortrait&&(t="portrait",o=i-h/2-h),this.boundsRect={left:o,top:s-r/2,width:2*h,height:r,pageWidth:h},t}setShadowData(t,e,i,s){if(!this.app.getSettings().drawShadow)return;const n=100*this.getSettings().maxShadowOpacity;this.shadow={pos:t,angle:e,width:3*this.getRect().pageWidth/4*i/100,opacity:(100-i)*n/100/100,direction:s,progress:2*i}}clearShadow(){this.shadow=null}getBlockWidth(){return this.app.getUI().getDistElement().offsetWidth}getBlockHeight(){return this.app.getUI().getDistElement().offsetHeight}getDirection(){return this.direction}getRect(){return null===this.boundsRect&&this.calculateBoundsRect(),this.boundsRect}getSettings(){return this.app.getSettings()}getOrientation(){return this.orientation}setPageRect(t){this.pageRect=t}setDirection(t){this.direction=t}setRightPage(t){null!==t&&t.setOrientation(1),this.rightPage=t}setLeftPage(t){null!==t&&t.setOrientation(0),this.leftPage=t}setBottomPage(t){null!==t&&t.setOrientation(1===this.direction?0:1),this.bottomPage=t}setFlippingPage(t){null!==t&&t.setOrientation(0===this.direction&&"portrait"!==this.orientation?0:1),this.flippingPage=t}convertToBook(t){const e=this.getRect();return{x:t.x-e.left,y:t.y-e.top}}isSafari(){return this.safari}convertToPage(t,e){e||(e=this.direction);const i=this.getRect();return{x:0===e?t.x-i.left-i.width/2:i.width/2-t.x+i.left,y:t.y-i.top}}convertToGlobal(t,e){if(e||(e=this.direction),null==t)return null;const i=this.getRect();return{x:0===e?t.x+i.left+i.width/2:i.width/2-t.x+i.left,y:t.y+i.top}}convertRectToGlobal(t,e){return e||(e=this.direction),{topLeft:this.convertToGlobal(t.topLeft,e),topRight:this.convertToGlobal(t.topRight,e),bottomLeft:this.convertToGlobal(t.bottomLeft,e),bottomRight:this.convertToGlobal(t.bottomRight,e)}}}class d extends l{constructor(t,e,i){super(t,e),this.canvas=i,this.ctx=i.getContext("2d")}getContext(){return this.ctx}reload(){}drawFrame(){this.clear(),"portrait"!==this.orientation&&null!=this.leftPage&&this.leftPage.simpleDraw(0),null!=this.rightPage&&this.rightPage.simpleDraw(1),null!=this.bottomPage&&this.bottomPage.draw(),this.drawBookShadow(),null!=this.flippingPage&&this.flippingPage.draw(),null!=this.shadow&&(this.drawOuterShadow(),this.drawInnerShadow());const t=this.getRect();"portrait"===this.orientation&&(this.ctx.beginPath(),this.ctx.rect(t.left+t.pageWidth,t.top,t.width,t.height),this.ctx.clip())}drawBookShadow(){const t=this.getRect();this.ctx.save(),this.ctx.beginPath();const e=t.width/20;this.ctx.rect(t.left,t.top,t.width,t.height);const i={x:t.left+t.width/2-e/2,y:0};this.ctx.translate(i.x,i.y);const s=this.ctx.createLinearGradient(0,0,e,0);s.addColorStop(0,"rgba(0, 0, 0, 0)"),s.addColorStop(.4,"rgba(0, 0, 0, 0.2)"),s.addColorStop(.49,"rgba(0, 0, 0, 0.1)"),s.addColorStop(.5,"rgba(0, 0, 0, 0.5)"),s.addColorStop(.51,"rgba(0, 0, 0, 0.4)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),this.ctx.clip(),this.ctx.fillStyle=s,this.ctx.fillRect(0,0,e,2*t.height),this.ctx.restore()}drawOuterShadow(){const t=this.getRect();this.ctx.save(),this.ctx.beginPath(),this.ctx.rect(t.left,t.top,t.width,t.height);const e=this.convertToGlobal({x:this.shadow.pos.x,y:this.shadow.pos.y});this.ctx.translate(e.x,e.y),this.ctx.rotate(Math.PI+this.shadow.angle+Math.PI/2);const i=this.ctx.createLinearGradient(0,0,this.shadow.width,0);0===this.shadow.direction?(this.ctx.translate(0,-100),i.addColorStop(0,"rgba(0, 0, 0, "+this.shadow.opacity+")"),i.addColorStop(1,"rgba(0, 0, 0, 0)")):(this.ctx.translate(-this.shadow.width,-100),i.addColorStop(0,"rgba(0, 0, 0, 0)"),i.addColorStop(1,"rgba(0, 0, 0, "+this.shadow.opacity+")")),this.ctx.clip(),this.ctx.fillStyle=i,this.ctx.fillRect(0,0,this.shadow.width,2*t.height),this.ctx.restore()}drawInnerShadow(){const t=this.getRect();this.ctx.save(),this.ctx.beginPath();const e=this.convertToGlobal({x:this.shadow.pos.x,y:this.shadow.pos.y}),i=this.convertRectToGlobal(this.pageRect);this.ctx.moveTo(i.topLeft.x,i.topLeft.y),this.ctx.lineTo(i.topRight.x,i.topRight.y),this.ctx.lineTo(i.bottomRight.x,i.bottomRight.y),this.ctx.lineTo(i.bottomLeft.x,i.bottomLeft.y),this.ctx.translate(e.x,e.y),this.ctx.rotate(Math.PI+this.shadow.angle+Math.PI/2);const s=3*this.shadow.width/4,n=this.ctx.createLinearGradient(0,0,s,0);0===this.shadow.direction?(this.ctx.translate(-s,-100),n.addColorStop(1,"rgba(0, 0, 0, "+this.shadow.opacity+")"),n.addColorStop(.9,"rgba(0, 0, 0, 0.05)"),n.addColorStop(.7,"rgba(0, 0, 0, "+this.shadow.opacity+")"),n.addColorStop(0,"rgba(0, 0, 0, 0)")):(this.ctx.translate(0,-100),n.addColorStop(0,"rgba(0, 0, 0, "+this.shadow.opacity+")"),n.addColorStop(.1,"rgba(0, 0, 0, 0.05)"),n.addColorStop(.3,"rgba(0, 0, 0, "+this.shadow.opacity+")"),n.addColorStop(1,"rgba(0, 0, 0, 0)")),this.ctx.clip(),this.ctx.fillStyle=n,this.ctx.fillRect(0,0,s,2*t.height),this.ctx.restore()}clear(){this.ctx.fillStyle="white",this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height)}}class p{constructor(t,e,i){this.touchPoint=null,this.swipeTimeout=250,this.onResize=()=>{this.update()},this.onMouseDown=t=>{if(this.checkTarget(t.target)){const e=this.getMousePos(t.clientX,t.clientY);this.app.startUserTouch(e),t.preventDefault()}},this.onTouchStart=t=>{if(this.checkTarget(t.target)&&t.changedTouches.length>0){const e=t.changedTouches[0],i=this.getMousePos(e.clientX,e.clientY);this.touchPoint={point:i,time:Date.now()},setTimeout(()=>{null!==this.touchPoint&&this.app.startUserTouch(i)},this.swipeTimeout),this.app.getSettings().mobileScrollSupport||t.preventDefault()}},this.onMouseUp=t=>{const e=this.getMousePos(t.clientX,t.clientY);this.app.userStop(e)},this.onMouseMove=t=>{const e=this.getMousePos(t.clientX,t.clientY);this.app.userMove(e,!1)},this.onTouchMove=t=>{if(t.changedTouches.length>0){const e=t.changedTouches[0],i=this.getMousePos(e.clientX,e.clientY);this.app.getSettings().mobileScrollSupport?(null!==this.touchPoint&&(Math.abs(this.touchPoint.point.x-i.x)>10||"read"!==this.app.getState())&&t.cancelable&&this.app.userMove(i,!0),"read"!==this.app.getState()&&t.preventDefault()):this.app.userMove(i,!0)}},this.onTouchEnd=t=>{if(t.changedTouches.length>0){const e=t.changedTouches[0],i=this.getMousePos(e.clientX,e.clientY);let s=!1;if(null!==this.touchPoint){const t=i.x-this.touchPoint.point.x,e=Math.abs(i.y-this.touchPoint.point.y);Math.abs(t)>this.swipeDistance&&e<2*this.swipeDistance&&Date.now()-this.touchPoint.time<this.swipeTimeout&&(t>0?this.app.flipPrev(this.touchPoint.point.y<this.app.getRender().getRect().height/2?"top":"bottom"):this.app.flipNext(this.touchPoint.point.y<this.app.getRender().getRect().height/2?"top":"bottom"),s=!0),this.touchPoint=null}this.app.userStop(i,s)}},this.parentElement=t,t.classList.add("stf__parent"),t.insertAdjacentHTML("afterbegin",'<div class="stf__wrapper"></div>'),this.wrapper=t.querySelector(".stf__wrapper"),this.app=e;const s=this.app.getSettings().usePortrait?1:2;t.style.minWidth=i.minWidth*s+"px",t.style.minHeight=i.minHeight+"px","fixed"===i.size&&(t.style.minWidth=i.width*s+"px",t.style.minHeight=i.height+"px"),i.autoSize&&(t.style.width="100%",t.style.maxWidth=2*i.maxWidth+"px"),t.style.display="block",window.addEventListener("resize",this.onResize,!1),this.swipeDistance=i.swipeDistance}destroy(){this.app.getSettings().useMouseEvents&&this.removeHandlers(),this.distElement.remove(),this.wrapper.remove()}getDistElement(){return this.distElement}getWrapper(){return this.wrapper}setOrientationStyle(t){this.wrapper.classList.remove("--portrait","--landscape"),"portrait"===t?(this.app.getSettings().autoSize&&(this.wrapper.style.paddingBottom=this.app.getSettings().height/this.app.getSettings().width*100+"%"),this.wrapper.classList.add("--portrait")):(this.app.getSettings().autoSize&&(this.wrapper.style.paddingBottom=this.app.getSettings().height/(2*this.app.getSettings().width)*100+"%"),this.wrapper.classList.add("--landscape")),this.update()}removeHandlers(){window.removeEventListener("resize",this.onResize),this.distElement.removeEventListener("mousedown",this.onMouseDown),this.distElement.removeEventListener("touchstart",this.onTouchStart),window.removeEventListener("mousemove",this.onMouseMove),window.removeEventListener("touchmove",this.onTouchMove),window.removeEventListener("mouseup",this.onMouseUp),window.removeEventListener("touchend",this.onTouchEnd)}setHandlers(){window.addEventListener("resize",this.onResize,!1),this.app.getSettings().useMouseEvents&&(this.distElement.addEventListener("mousedown",this.onMouseDown),this.distElement.addEventListener("touchstart",this.onTouchStart),window.addEventListener("mousemove",this.onMouseMove),window.addEventListener("touchmove",this.onTouchMove,{passive:!this.app.getSettings().mobileScrollSupport}),window.addEventListener("mouseup",this.onMouseUp),window.addEventListener("touchend",this.onTouchEnd))}getMousePos(t,e){const i=this.distElement.getBoundingClientRect();return{x:t-i.left,y:e-i.top}}checkTarget(t){return!this.app.getSettings().clickEventForward||!["a","button"].includes(t.tagName.toLowerCase())}}class c extends p{constructor(t,e,i,s){super(t,e,i),this.wrapper.insertAdjacentHTML("afterbegin",'<div class="stf__block"></div>'),this.distElement=t.querySelector(".stf__block"),this.items=s;for(const t of s)this.distElement.appendChild(t);this.setHandlers()}clear(){for(const t of this.items)this.parentElement.appendChild(t)}updateItems(t){this.removeHandlers(),this.distElement.innerHTML="";for(const e of t)this.distElement.appendChild(e);this.items=t,this.setHandlers()}update(){this.app.getRender().update()}}class u extends p{constructor(t,e,i){super(t,e,i),this.wrapper.innerHTML='<canvas class="stf__canvas"></canvas>',this.canvas=t.querySelectorAll("canvas")[0],this.distElement=this.canvas,this.resizeCanvas(),this.setHandlers()}resizeCanvas(){const t=getComputedStyle(this.canvas),e=parseInt(t.getPropertyValue("width"),10),i=parseInt(t.getPropertyValue("height"),10);this.canvas.width=e,this.canvas.height=i}getCanvas(){return this.canvas}update(){this.resizeCanvas(),this.app.getRender().update()}}class w extends l{constructor(t,e,i){super(t,e),this.outerShadow=null,this.innerShadow=null,this.hardShadow=null,this.hardInnerShadow=null,this.element=i,this.createShadows()}createShadows(){this.element.insertAdjacentHTML("beforeend",'<div class="stf__outerShadow"></div>\n             <div class="stf__innerShadow"></div>\n             <div class="stf__hardShadow"></div>\n             <div class="stf__hardInnerShadow"></div>'),this.outerShadow=this.element.querySelector(".stf__outerShadow"),this.innerShadow=this.element.querySelector(".stf__innerShadow"),this.hardShadow=this.element.querySelector(".stf__hardShadow"),this.hardInnerShadow=this.element.querySelector(".stf__hardInnerShadow")}clearShadow(){super.clearShadow(),this.outerShadow.style.cssText="display: none",this.innerShadow.style.cssText="display: none",this.hardShadow.style.cssText="display: none",this.hardInnerShadow.style.cssText="display: none"}reload(){this.element.querySelector(".stf__outerShadow")||this.createShadows()}drawHardInnerShadow(){const t=this.getRect(),e=this.shadow.progress>100?200-this.shadow.progress:this.shadow.progress;let i=(100-e)*(2.5*t.pageWidth)/100+20;i>t.pageWidth&&(i=t.pageWidth);let s=`\n            display: block;\n            z-index: ${(this.getSettings().startZIndex+5).toString(10)};\n            width: ${i}px;\n            height: ${t.height}px;\n            background: linear-gradient(to right,\n                rgba(0, 0, 0, ${this.shadow.opacity*e/100}) 5%,\n                rgba(0, 0, 0, 0) 100%);\n            left: ${t.left+t.width/2}px;\n            transform-origin: 0 0;\n        `;s+=0===this.getDirection()&&this.shadow.progress>100||1===this.getDirection()&&this.shadow.progress<=100?"transform: translate3d(0, 0, 0);":"transform: translate3d(0, 0, 0) rotateY(180deg);",this.hardInnerShadow.style.cssText=s}drawHardOuterShadow(){const t=this.getRect();let e=(100-(this.shadow.progress>100?200-this.shadow.progress:this.shadow.progress))*(2.5*t.pageWidth)/100+20;e>t.pageWidth&&(e=t.pageWidth);let i=`\n            display: block;\n            z-index: ${(this.getSettings().startZIndex+4).toString(10)};\n            width: ${e}px;\n            height: ${t.height}px;\n            background: linear-gradient(to left, rgba(0, 0, 0, ${this.shadow.opacity}) 5%, rgba(0, 0, 0, 0) 100%);\n            left: ${t.left+t.width/2}px;\n            transform-origin: 0 0;\n        `;i+=0===this.getDirection()&&this.shadow.progress>100||1===this.getDirection()&&this.shadow.progress<=100?"transform: translate3d(0, 0, 0) rotateY(180deg);":"transform: translate3d(0, 0, 0);",this.hardShadow.style.cssText=i}drawInnerShadow(){const t=this.getRect(),e=3*this.shadow.width/4,i=0===this.getDirection()?e:0,s=0===this.getDirection()?"to left":"to right",n=this.convertToGlobal(this.shadow.pos),r=this.shadow.angle+3*Math.PI/2,o=[this.pageRect.topLeft,this.pageRect.topRight,this.pageRect.bottomRight,this.pageRect.bottomLeft];let a="polygon( ";for(const t of o){let e=1===this.getDirection()?{x:-t.x+this.shadow.pos.x,y:t.y-this.shadow.pos.y}:{x:t.x-this.shadow.pos.x,y:t.y-this.shadow.pos.y};e=h.GetRotatedPoint(e,{x:i,y:100},r),a+=e.x+"px "+e.y+"px, "}a=a.slice(0,-2),a+=")";const g=`\n            display: block;\n            z-index: ${(this.getSettings().startZIndex+10).toString(10)};\n            width: ${e}px;\n            height: ${2*t.height}px;\n            background: linear-gradient(${s},\n                rgba(0, 0, 0, ${this.shadow.opacity}) 5%,\n                rgba(0, 0, 0, 0.05) 15%,\n                rgba(0, 0, 0, ${this.shadow.opacity}) 35%,\n                rgba(0, 0, 0, 0) 100%);\n            transform-origin: ${i}px 100px;\n            transform: translate3d(${n.x-i}px, ${n.y-100}px, 0) rotate(${r}rad);\n            clip-path: ${a};\n            -webkit-clip-path: ${a};\n        `;this.innerShadow.style.cssText=g}drawOuterShadow(){const t=this.getRect(),e=this.convertToGlobal({x:this.shadow.pos.x,y:this.shadow.pos.y}),i=this.shadow.angle+3*Math.PI/2,s=1===this.getDirection()?this.shadow.width:0,n=0===this.getDirection()?"to right":"to left",r=[{x:0,y:0},{x:t.pageWidth,y:0},{x:t.pageWidth,y:t.height},{x:0,y:t.height}];let o="polygon( ";for(const t of r)if(null!==t){let e=1===this.getDirection()?{x:-t.x+this.shadow.pos.x,y:t.y-this.shadow.pos.y}:{x:t.x-this.shadow.pos.x,y:t.y-this.shadow.pos.y};e=h.GetRotatedPoint(e,{x:s,y:100},i),o+=e.x+"px "+e.y+"px, "}o=o.slice(0,-2),o+=")";const a=`\n            display: block;\n            z-index: ${(this.getSettings().startZIndex+10).toString(10)};\n            width: ${this.shadow.width}px;\n            height: ${2*t.height}px;\n            background: linear-gradient(${n}, rgba(0, 0, 0, ${this.shadow.opacity}), rgba(0, 0, 0, 0));\n            transform-origin: ${s}px 100px;\n            transform: translate3d(${e.x-s}px, ${e.y-100}px, 0) rotate(${i}rad);\n            clip-path: ${o};\n            -webkit-clip-path: ${o};\n        `;this.outerShadow.style.cssText=a}drawLeftPage(){"portrait"!==this.orientation&&null!==this.leftPage&&(1===this.direction&&null!==this.flippingPage&&"hard"===this.flippingPage.getDrawingDensity()?(this.leftPage.getElement().style.zIndex=(this.getSettings().startZIndex+5).toString(10),this.leftPage.setHardDrawingAngle(180+this.flippingPage.getHardAngle()),this.leftPage.draw(this.flippingPage.getDrawingDensity())):this.leftPage.simpleDraw(0))}drawRightPage(){null!==this.rightPage&&(0===this.direction&&null!==this.flippingPage&&"hard"===this.flippingPage.getDrawingDensity()?(this.rightPage.getElement().style.zIndex=(this.getSettings().startZIndex+5).toString(10),this.rightPage.setHardDrawingAngle(180+this.flippingPage.getHardAngle()),this.rightPage.draw(this.flippingPage.getDrawingDensity())):this.rightPage.simpleDraw(1))}drawBottomPage(){if(null===this.bottomPage)return;const t=null!=this.flippingPage?this.flippingPage.getDrawingDensity():null;"portrait"===this.orientation&&1===this.direction||(this.bottomPage.getElement().style.zIndex=(this.getSettings().startZIndex+3).toString(10),this.bottomPage.draw(t))}drawFrame(){this.clear(),this.drawLeftPage(),this.drawRightPage(),this.drawBottomPage(),null!=this.flippingPage&&(this.flippingPage.getElement().style.zIndex=(this.getSettings().startZIndex+5).toString(10),this.flippingPage.draw()),null!=this.shadow&&null!==this.flippingPage&&("soft"===this.flippingPage.getDrawingDensity()?(this.drawOuterShadow(),this.drawInnerShadow()):(this.drawHardOuterShadow(),this.drawHardInnerShadow()))}clear(){for(const t of this.app.getPageCollection().getPages())t!==this.leftPage&&t!==this.rightPage&&t!==this.flippingPage&&t!==this.bottomPage&&(t.getElement().style.cssText="display: none"),t.getTemporaryCopy()!==this.flippingPage&&t.hideTemporaryCopy()}update(){super.update(),null!==this.rightPage&&this.rightPage.setOrientation(1),null!==this.leftPage&&this.leftPage.setOrientation(0)}}class x{constructor(){this._default={startPage:0,size:"fixed",width:0,height:0,minWidth:0,maxWidth:0,minHeight:0,maxHeight:0,drawShadow:!0,flippingTime:1e3,usePortrait:!0,startZIndex:0,autoSize:!0,maxShadowOpacity:1,showCover:!1,mobileScrollSupport:!0,swipeDistance:30,clickEventForward:!0,useMouseEvents:!0,showPageCorners:!0,disableFlipByClick:!1}}getSettings(t){const e=this._default;if(Object.assign(e,t),"stretch"!==e.size&&"fixed"!==e.size)throw new Error('Invalid size type. Available only "fixed" and "stretch" value');if(e.width<=0||e.height<=0)throw new Error("Invalid width or height");if(e.flippingTime<=0)throw new Error("Invalid flipping time");return"stretch"===e.size?(e.minWidth<=0&&(e.minWidth=100),e.maxWidth<e.minWidth&&(e.maxWidth=2e3),e.minHeight<=0&&(e.minHeight=100),e.maxHeight<e.minHeight&&(e.maxHeight=2e3)):(e.minWidth=e.width,e.maxWidth=e.width,e.minHeight=e.height,e.maxHeight=e.height),e}}!function(t,e){void 0===e&&(e={});var i=e.insertAt;if(t&&"undefined"!=typeof document){var s=document.head||document.getElementsByTagName("head")[0],n=document.createElement("style");n.type="text/css","top"===i&&s.firstChild?s.insertBefore(n,s.firstChild):s.appendChild(n),n.styleSheet?n.styleSheet.cssText=t:n.appendChild(document.createTextNode(t))}}(".stf__parent {\n  position: relative;\n  display: block;\n  box-sizing: border-box;\n  transform: translateZ(0);\n\n  -ms-touch-action: pan-y;\n  touch-action: pan-y;\n}\n\n.sft__wrapper {\n  position: relative;\n  width: 100%;\n  box-sizing: border-box;\n}\n\n.stf__parent canvas {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n  left: 0;\n  top: 0;\n}\n\n.stf__block {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n  box-sizing: border-box;\n  perspective: 2000px;\n}\n\n.stf__item {\n  display: none;\n  position: absolute;\n  transform-style: preserve-3d;\n}\n\n.stf__outerShadow {\n  position: absolute;\n  left: 0;\n  top: 0;\n}\n\n.stf__innerShadow {\n  position: absolute;\n  left: 0;\n  top: 0;\n}\n\n.stf__hardShadow {\n  position: absolute;\n  left: 0;\n  top: 0;\n}\n\n.stf__hardInnerShadow {\n  position: absolute;\n  left: 0;\n  top: 0;\n}");t.PageFlip=class extends class{constructor(){this.events=new Map}on(t,e){return this.events.has(t)?this.events.get(t).push(e):this.events.set(t,[e]),this}off(t){this.events.delete(t)}trigger(t,e,i=null){if(this.events.has(t))for(const s of this.events.get(t))s({data:i,object:e})}}{constructor(t,e){super(),this.isUserTouch=!1,this.isUserMove=!1,this.setting=null,this.pages=null,this.setting=(new x).getSettings(e),this.block=t}destroy(){this.ui.destroy(),this.block.remove()}update(){this.render.update(),this.pages.show()}loadFromImages(t){this.ui=new u(this.block,this,this.setting);const e=this.ui.getCanvas();this.render=new d(this,this.setting,e),this.flipController=new g(this.render,this),this.pages=new n(this,this.render,t),this.pages.load(),this.render.start(),this.pages.show(this.setting.startPage),setTimeout(()=>{this.ui.update(),this.trigger("init",this,{page:this.setting.startPage,mode:this.render.getOrientation()})},1)}loadFromHTML(t){this.ui=new c(this.block,this,this.setting,t),this.render=new w(this,this.setting,this.ui.getDistElement()),this.flipController=new g(this.render,this),this.pages=new o(this,this.render,this.ui.getDistElement(),t),this.pages.load(),this.render.start(),this.pages.show(this.setting.startPage),setTimeout(()=>{this.ui.update(),this.trigger("init",this,{page:this.setting.startPage,mode:this.render.getOrientation()})},1)}updateFromImages(t){const e=this.pages.getCurrentPageIndex();this.pages.destroy(),this.pages=new n(this,this.render,t),this.pages.load(),this.pages.show(e),this.trigger("update",this,{page:e,mode:this.render.getOrientation()})}updateFromHtml(t){const e=this.pages.getCurrentPageIndex();this.pages.destroy(),this.pages=new o(this,this.render,this.ui.getDistElement(),t),this.pages.load(),this.ui.updateItems(t),this.render.reload(),this.pages.show(e),this.trigger("update",this,{page:e,mode:this.render.getOrientation()})}clear(){this.pages.destroy(),this.ui.clear()}turnToPrevPage(){this.pages.showPrev()}turnToNextPage(){this.pages.showNext()}turnToPage(t){this.pages.show(t)}flipNext(t="top"){this.flipController.flipNext(t)}flipPrev(t="top"){this.flipController.flipPrev(t)}flip(t,e="top"){this.flipController.flipToPage(t,e)}updateState(t){this.trigger("changeState",this,t)}updatePageIndex(t){this.trigger("flip",this,t)}updateOrientation(t){this.ui.setOrientationStyle(t),this.update(),this.trigger("changeOrientation",this,t)}getPageCount(){return this.pages.getPageCount()}getCurrentPageIndex(){return this.pages.getCurrentPageIndex()}getPage(t){return this.pages.getPage(t)}getRender(){return this.render}getFlipController(){return this.flipController}getOrientation(){return this.render.getOrientation()}getBoundsRect(){return this.render.getRect()}getSettings(){return this.setting}getUI(){return this.ui}getState(){return this.flipController.getState()}getPageCollection(){return this.pages}startUserTouch(t){this.mousePosition=t,this.isUserTouch=!0,this.isUserMove=!1}userMove(t,e){this.isUserTouch||e||!this.setting.showPageCorners?this.isUserTouch&&h.GetDistanceBetweenTwoPoint(this.mousePosition,t)>5&&(this.isUserMove=!0,this.flipController.fold(t)):this.flipController.showCorner(t)}userStop(t,e=!1){this.isUserTouch&&(this.isUserTouch=!1,e||(this.isUserMove?this.flipController.stopMove():this.flipController.flip(t)))}},Object.defineProperty(t,"__esModule",{value:!0})}));
  </script>
  <script>
    // ========== 数据注入开始 ==========
    // 以下变量由生成脚本注入

    const YEAR = {{YEAR}};
    const GENERATED_DATE = "{{GENERATED_DATE}}";

    // 12个月颜色配置
    const MONTH_COLORS = [
      { bg: '#b5d4f4', color: '#0c447c', label: '1月' },
      { bg: '#9fe1cb', color: '#085041', label: '2月' },
      { bg: '#fac775', color: '#633806', label: '3月' },
      { bg: '#f5c4b3', color: '#712b13', label: '4月' },
      { bg: '#d4c4f4', color: '#4c147c', label: '5月' },
      { bg: '#f4d4b5', color: '#7c4414', label: '6月' },
      { bg: '#b5f4d4', color: '#147c54', label: '7月' },
      { bg: '#f4b5d4', color: '#7c1454', label: '8月' },
      { bg: '#d4f4b5', color: '#547c14', label: '9月' },
      { bg: '#b5d4f4', color: '#147c8c', label: '10月' },
      { bg: '#f4b5b5', color: '#7c1414', label: '11月' },
      { bg: '#b5f4f4', color: '#147c7c', label: '12月' },
    ];

    // 国家前缀映射（支持多种括号格式）
    const COUNTRY_PREFIX_MAP = {
      // 方括号
      '[日]': '日本', '[日本]': '日本', '[美]': '美国', '[德]': '德国', '[英]': '英国',
      '[法]': '法国', '[哥伦比亚]': '哥伦比亚', '[秘鲁]': '秘鲁', '[塞尔维亚]': '塞尔维亚', '[韩]': '韩国', '[俄]': '俄罗斯',
      '[以色列]': '以色列', '[爱尔兰]': '爱尔兰', '[英美]': '英美', '[荷]': '荷兰',
      '[意大利]': '意大利', '[奥]': '奥地利', '[奥地利]': '奥地利', '[阿根廷]': '阿根廷',
      '[波兰]': '波兰', '[葡萄牙]': '葡萄牙', '[古希腊]': '古希腊',
      '[瑞典]': '瑞典', '[加拿大]': '加拿大', '[澳]': '澳大利亚',
      '[挪]': '挪威', '[南非]': '南非',
      '[英国]': '英国', '[加]': '加拿大', '[意]': '意大利', '[波]': '波兰',
      '[阿]': '阿根廷', '[捷克]': '捷克', '[西]': '西班牙',
      // 圆括号
      '(日)': '日本', '(美)': '美国', '(德)': '德国', '(英)': '英国',
      '(法)': '法国', '(韩)': '韩国', '(俄)': '俄罗斯', '(荷)': '荷兰',
      '(意)': '意大利', '(奥)': '奥地利', '(葡萄牙)': '葡萄牙',
      '(古希腊)': '古希腊', '(俄罗斯)': '俄罗斯',
      // 中文圆括号
      '（日）': '日本', '（美）': '美国', '（德）': '德国', '（英）': '英国',
      '（法）': '法国', '（韩）': '韩国', '（俄）': '俄罗斯',
      '（意）': '意大利', '（葡萄牙）': '葡萄牙',
      // 中文方括号 〔 〕
      '〔美〕': '美国', '〔英〕': '英国', '〔日〕': '日本', '〔德〕': '德国',
      '〔法〕': '法国', '〔俄〕': '俄罗斯', '〔意〕': '意大利', '〔波〕': '波兰',
    };

    // 国家旗帜
    const COUNTRY_FLAGS = {
      '中国': '🇨🇳', '日本': '🇯🇵', '美国': '🇺🇸', '德国': '🇩🇪',
      '英国': '🇬🇧', '法国': '🇫🇷', '塞尔维亚': '🇷🇸', '韩国': '🇰🇷',
      '俄罗斯': '🇷🇺', '以色列': '🇮🇱', '爱尔兰': '🇮🇪', '英美': '🇺🇸',
      '荷兰': '🇳🇱', '意大利': '🇮🇹', '奥地利': '🇦🇹', '阿根廷': '🇦🇷',
      '波兰': '🇵🇱', '葡萄牙': '🇵🇹', '古希腊': '🇬🇷', '瑞典': '🇸🇪',
      '挪威': '🇳🇴', '南非': '🇿🇦',
      '加拿大': '🇨🇦', '澳大利亚': '🇦🇺', '西班牙': '🇪🇸', '捷克': '🇨🇿',
      '哥伦比亚': '🇨🇴', '秘鲁': '🇵🇪',
      '巴西': '🇧🇷', '丹麦': '🇩🇰', '未标注': '🏳️',
    };

    // 括号内的简称/别名 → 国名（补充 COUNTRY_PREFIX_MAP 去掉括号后的文字）
    const COUNTRY_ALIASES = {
      '中': '中国', '中国': '中国', '清': '中国', '明': '中国', '唐': '中国',
      '宋': '中国', '元': '中国', '汉': '中国', '丹': '丹麦', '丹麦': '丹麦',
      '徳': '德国',
    };

    const UNKNOWN_COUNTRY = '未标注';

    function lookupCountryAlias(text) {
      for (const [prefix, country] of Object.entries(COUNTRY_PREFIX_MAP)) {
        if (prefix.slice(1, -1) === text) return country;
      }
      return COUNTRY_ALIASES[text] || '';
    }

    // 返回 { country, reason }；reason: prefix | bracket | chinese | translit | translator | latin
    function deriveCountryInfo(author, translator) {
      const a = String(author || '');
      // 1. 开头任意括号：[] () （） 【】 〔〕 ［］
      const m = a.match(/^\s*[\[(（【〔［]\s*([^\])）】〕］]+?)\s*[\])）】〕］]/);
      if (m) {
        const known = lookupCountryAlias(m[1]);
        return known ? { country: known, reason: 'prefix' } : { country: m[1], reason: 'bracket' };
      }
      // 2. 名字中间出现的已知前缀
      for (const [prefix, country] of Object.entries(COUNTRY_PREFIX_MAP)) {
        if (a.includes(prefix)) return { country, reason: 'prefix' };
      }
      // 3. 无前缀：去掉括号内容（常为外文原名）后判断
      const nameOnly = a.replace(/[\[(（【〔［《][^\])）】〕］》]*[\])）】〕］》]/g, '').trim();
      if (/[\u4e00-\u9fa5]/.test(nameOnly)) {
        if (/[·.•・．‧]/.test(nameOnly)) return { country: UNKNOWN_COUNTRY, reason: 'translit' };
        if (String(translator || '').trim()) return { country: UNKNOWN_COUNTRY, reason: 'translator' };
        return { country: '中国', reason: 'chinese' };
      }
      return { country: UNKNOWN_COUNTRY, reason: 'latin' };
    }

    function deriveCountry(author, translator) {
      return deriveCountryInfo(author, translator).country;
    }

    // 书籍数据（由生成脚本注入）
    const books = {{BOOKS_JSON}};
    const wereadData = {{WEREAD_JSON}};
    const allBooks = books.slice(); // preserve original for repeated filtering
    let searchQuery = '';
    let searchDebounce = null;

    // ========== 数据注入结束 ==========

    // ===== 初始化 =====
    const actualMonths = [...new Set(books.map(b => b.month))].sort((a, b) => a - b);
    const monthMeta = {};
    actualMonths.forEach(m => { monthMeta[m] = MONTH_COLORS[m - 1]; });

    const monthLabels = actualMonths.map(m => `${m}月`);
    const MONTH_RANGE = `${Math.min(...actualMonths)}月 – ${Math.max(...actualMonths)}月`;
    document.getElementById('subtitle').textContent = 'Nickilism';

    // ===== 统计计算 =====
    const totalBooks = books.length;

    // 国家统计（只统计非空国家）
    const countryCount = {};
    books.forEach(b => {
      if (b.country) {
        countryCount[b.country] = (countryCount[b.country] || 0) + 1;
      }
    });

    // 每月统计
    const monthCounts = {};
    actualMonths.forEach(m => { monthCounts[m] = 0; });
    books.forEach(b => { if (monthCounts[b.month] !== undefined) monthCounts[b.month]++; });

    // ===== 更新 DOM =====
    // ===== 星星计算 =====
    function stars(rating) {
      let full, half;
      if (rating >= 9) { full = 5; half = 0; }
      else if (rating >= 8.5) { full = 4; half = 1; }
      else if (rating >= 8.0) { full = 4; half = 0; }
      else if (rating >= 7.5) { full = 3; half = 1; }
      else if (rating >= 7.0) { full = 3; half = 0; }
      else { full = 2; half = 0; }
      const empty = 5 - full - half;
      return '<span class="star-filled">★</span>'.repeat(full) +
             (half ? '<span class="star-half">★</span>' : '') +
             '<span class="star-empty">☆</span>'.repeat(empty);
    }

    // ===== 筛选器 =====
    const filterMap = {
      all: () => true,
      high: b => b.rating >= 8.5,
      normal: b => b.rating >= 8.0 && b.rating < 8.5,
      low: b => b.rating <= 7.9,
      report: b => Boolean(b.report),
    };

    const selFilters = new Set();
    let ratingRange = null; // [lo,hi] 自定义分数段，与预设标签互斥
    let currentSortField = 'finish';
    let currentSortDir = 'desc';
    let booklistOpen = true;


    // 筛选卡片：书脊分数尺 6.0–10.0（41格），预设并集 + 阅读报告交集
    const FC_N = 41, FC_T = { low: [0,20], normal: [20,25], high: [25,41] };
    const FC_NAMES = { low: '7.9分以下', normal: '8.0–8.4分', high: '8.5分及以上' };
    let fcA = 0, fcB = FC_N, fcDrag = null;
    const fcPresetSel = () => ['low','normal','high'].filter(k => selFilters.has(k));
    function fcScoreOk(b) {
      if (ratingRange) return b.rating >= ratingRange[0] && b.rating <= ratingRange[1];
      const sel = fcPresetSel();
      return !sel.length || sel.some(k => filterMap[k](b));
    }
    (function initFilterCard(){
      const $ = id => document.getElementById(id);
      const wrap=$('fcWrap'), band=$('fcBand'), kLo=$('fcKLo'), kHi=$('fcKHi');
      if (!wrap) return;
      const veils=[$('fcVA'),$('fcVB')], stitches=[$('fcSA'),$('fcSB')];
      const tabs=[...document.querySelectorAll('.fc-tab')];
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let W=0;
      const pct=e=>(e/FC_N*100)+'%';
      function lit(){
        const sel=fcPresetSel();
        if(!sel.length) return [[fcA,fcB]];
        const r=sel.map(k=>FC_T[k].slice()).sort((x,y)=>x[0]-y[0]),out=[];
        r.forEach(s=>{const l=out[out.length-1]; if(l&&s[0]<=l[1]) l[1]=Math.max(l[1],s[1]); else out.push(s);});
        return out;
      }
      function unlit(){ let cur=0; const out=[]; lit().forEach(r=>{if(r[0]>cur)out.push([cur,r[0]]); cur=Math.max(cur,r[1]);}); if(cur<FC_N)out.push([cur,FC_N]); return out; }
      function rollDec(el,to,instant){
        if(el._to===to&&!instant) return; el._to=to;
        cancelAnimationFrame(el._raf);
        const from=el._cur===undefined?to:el._cur;
        if(instant||reduce||from===to){el._cur=to;el.textContent=to.toFixed(1);return;}
        const t0=performance.now();
        const step=now=>{const p=Math.max(0,Math.min(1,(now-t0)/500)),e=1-Math.pow(1-p,3),v=from+(to-from)*e;el._cur=v;el.textContent=v.toFixed(1);if(p<1)el._raf=requestAnimationFrame(step);else{el._cur=to;el.textContent=to.toFixed(1);}};
        el._raf=requestAnimationFrame(step);
      }
      // 书签物理：悬挂摆，静止停 rAF
      const mk=(el,off)=>({el,rb:el.querySelector('.fc-rb'),x:0,tx:0,pv:0,ang:0,av:0,init:false,off});
      const kn={lo:mk(kLo,7),hi:mk(kHi,-7)};
      let running=false,last=0;
      const paint=o=>{o.el.style.transform='translateX('+(o.x+o.off).toFixed(2)+'px)';o.rb.style.transform='rotate('+o.ang.toFixed(2)+'deg)';};
      function kick(){if(!running){running=true;last=performance.now();requestAnimationFrame(tick);}}
      function tick(now){
        const dt=Math.min(.033,Math.max(.001,(now-last)/1000)); last=now;
        let busy=false;
        ['lo','hi'].forEach(k=>{
          const o=kn[k];
          if(reduce){o.x=o.tx;o.ang=0;o.av=0;o.pv=0;}
          else{
            const f=1-Math.pow(fcDrag===k?.0006:.004,dt);
            const px=o.x; o.x+=(o.tx-o.x)*f;
            const v=(o.x-px)/dt; let a=(v-o.pv)/dt; o.pv=v;
            a=Math.max(-20000,Math.min(20000,a));
            const w=14,z=.2;
            o.av+=(-w*w*o.ang-2*z*w*o.av+.33*a)*dt;
            o.ang=Math.max(-26,Math.min(26,o.ang+o.av*dt));
          }
          paint(o);
          if(Math.abs(o.tx-o.x)>.05||Math.abs(o.ang)>.05||Math.abs(o.av)>.5) busy=true;
        });
        if(busy) requestAnimationFrame(tick);
        else{running=false;['lo','hi'].forEach(k=>{const o=kn[k];o.x=o.tx;o.ang=0;o.av=0;o.pv=0;paint(o);});}
      }
      const measure=()=>{W=band.getBoundingClientRect().width;};
      function render(instant){
        const sel=fcPresetSel(), rep=selFilters.has('report');
        tabs.forEach(tab=>{const on=selFilters.has(tab.dataset.k);tab.classList.toggle('on',on);tab.setAttribute('aria-pressed',on);});
        $('fcTabs').classList.toggle('has',sel.length>0);
        $('fcRep').setAttribute('aria-checked',rep);
        const lo=6+fcA/10, hi=6+(fcB-1)/10;
        rollDec($('fcRLo'),lo,instant||!!fcDrag);
        rollDec($('fcRHi'),hi,instant||!!fcDrag);
        kLo.querySelector('.fc-tip').textContent=lo.toFixed(1);
        kHi.querySelector('.fc-tip').textContent=hi.toFixed(1);
        kLo.setAttribute('aria-valuenow',lo.toFixed(1)); kHi.setAttribute('aria-valuenow',hi.toFixed(1));
        if(W){
          if(fcDrag!=='lo') kn.lo.tx=fcA/FC_N*W;
          if(fcDrag!=='hi') kn.hi.tx=fcB/FC_N*W;
          if(!kn.lo.init){kn.lo.x=kn.lo.tx;kn.hi.x=kn.hi.tx;kn.lo.init=kn.hi.init=true;paint(kn.lo);paint(kn.hi);}
          kick();
        }
        const u=unlit(), l=lit();
        veils.forEach((v,i)=>{ if(u[i]){v.style.left=pct(u[i][0]);v.style.width=pct(u[i][1]-u[i][0]);} else v.style.width='0%'; });
        stitches.forEach((s,i)=>{ if(l[i]){s.style.left=pct(l[i][0]);s.style.width=pct(l[i][1]-l[i][0]);} else s.style.width='0%'; });
        wrap.classList.toggle('idle',!sel.length&&fcA===0&&fcB===FC_N);
        const parts=[];
        if(sel.length) parts.push(sel.map(k=>FC_NAMES[k]).join(' + '));
        else if(!(fcA===0&&fcB===FC_N)) parts.push(lo.toFixed(1)+'–'+hi.toFixed(1)+'分');
        if(rep) parts.push('仅阅读报告');
        $('fcFoot').textContent=parts.length?parts.join(' · '):'拖动书签选分数段，或点选分档';
      }
      window.__filterCardRender=render;
      window.__resetRatingSlider=function(){fcA=0;fcB=FC_N;ratingRange=null;render(false);};
      function setHull(){
        const sel=fcPresetSel();
        if(!sel.length){fcA=0;fcB=FC_N;return;}
        fcA=Math.min(...sel.map(k=>FC_T[k][0])); fcB=Math.max(...sel.map(k=>FC_T[k][1]));
      }
      tabs.forEach(tab=>tab.addEventListener('click',()=>{
        const k=tab.dataset.k;
        selFilters.has(k)?selFilters.delete(k):selFilters.add(k);
        ratingRange=null; setHull(); render(false); requestAnimationFrame(()=>setTimeout(applySearchAndFilter,0));
      }));
      $('fcRep').addEventListener('click',()=>{
        selFilters.has('report')?selFilters.delete('report'):selFilters.add('report');
        applySearchAndFilter();
      });
      function syncRange(){
        ratingRange=(fcA===0&&fcB===FC_N)?null:[6+fcA/10,6+(fcB-1)/10];
      }
      const rawX=e=>{const r=band.getBoundingClientRect();return Math.max(0,Math.min(r.width,e.clientX-r.left));};
      function moveTo(e){
        const x=rawX(e), c=Math.round(x/W*FC_N);
        if(fcDrag==='lo'){fcA=Math.max(0,Math.min(c,fcB-1));kn.lo.tx=Math.min(x,(fcB-1)/FC_N*W);}
        else{fcB=Math.min(FC_N,Math.max(c,fcA+1));kn.hi.tx=Math.max(x,(fcA+1)/FC_N*W);}
        syncRange(); render(true);
        const key=fcA+'-'+fcB;
        if(key!==moveTo._k){moveTo._k=key;clearTimeout(moveTo._t);moveTo._t=setTimeout(applySearchAndFilter,150);}
      }
      wrap.addEventListener('pointerdown',e=>{
        if(e.button!==undefined&&e.button!==0) return;
        measure();
        const x=rawX(e)/W*FC_N;
        fcDrag=(Math.abs(x-fcA)<Math.abs(x-fcB)||(Math.abs(x-fcA)===Math.abs(x-fcB)&&x<fcA))?'lo':'hi';
        fcPresetSel().forEach(k=>selFilters.delete(k));
        wrap.classList.add('drag');
        kLo.classList.toggle('on',fcDrag==='lo'); kHi.classList.toggle('on',fcDrag==='hi');
        try{wrap.setPointerCapture(e.pointerId);}catch(_){}
        moveTo(e);
      });
      wrap.addEventListener('pointermove',e=>{if(fcDrag)moveTo(e);});
      const end=()=>{if(!fcDrag)return;clearTimeout(moveTo._t);applySearchAndFilter();fcDrag=null;wrap.classList.remove('drag');kLo.classList.remove('on');kHi.classList.remove('on');render(false);};
      wrap.addEventListener('pointerup',end);
      wrap.addEventListener('pointercancel',end);
      [[kLo,'lo'],[kHi,'hi']].forEach(([el,k])=>el.addEventListener('keydown',e=>{
        const d=(e.key==='ArrowLeft'||e.key==='ArrowDown')?-1:(e.key==='ArrowRight'||e.key==='ArrowUp')?1:0;
        if(!d)return; e.preventDefault();
        fcPresetSel().forEach(x=>selFilters.delete(x));
        if(k==='lo') fcA=Math.max(0,Math.min(fcA+d,fcB-1)); else fcB=Math.min(FC_N,Math.max(fcB+d,fcA+1));
        syncRange(); applySearchAndFilter();
      }));
      window.addEventListener('resize',()=>{
        measure();
        kn.lo.tx=fcA/FC_N*W; kn.hi.tx=fcB/FC_N*W; kn.lo.x=kn.lo.tx; kn.hi.x=kn.hi.tx; paint(kn.lo); paint(kn.hi);
      });
      measure(); render(true);
    })();
    // ===== 搜索 + 筛选组合逻辑 =====
    const selCountries = new Set(), selMonths = new Set(); // 国家/月份多选：同维度内为或，跨维度为且
    // skip：计算某个维度自己的数量时，忽略它自己的选择
    function facet(skip) {
      return getSearchOnlyBooks().filter(b =>
        (skip === 'rating' || (fcScoreOk(b) && (!selFilters.has('report') || filterMap.report(b)))) &&
        (skip === 'country' || !selCountries.size || selCountries.has(b.country)) &&
        (skip === 'month' || !selMonths.size || selMonths.has(b.month)));
    }
    function getFilteredBooks() { return facet(null); }

    function getSearchOnlyBooks() {
      if (!searchQuery) return allBooks;
      const q = searchQuery.toLowerCase();
      return allBooks.filter(b =>
        (b.title && b.title.toLowerCase().includes(q)) ||
        (b.author && b.author.toLowerCase().includes(q))
      );
    }

    function updateFilterCounts(list) {
      // list = facet('rating')：搜索+国家+月份交集，未含分数/报告
      const rep = selFilters.has('report');
      document.querySelectorAll('.fc-tab').forEach(tab => {
        const el = tab.querySelector('.fc-c');
        const n = list.filter(b => filterMap[tab.dataset.k](b) && (!rep || filterMap.report(b))).length;
        rollTextNum(el, n, v => `×${v}`);
      });
      const repEl = document.getElementById('fcRepC');
      if (repEl) rollTextNum(repEl, list.filter(b => fcScoreOk(b) && filterMap.report(b)).length, v => `×${v}`);
      const hitEl = document.getElementById('fcHit');
      if (hitEl) rollTextNum(hitEl, facet(null).length, v => `${v}`);
      if (window.__filterCardRender) window.__filterCardRender(false);
    }

    function rollTextNum(el, val, fmt) {
      if (!el) return;
      const from = parseInt(el.dataset.rollVal || '0', 10);
      el.dataset.rollVal = val;
      if (from === val || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = fmt(val); return; }
      const t0 = performance.now();
      const step = now => {
        const k = Math.max(0, Math.min(1, (now - t0) / 500));
        el.textContent = fmt(Math.round(from + (val - from) * (1 - Math.pow(1 - k, 3))));
        if (k < 1 && el.dataset.rollVal == val) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    let statsShown = null, statsAnim = null;
    function tweenStats(target) {
      const els = { books: document.getElementById('total-books'),
        countries: document.getElementById('avg-reading-time'),
        pages: document.getElementById('total-pages') };
      const from = statsShown || { books: 0, countries: 0, pages: 0 };
      if (statsAnim) cancelAnimationFrame(statsAnim);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        statsShown = { ...target };
        if (els.books) els.books.textContent = target.books;
        if (els.countries) els.countries.textContent = target.countries;
        els.pages.textContent = target.pages.toLocaleString();
        return;
      }
      const t0 = performance.now(), dur = 500;
      const step = () => {
        const k = Math.max(0, Math.min(1, (performance.now() - t0) / dur));
        const e = 1 - Math.pow(1 - k, 3);
        statsShown = {};
        for (const key of ['books', 'countries', 'pages']) {
          const v = Math.round(from[key] + (target[key] - from[key]) * e);
          statsShown[key] = v;
          if (els[key]) els[key].textContent = key === 'pages' ? v.toLocaleString() : v;
        }
        if (k < 1) statsAnim = requestAnimationFrame(step);
      };
      statsAnim = requestAnimationFrame(step);
    }
    function updateStats(list) {
      tweenStats({
        books: list.length,
        pages: list.reduce((s, b) => s + (parseInt(b.pages) || 0), 0),
        countries: new Set(list.map(b => b.country).filter(c => c && c !== '未标注')).size
      });
      const cc = {};
      facet('country').forEach(b => { if (b.country) cc[b.country] = (cc[b.country] || 0) + 1; });
      const cg = document.getElementById('country-grid');
      let order = Object.entries(countryCount).sort((a, b) => (a[0] === '未标注') - (b[0] === '未标注') || b[1] - a[1]);
      if (new URLSearchParams(location.search).has('ctdemo')) { const demo=['法国','德国','意大利','西班牙','俄罗斯','加拿大','澳大利亚','印度','韩国']; demo.forEach((c,i)=>{ if(!order.some(([x])=>x===c)) order.push([c,9-i]); }); }
      const per = matchMedia('(min-width: 900px)').matches ? 16 : 12; /* 桌面每跨页16国(每页8行)，手机12国 */
      if (!window.__ctMqBound) { window.__ctMqBound = 1; matchMedia('(min-width: 900px)').addEventListener('change', () => applySearchAndFilter()); }
      /* 金句只放最后：手机字号13.5px实测金句块高115px(正文4行)/行高32px需>=4空行，桌面高99px(3行)/行高40px需>=3空行。
         中间跨页不放；末跨页右页空白或剩余空行够则金句放右页剩余空间，不够则另起一跨页(左页空白、右页金句，扉页居右页)。 */
      const half0 = per / 2, spreadList = [];
      if (!window.__ctFontBound) { window.__ctFontBound = 1;
        if (document.fonts) document.fonts.addEventListener('loadingdone', () => { if (!cg.dataset.flipping) applySearchAndFilter(); });
        let rw = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - rw) < 2) return; rw = innerWidth;
          clearTimeout(window.__ctResizeT); window.__ctResizeT = setTimeout(() => applySearchAndFilter(), 300); }); }
      const measureQuote = () => { const desk = per === 16;
        const w = Math.max(60, (cg.clientWidth - (desk ? 12 : 10)) / 2 - (desk ? 16 : 39)); /* 桌面金句借页边距:叶padding70-负margin54=16 */
        const t = document.createElement('div'); t.className = 'ct-quote'; t.dataset.pos = 'foot';
        t.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;flex:none;width:' + w + 'px';
        t.innerHTML = '<span class="ct-qmark" aria-hidden="true">\u201c</span><p><span class="ct-ln">We do not think ourselves</span> <span class="ct-ln">into new ways of living;</span></p><p><span class="ct-ln">we live ourselves into</span> <span class="ct-ln">new ways of thinking.</span></p>';
        cg.appendChild(t); const B = Math.ceil(t.getBoundingClientRect().height); t.remove(); return B; };
      const qNeed = Math.ceil((measureQuote() + 22 + 6) / (per === 16 ? 40 : 32));
      const nSpread = Math.max(1, Math.ceil(order.length / per));
      for (let s = 0; s < nSpread; s++) {
        const items = order.slice(s * per, s * per + per);
        if (s < nSpread - 1) { spreadList.push({ items, quote: null }); continue; }
        const rightN = Math.max(0, items.length - half0), empty = half0 - rightN;
        if (empty >= qNeed) spreadList.push({ items, quote: rightN ? 'foot' : 'center' });
        else { spreadList.push({ items, quote: null }); spreadList.push({ items: [], quote: 'dedicated', dedicated: true }); }
      }
      const spreads = spreadList.length;
      window.__ctSpread = Math.min(window.__ctSpread || 0, spreads - 1);
      const spreadOrder = spreadList[window.__ctSpread].items;
      const sig = order.map(([c, n]) => c + ':' + n).join('|') + '@' + per + '/' + spreads + '/' + spreadList.map(x => x.quote || '-').join(',') + '/' + Math.round(cg.clientWidth / 24);
      const fillRows = root => root.querySelectorAll('.ct-row').forEach(r => {
        if (!r.dataset.c) return;
        const c = r.dataset.c, count = cc[c] || 0, on = selCountries.has(c);
        r.setAttribute('aria-pressed', on); r.disabled = !count && !on;
        r.setAttribute('aria-label', c + ' ' + count + ' 本');
        const bEl = r.querySelector('b');
        if (!bEl) return;
        if (bEl.dataset.rollVal === undefined) { bEl.textContent = count; bEl.dataset.rollVal = count; }
        else rollTextNum(bEl, count, v => `${v}`);
      });
      window.__ctList = list; window.__ctFillRows = fillRows; // 翻页闭包在建页时绑定，读数/本数须取最新一轮
      if (cg.dataset.sig !== sig) {
        cg.dataset.sig = sig;
        if (window.__ctPf) { try { window.__ctPf.destroy(); } catch (e) {} window.__ctPf = null; }
        cg.textContent = '';
        const cd = String(Math.max(...order.map(([, n]) => n), 1)).length;
        cg.style.setProperty('--cd', cd);
        const W = cd * 9 + 12, H = 26;
        const ringD = (() => { const cx=W/2,cy=H/2,rx=W/2-2.4,ry=H/2-2.6,N=44,P=[];
          for (let i=0;i<=N;i++){const th=-2.35+i/N*Math.PI*2*1.07,s=.955+.075*i/N+.018*Math.sin(th*3+1.2);P.push([cx+rx*s*Math.cos(th),cy+ry*s*Math.sin(th)]);}
          const f=p=>p[0].toFixed(1)+' '+p[1].toFixed(1);
          let d='M'+f(P[0]); for(let i=1;i<N;i++) d+=' Q'+f(P[i])+' '+f([(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2]);
          return d+' L'+f(P[N]); })();
        const half = per / 2;
        const buildLeaf = (leafList, idx, spreadIdx, quoteHere, blankLeft) => {
          const leaf = document.createElement('div'); leaf.className = 'ct-leaf' + (idx ? ' ct-r' : '');
          leafList.forEach(([country]) => {
            const b = document.createElement('button'); b.type = 'button'; b.className = 'ct-row';
            b.dataset.c = country; b.setAttribute('aria-pressed', 'false');
            const nm = document.createElement('span'); nm.className = 'ct-nm'; nm.textContent = country; nm.title = country;
            const dots = document.createElement('i'); dots.className = 'ct-dots'; dots.setAttribute('aria-hidden', 'true');
            const n = document.createElement('span'); n.className = 'ct-n';
            n.innerHTML = `<svg class="ct-ring" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false"><path d="${ringD}" pathLength="1"/></svg><b></b>`;
            b.append(nm, dots, n); leaf.appendChild(b);
          });
          const fo = document.createElement('span'); fo.className = 'ct-fo'; fo.textContent = ['i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii'][spreadIdx*2+idx] || (spreadIdx*2+idx+1); fo.setAttribute('aria-hidden', 'true');
          if (quoteHere && (quoteHere==='dedicated' ? !idx : idx)) { const q=document.createElement('div'); q.className='ct-quote'; q.dataset.pos=quoteHere==='dedicated'?'center':quoteHere;
            q.innerHTML='<span class="ct-qmark" aria-hidden="true">\u201c</span><p><span class="ct-ln">We do not think ourselves</span> <span class="ct-ln">into new ways of living;</span></p><p><span class="ct-ln">we live ourselves into</span> <span class="ct-ln">new ways of thinking.</span></p>';
            leaf.appendChild(q); }
          else for (let k=leafList.length;k<half;k++){ const sp=document.createElement('div'); sp.className='ct-row'; sp.style.visibility='hidden'; sp.textContent='\u00a0'; leaf.appendChild(sp); }
          leaf.appendChild(fo); return leaf; /* 两页都留页码行:题词跨页与目录跨页等高 */
        };
        const book = document.createElement('div'); book.className = 'ct-book';
        spreadList.forEach((sp, si) => {
          [sp.items.slice(0, half), sp.items.slice(half)].forEach((leafList, idx) => {
            const pg = document.createElement('div'); pg.className = 'ct-page ' + (idx ? 'r' : 'l');
            pg.appendChild(buildLeaf(leafList, idx, si, sp.quote, sp.dedicated));
            book.appendChild(pg);
          });
        });
        cg.appendChild(book);
        let arL = null, arR = null;
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const desk = per === 16;
        const pageW = Math.max(120, Math.floor((cg.clientWidth - (desk ? 12 : 10)) / 2));
        const pageH = desk ? 376 : 222; /* 8行x41+边距28+页码20 / 6行x33+边距9+页码15,高度稳定不随跨页变 */
        const pf = new St.PageFlip(book, { width: pageW, height: pageH, size: 'fixed', showCover: false, usePortrait: false,
          startPage: (window.__ctSpread || 0) * 2, flippingTime: 700, maxShadowOpacity: .45, drawShadow: true,
          mobileScrollSupport: true, swipeDistance: 30, disableFlipByClick: true, clickEventForward: true,
          useMouseEvents: !reduced, showPageCorners: !reduced });
        pf.loadFromHTML(book.querySelectorAll('.ct-page'));
        window.__ctPf = pf;
        const syncSpread = (pageIdx, arrows = true) => {
          window.__ctSpread = Math.min(spreads - 1, Math.round(pageIdx / 2));
          if (arrows && arL) arL.hidden = window.__ctSpread <= 0;
          if (arrows && arR) arR.hidden = window.__ctSpread >= spreads - 1;
          book.querySelectorAll('.ct-page').forEach((pg, i) => {
            const cur = Math.floor(i / 2) === window.__ctSpread;
            pg.setAttribute('aria-hidden', cur ? 'false' : 'true');
            pg.querySelectorAll('.ct-row[data-c]').forEach(r => { r.tabIndex = cur ? 0 : -1; });
          });
        };
        pf.on('flip', e => syncSpread(e.data, false)); /* flip事件在翻页开始就发,箭头等read落定再出现 */
        pf.on('changeState', e => { /* 翻页中隐藏箭头,落定(read)后按新跨页出现 */
          if (e.data === 'flipping' || e.data === 'user_fold') { if (arL) arL.hidden = true; if (arR) arR.hidden = true; }
          else if (e.data === 'read') syncSpread(pf.getCurrentPageIndex());
        });
        if (spreads > 1) {
          const mkArrow = (side, ch, label, fn) => { const a = document.createElement('button'); a.type = 'button';
            a.className = 'ct-arrow ' + side; a.textContent = ch; a.setAttribute('aria-label', label);
            a.onclick = ev => { ev.stopPropagation(); fn(); }; cg.appendChild(a); return a; };
          arL = mkArrow('l', '\u2039', '上一页', () => reduced ? pf.turnToPrevPage() : pf.flipPrev('bottom'));
          arR = mkArrow('r', '\u203a', '下一页', () => reduced ? pf.turnToNextPage() : pf.flipNext('bottom'));
        }
        syncSpread((window.__ctSpread || 0) * 2);
        cg.onkeydown = e => { if (spreads < 2) return;
          if (e.key === 'ArrowRight') { e.preventDefault(); reduced ? pf.turnToNextPage() : pf.flipNext('bottom'); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); reduced ? pf.turnToPrevPage() : pf.flipPrev('bottom'); } };
        let downAt = null;
        cg.onpointerdown = e => { downAt = [e.clientX, e.clientY]; };
        cg.onpointerup = e => { if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 12) {
          cg.dataset.suppress = '1'; setTimeout(() => delete cg.dataset.suppress, 350); } downAt = null; };
        cg.onclick = e => { if (cg.dataset.suppress) return; const b = e.target.closest('.ct-row'); if (!b || b.disabled || !b.dataset.c) return;
          selCountries.has(b.dataset.c) ? selCountries.delete(b.dataset.c) : selCountries.add(b.dataset.c);
          b.setAttribute('aria-pressed', selCountries.has(b.dataset.c)); /* 先让圈点动画走起来 */
          if (selCountries.size) cg.setAttribute('data-has-sel', ''); else cg.removeAttribute('data-has-sel');
          clearTimeout(window.__ctApplyT); /* 数据更新延迟一帧,连点合并 */
          requestAnimationFrame(() => { window.__ctApplyT = setTimeout(applySearchAndFilter, 0); }); };
      }
      if (selCountries.size) cg.setAttribute('data-has-sel', ''); else cg.removeAttribute('data-has-sel');
      fillRows(cg);
      const cr = document.getElementById('countryReadout');
      if (cr) {
        const distinct = new Set(facet('country').map(b => b.country).filter(c => c && c !== '未标注')).size;
        const pre = selCountries.size ? (selCountries.size === 1 ? [...selCountries][0] : `已选${selCountries.size}个国家`)
          : ((selMonths.size || searchQuery || selFilters.size || ratingRange) ? '当前' : '全年');
        const suf = selCountries.size ? '本' : '国';
        const val = selCountries.size ? list.length : distinct;
        cr.querySelector('.ms-rp').textContent = pre;
        cr.querySelector('.ms-rs').textContent = suf;
        const rn = cr.querySelector('.ms-rn');
        if (rn.dataset.rollVal === undefined) { rn.textContent = val; rn.dataset.rollVal = val; }
        else rollTextNum(rn, val, v => `${v}`);
        const live = document.getElementById('countryReadoutLive');
        clearTimeout(window.__crLiveT);
        window.__crLiveT = setTimeout(() => { if (live) live.textContent = pre + val + suf; }, 350);
        const sel = order.map(([c]) => c).filter(c => selCountries.has(c));
        document.getElementById('countryFoot').textContent = sel.length ? sel.length>3 ? '页码即本数 · 已选' + sel[0] + '等' + sel.length + '国' : '页码即本数 · 已选' + sel.join('、') : '页码即本数';
      }
      const ct = document.getElementById('countryTitle');
      if (ct && !ct.dataset.bound) {
        ct.dataset.bound = '1';
        const clearCountries = () => { if (selCountries.size) { selCountries.clear(); applySearchAndFilter(); } };
        ct.addEventListener('click', clearCountries);
        ct.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clearCountries(); } });
      }
      updateFilterCounts(facet('rating'));
      const picked = [...selCountries, ...[...selMonths].sort((a, b) => a - b).map(m => m + '月')];
      const clear = document.getElementById('clearPicked');
      if (clear) { clear.hidden = !picked.length; clear.textContent = picked.join(' · ') + '  ✕'; }
    }

    function bookSVG(color, width, shift, ribbon, ribbonAnim, ribbonDelay) {
      return `<svg viewBox="0 0 28 13" preserveAspectRatio="none" style="width:${width}%;left:${shift}px" aria-hidden="true">
<path fill="${color}" d="M6 0H27Q28.4 1 27 2H25Q21.6 6.5 25 11H27Q28.4 12 27 13H6Q-2 6.5 6 0Z"/>
<path fill="#F5EEDD" d="M7 2H25Q21.6 6.5 25 11H7Q3.6 6.5 7 2Z"/>
<path fill="none" stroke="#C9B994" stroke-width=".45" d="M7 4.3H23.6M6 6.5H23M7 8.7H23.6"/>
<path fill="#5A4020" opacity=".14" d="M25 2Q21.6 6.5 25 11H22.6Q19.4 6.5 22.6 2ZM7 2H25V3H6.4Z"/>
<path fill="none" stroke="#EBD59B" stroke-width=".9" stroke-linecap="round" d="M4.2 2.6Q1.2 6.5 4.2 10.4"/>
<path fill="none" stroke="#fff" opacity=".35" stroke-width=".7" d="M6 .6H26.4"/>
<path fill="#000" opacity=".12" d="M2.5 9.6Q4 11.5 6 13H8Z"/>
${ribbon ? '<path class="rb' + (ribbonAnim ? ' rb-new' : '') + '"' + (ribbonAnim && ribbonDelay ? ' style="animation-delay:' + ribbonDelay + 'ms"' : '') + ' fill="#B4432F" d="M20 1.5Q25.5 2 26 8V18L24.4 16.2 22.8 18V8Q22.6 4 19 2.6Z"/>' : ''}
</svg>`;
    }
    /* 书堆图（全部页每年书架同理：种子随机+节点复用+书单分片渲染+Selected Reads 全库口径，见 all.html renderYears）：counts 长度 12（下标0=1月），selected 为已选月份 Set（多选），onToggle(month) 点选回调 */
    function renderShelf(root, counts, selected, onToggle, animateMonths, fullMax) {
      const cloth = ['#45586F','#9A5F47','#748863','#8A4B55','#B39A5F','#527A7B','#A77B72','#565F66','#A48A68','#85718A'];
      const widths = [96, 88, 100, 91, 97], shifts = [0, 1, -1, .5, -.5];
      const grid = root.querySelector('.ms-g'), labels = root.querySelector('.ms-ls');
      const readout = root.querySelector('.ms-r');
      const total = counts.reduce((a, c) => a + c, 0);
      const desk = window.innerWidth >= 900;
      const unit = Math.min(desk ? 19 : 13, Math.floor((desk ? 140 : 96) / Math.max(...counts, 1)));
      if (!root.dataset.shelfInit) {
        root.dataset.shelfInit = '1';
        const maxN = Math.max(fullMax || 0, ...counts, 1);
        root.style.setProperty('--shelf-h', Math.max(52, Math.min(13, Math.floor(96 / maxN)) * maxN + 24) + 'px');
        root.style.setProperty('--shelf-h-d', Math.max(72, Math.min(19, Math.floor(140 / maxN)) * maxN + 30) + 'px');
      }
      const thick = [1, .82, 1.18, .9, 1.08, .86, 1.12];
      const prevCounts = root._prevCounts;
      const stackAnim = prevCounts ? new Set([...counts.map((n, i) => n !== prevCounts[i] ? i + 1 : 0).filter(Boolean), ...(animateMonths || [])]) : new Set();
      root._prevCounts = counts.slice();
      const months = counts.map((n, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ms-m' + (selected.has(i + 1) ? ' on' : '');
        b.setAttribute('aria-label', `${i + 1}月 ${n}本`);
        b.setAttribute('aria-pressed', selected.has(i + 1));
        const stack = Array.from({ length: n }, (_, k) =>
          bookSVG(cloth[(i * 3 + k * 7) % cloth.length], widths[(i + k) % 5], shifts[(i * 2 + k) % 5], k === n - 1, animateMonths && animateMonths.has(i + 1), Math.max(0, (n - 1) * 45 + 380))
            .replace('style="', `style="height:${(unit * thick[(i + k * 2) % 7]).toFixed(1)}px;${stackAnim.has(i + 1) ? `--k:${k};` : ''}`)
            .replace('<svg ', stackAnim.has(i + 1) ? '<svg class="stack-in" ' : '<svg ')).join('');
        b.innerHTML = `<div class="ms-s">${stack}<span>${n}</span></div>`;
        b.onclick = () => onToggle(i + 1);
        return b;
      });
      grid.classList.toggle('has', selected.size > 0);
      grid.replaceChildren(...months);
      labels.replaceChildren(...counts.map((_, i) => {
        const d = document.createElement('div');
        d.textContent = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i];
        if (selected.has(i + 1)) d.className = 'on';
        return d;
      }));
      const sel = [...selected].sort((a, b) => a - b);
      const msVal = selected.size ? sel.reduce((a, m) => a + counts[m - 1], 0) : total;
      const msFrom = parseInt(readout.dataset.val || '0', 10);
      readout.innerHTML = !selected.size ? `全年<b>${msFrom}</b>本`
        : sel.length === 1 ? `${sel[0]}月<b>${msFrom}</b>本` : `已选${sel.length}个月<b>${msFrom}</b>本`;
      readout.dataset.val = msVal;
      const msB = readout.querySelector('b');
      if (msB && msFrom !== msVal && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const t0 = performance.now();
        const stepMs = now => {
          const k = Math.max(0, Math.min(1, (now - t0) / 500));
          msB.textContent = Math.round(msFrom + (msVal - msFrom) * (1 - Math.pow(1 - k, 3)));
          if (k < 1 && readout.dataset.val == msVal) requestAnimationFrame(stepMs);
        };
        requestAnimationFrame(stepMs);
      } else if (msB) msB.textContent = msVal;
      const active = counts.filter(n => n > 0).length || 1;
      root.querySelector('.ms-f').textContent = sel.length
        ? `截至 ${sel[sel.length - 1]} 月累计 ${counts.slice(0, sel[sel.length - 1]).reduce((a, n) => a + n, 0)} 本`
        : `一本一层 · 月均 ${(total / active).toFixed(1)} 本`;
    }
    let prevSelMonths = new Set();
    function updateChart() {
      const counts = Array(12).fill(0);
      facet('month').forEach(b => { if (b.month >= 1 && b.month <= 12) counts[b.month - 1]++; });
      const animateMonths = new Set([...selMonths].filter(m => !prevSelMonths.has(m)));
      const fullCounts = Array(12).fill(0);
      allBooks.forEach(b => { if (b.month >= 1 && b.month <= 12) fullCounts[b.month - 1]++; });
      renderShelf(document.getElementById('monthShelf'), counts, selMonths, m => {
        selMonths.has(m) ? selMonths.delete(m) : selMonths.add(m);
        applySearchAndFilter();
      }, animateMonths, Math.max(...fullCounts, 1));
      prevSelMonths = new Set(selMonths);
      const shelfTitle = document.getElementById('shelfTitle');
      if (shelfTitle && !shelfTitle.dataset.bound) {
        shelfTitle.dataset.bound = '1';
        const clearMonths = () => { if (selMonths.size) { selMonths.clear(); applySearchAndFilter(); } };
        shelfTitle.addEventListener('click', clearMonths);
        shelfTitle.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clearMonths(); } });
      }
    }

    function applySearchAndFilter() {
      const filtered = getFilteredBooks();
      updateStats(filtered);
      updateChart();
      if (filtered.length > 0) {
        renderWall(filtered);
        renderBooklist(getSortedList(filtered));
        if (booklistOpen) {
          document.getElementById('booklist-content').classList.add('open');
          document.getElementById('booklist-toggle').classList.add('open');
        }
      } else {
        document.getElementById('cover-wall').innerHTML = '<div class="no-results">没有找到匹配的书籍</div>';
        document.getElementById('booklist-content').innerHTML = '<div class="no-results">没有找到匹配的书籍</div>';
        document.getElementById('wall-count').textContent = '0 本';
        rollTextNum(document.getElementById('booklist-count'), 0, v => `${v} 本`);
      }
      wallSearchUpdate(searchQuery);
    }

    // ===== 搜索框事件 =====
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');

    // 从 URL 预填
    const urlParams = new URLSearchParams(window.location.search);
    searchQuery = urlParams.get('search') || '';
    searchInput.value = searchQuery;
    if (searchQuery) searchClear.classList.add('visible');

    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        searchQuery = e.target.value.trim();
        const url = new URL(window.location);
        if (searchQuery) {
          url.searchParams.set('search', searchQuery);
        } else {
          url.searchParams.delete('search');
        }
        history.replaceState(null, '', url);
        searchClear.classList.toggle('visible', !!searchQuery);
        applySearchAndFilter();
      }, 150);
    });

    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      searchClear.classList.remove('visible');
      const url = new URL(window.location);
      url.searchParams.delete('search');
      history.replaceState(null, '', url);
      applySearchAndFilter();
      searchInput.focus();
    });

    searchInput.addEventListener('focus', () => wallSearchEnter());
    searchInput.addEventListener('blur', () => {
      setTimeout(() => {
        if (document.activeElement !== searchInput && !searchInput.value.trim() && !filterActive()) wallSearchExit();
      }, 120);
    });

    // ===== 筛选标题清除 =====
    const clearFilterCard = function () {
      selFilters.clear(); if (window.__resetRatingSlider) window.__resetRatingSlider();
      applySearchAndFilter();
    };
    document.querySelector('.filter-label').addEventListener('click', clearFilterCard);
    document.querySelector('.filter-label').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clearFilterCard(); }
    });

    // ===== 渲染封面墙 =====
    const wallNodes = new Map();
    function renderWall(list) {
      const wc = document.getElementById('wall-count');
      rollTextNum(wc, list.length, v => `${v} 本`);
      const wallEl = document.getElementById('cover-wall');
      wallEl.querySelectorAll('.no-results').forEach(el => el.remove());
      window.__wallList = list;
      const sorted = [...list].sort((a,b)=>{
        const k = window.__wallSort || 'finish';
        const dir = window.__wallSortDir === 'asc' ? -1 : 1;
        const d = k==='rating' ? (b.rating-a.rating) : k==='pages' ? ((parseInt(b.pages)||0)-(parseInt(a.pages)||0)) : 0;
        return dir * (d || b.finish.localeCompare(a.finish));
      });
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const firstRects = new Map();
      wallEl.querySelectorAll('.cover-item:not(.wall-leaving)').forEach(el => {
        firstRects.set(el.dataset.bookIdx, el.getBoundingClientRect());
      });
      const keep = new Set(sorted.map(b => String(allBooks.indexOf(b))));
      // 离开的封面：原地淡出缩小
      wallEl.querySelectorAll('.cover-item:not(.wall-leaving)').forEach(el => {
        if (!keep.has(el.dataset.bookIdx)) {
          const r = firstRects.get(el.dataset.bookIdx);
          const wr = wallEl.getBoundingClientRect();
          el.classList.add('wall-leaving');
          el.style.left = (r.left - wr.left) + 'px';
          el.style.top = (r.top - wr.top) + 'px';
          el.style.width = r.width + 'px';
          el.style.height = r.height + 'px';
          el.style.margin = '0';
          if (reduceMotion) { el.remove(); wallNodes.delete(el.dataset.bookIdx); return; }
          el.animate([
            { opacity: 1, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(0.85)' }
          ], { duration: 260, easing: 'ease-in', fill: 'forwards' }).onfinish = () => {
            el.remove(); wallNodes.delete(el.dataset.bookIdx);
          };
        }
      });
      // 留下/新进的封面：复用节点，按新顺序排
      const entering = [];
      sorted.forEach(b => {
        const idx = allBooks.indexOf(b);
        let item = wallNodes.get(String(idx));
        if (!item || item.classList.contains('wall-leaving')) {
          item = document.createElement('div');
          item.className = 'cover-item';
          item.dataset.bookIdx = idx;
          item.innerHTML = `
          <div class="cover-link" onclick="openBookPanel(${idx})" title="${escapeAttr(b.title)}">
            <div class="cover-img-wrap">
              <img src="${escapeAttr(b.cover)}" alt="${escapeAttr(b.title)}" loading="lazy" onerror="coverFallback(this,${idx})">
              <div class="cover-overlay">
                <div class="cover-title">${escapeHtml(b.title)}</div>
                <div class="cover-author">${escapeHtml(b.author)}</div>
                <div class="cover-rating">${stars(b.rating)} ${b.rating}</div>
              </div>
            </div>
          </div>`;
          wallNodes.set(String(idx), item);
          if (!firstRects.has(String(idx))) entering.push(item);
        }
        wallEl.appendChild(item);
      });
      if (reduceMotion) return;
      // FLIP：留下的封面从旧位置滑到新位置
      wallEl.querySelectorAll('.cover-item:not(.wall-leaving)').forEach(el => {
        const first = firstRects.get(el.dataset.bookIdx);
        if (!first) return;
        const last = el.getBoundingClientRect();
        const dx = first.left - last.left, dy = first.top - last.top;
        if (dx || dy) {
          el.animate([
            { transform: `translate(${dx}px, ${dy}px)` },
            { transform: 'translate(0, 0)' }
          ], { duration: 420, easing: 'cubic-bezier(.25,.8,.35,1)' });
        }
      });
      // 新进的封面：淡入放大，轻微错落
      entering.forEach((el, i) => {
        el.animate([
          { opacity: 0, transform: 'scale(0.88) translateY(8px)' },
          { opacity: 1, transform: 'scale(1) translateY(0)' }
        ], { duration: 380, delay: Math.min(i * 24, 240), easing: 'cubic-bezier(.25,.8,.35,1)', fill: 'backwards' });
      });
    }

    // ===== 渲染书单列表 =====
    function renderBooklist(list) {
      rollTextNum(document.getElementById('booklist-count'), list.length, v => `${v} 本`);
      const content = document.getElementById('booklist-content');
      content.innerHTML = list.map((b, idx) => {
        const m = monthMeta[b.month];
        let reviewSection = '';
        if (b.review) {
          const needsTruncation = b.review.length > 60;
          const truncatedText = needsTruncation ? b.review.substring(0, 60) + '...' : b.review;
          reviewSection = `
            <div class="book-review" id="review-${idx}" data-full="${encodeURIComponent(b.review)}" data-truncated="${needsTruncation}">
              ${escapeText(truncatedText).replace(/\n/g, '<br>')}
            </div>
            ${needsTruncation ? `<button class="review-more-btn" onclick="toggleReview(${idx}, this)">展开</button>` : ''}
          `;
        }
        const reportBtn = b.report
          ? `<a class="report-btn" href="${escapeAttr(b.report)}" target="_blank" rel="noopener">阅读报告</a>`
          : '';
        return `<div class="book-row">
          <div class="book-info">
            <div class="book-dates">${b.start}<br>${b.finish}</div>
            <div class="book-title-row">
              <div class="book-title" onclick="openBookPanel(${allBooks.indexOf(b)})">${escapeHtml(b.title)}</div>
              ${reportBtn}
            </div>
            <div class="book-author">${escapeHtml(b.author)}</div>
            <div class="book-meta">
              <span class="month-tag" style="background:${m.bg};color:${m.color}">${m.label}</span>
              <span class="star-rating">${stars(b.rating)}</span>
              <span class="rating-num">${b.rating}</span>
              ${b.pages ? `<span class="pages-tag">${b.pages}页</span>` : ''}
            </div>
            ${reviewSection}
          </div>
        </div>`;
      }).join('');
    }

    function toggleReview(idx, btn) {
      const review = document.getElementById(`review-${idx}`);
      const isCollapsed = btn.textContent === '展开';
      const fullText = decodeURIComponent(review.dataset.full);

      if (isCollapsed) {
        review.innerHTML = escapeText(fullText).replace(/\n/g, '<br>');
        btn.textContent = '收起';
      } else {
        review.innerHTML = escapeText(fullText.substring(0, 60)) + '...';
        btn.textContent = '展开';
      }
    }

    // ===== 展开/收起书单 =====
    function toggleBooklist() {
      const toggle = document.getElementById('booklist-toggle');
      const content = document.getElementById('booklist-content');
      booklistOpen = !booklistOpen;
      toggle.classList.toggle('open', booklistOpen);
      toggle.setAttribute('aria-expanded', String(booklistOpen));
      document.getElementById('booklistFoldLabel').textContent = booklistOpen ? '收起' : '展开';
      content.classList.toggle('open', booklistOpen);
    }

    // ===== 排序函数 =====
    function getSortedList(list) {
      const sorted = [...list];
      const dir = currentSortDir === 'desc' ? -1 : 1;
      switch (currentSortField) {
        case 'finish': return sorted.sort((a, b) => a.finish.localeCompare(b.finish) * dir);
        case 'rating': return sorted.sort((a, b) => (a.rating - b.rating) * dir);
        case 'pages': return sorted.sort((a, b) => ((parseInt(a.pages) || 0) - (parseInt(b.pages) || 0)) * dir);
        default: return sorted;
      }
    }

    // ===== 排序按钮事件 =====
    document.querySelectorAll('.sort-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const field = btn.dataset.sort;
        if (currentSortField === field) {
          // 同字段点击 → 切换方向
          currentSortDir = currentSortDir === 'desc' ? 'asc' : 'desc';
        } else {
          // 不同字段 → 切换到该字段，默认降序
          currentSortField = field;
          currentSortDir = 'desc';
        }
        // 更新按钮文字
        const fieldLabels = { finish: '时间', rating: '评分', pages: '页数' };
        document.querySelectorAll('.sort-btn').forEach(b => {
          const f = b.dataset.sort;
          const a = (currentSortField === f) ? currentSortDir : 'desc';
          b.textContent = fieldLabels[f] + (a === 'desc' ? ' ↓' : ' ↑');
          b.classList.toggle('active', currentSortField === f);
        });
        applySearchAndFilter();
      });
    });

    // ===== Book Notes Panel =====
    const panelOverlay = document.getElementById('panelOverlay');
    const bookPanel = document.getElementById('bookPanel');
    const panelClose = document.getElementById('panelClose');
    const panelBackBtn = document.getElementById('panelBackBtn');
    const panelHeader = document.getElementById('panelHeader');
    const panelBody = document.getElementById('panelBody');

    function isMobile() {
      return window.innerWidth < 600;
    }

    let panelOpen = false;
    let closingFromPopstate = false;


    function fmtReadDates(book) { // 乙方案
      if (!book.start || !book.finish) return '';
      const s = new Date(book.start), f = new Date(book.finish);
      if (isNaN(s) || isNaN(f)) return '';
      const days = Math.round((f - s) / 86400000) + 1;
      const fmt = d => (d.getFullYear() !== f.getFullYear() ? d.getFullYear() + '年' : '') + (d.getMonth() + 1) + '月' + d.getDate() + '日';
      return fmt(s) + ' – ' + fmt(f) + ' · ' + days + '天';
    }

    function openBookPanel(bookIndex) {
      const b = allBooks[bookIndex];
      if (!b) return;
      const weread = b.wereadId ? wereadData[b.wereadId] : null;
      renderPanelContent(b, weread);
      if (isMobile()) {
        // 移动端：用 history 管理导航，支持左边缘滑动返回
        history.pushState({ panel: true }, '');
      } else {
        // 桌面端：锁定背景滚动
        const scrollY = window.scrollY;
        // 必须在 position = 'fixed' 之前测量滚动条宽度和原有右内边距
        const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
        const basePadding = parseFloat(getComputedStyle(document.body).paddingRight);
        document.body.style.position = 'fixed';
        document.body.style.top = '-' + scrollY + 'px';
        document.body.style.width = '100%';
        document.body.style.paddingRight = (basePadding + scrollbarW) + 'px';
        document.body.dataset.scrollY = scrollY;
        panelOverlay.classList.add('active');
      }
      bookPanel.classList.add('active');
      panelOpen = true;
      panelBody.scrollTop = 0;
    }

    function closeBookPanel() {
      if (isMobile() && !closingFromPopstate) {
        // 移动端：通过 history.back() 关闭，popstate 会处理动画
        closingFromPopstate = true;
        history.back();
        return;
      }
      bookPanel.classList.remove('active');
      if (!isMobile()) {
        panelOverlay.classList.remove('active');
        // 桌面端：恢复背景滚动
        const scrollY = parseInt(document.body.dataset.scrollY || '0', 10);
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.paddingRight = '';
        delete document.body.dataset.scrollY;
        window.scrollTo(0, scrollY);
      }
      panelOpen = false;
      closingFromPopstate = false;
    }

    // 浏览器返回按钮 / 左边缘滑动返回
    window.addEventListener('popstate', (e) => {
      if (panelOpen) {
        closingFromPopstate = true;
        closeBookPanel();
      }
    });

    panelOverlay.addEventListener('click', closeBookPanel);
    panelClose.addEventListener('click', closeBookPanel);
    panelBackBtn.addEventListener('click', closeBookPanel);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && panelOpen) {
        closeBookPanel();
      }
    });

    function renderPanelContent(book, weread) {
      const coverHtml = book.doubanLink
        ? '<a href="' + escapeAttr(book.doubanLink) + '" target="_blank" style="display:block;flex-shrink:0;"><img class="panel-cover" src="' + escapeAttr(book.cover) + '" alt="' + escapeAttr(book.title) + '" onerror="this.style.display=\'none\'"></a>'
        : '<img class="panel-cover" src="' + escapeAttr(book.cover) + '" alt="' + escapeAttr(book.title) + '" onerror="this.style.display=\'none\'">';
      panelHeader.innerHTML =
        coverHtml +
        '<div class="panel-book-info">' +
          '<div class="panel-title-row"><div class="panel-title">' + (book.doubanLink ? '<a href="' + escapeAttr(book.doubanLink) + '" target="_blank" rel="noopener" style="color:inherit;text-decoration:none;">' + escapeHtml(book.title) + '</a>' : escapeHtml(book.title)) + '</div>' +
          (book.report ? '<a class="report-btn panel-report-btn" href="' + escapeAttr(book.report) + '" target="_blank" rel="noopener">阅读报告</a>' : '') +
          '</div>' +
          '<div class="panel-author">' + escapeHtml(book.author) + '</div>' +
          (weread && weread.rating
            ? '<div class="panel-rating">微信读书推荐值 <span class="panel-rating-score">' +
              (weread.rating / 10).toFixed(1) + '%</span> · ' +
              formatRatingCount(weread.ratingCount) + '人评价</div>'
            : '') +
          '<div class="panel-meta"><span class="year-tag">' + YEAR + '年</span>' +
            (fmtReadDates(book) ? '<span class="panel-dates">' + fmtReadDates(book) + '</span>' : '') +
          '</div>'
        + '</div>';

      let html = '';

      // 书籍简介（可折叠）
      if (book.summary) {
        const needsCollapse = book.summary.length > 150;
        html += '<div class="panel-section">';
        html += '<div class="panel-summary-toggle" onclick="togglePanelSummary(this)">';
        html += '<span class="panel-section-title" style="margin-bottom:0">书籍简介</span>';
        html += '<span class="panel-summary-arrow">▼</span>';
        html += '</div>';
        html += '<div class="panel-summary-text' + (needsCollapse ? ' collapsed' : '') + '" id="panelSummaryText">' +
          escapeText(book.summary).replace(/\n/g, '<br>') + '</div>';
        html += '</div>';
      }

      // 全书点评
      if (book.review) {
        html += '<div class="panel-section">';
        html += '<div class="panel-section-title">全书点评</div>';
        html += '<div class="panel-review-card">';
        const needsCollapse = book.review.length > 200;
        html += '<div class="panel-review-text' + (needsCollapse ? ' collapsed' : '') + '" id="panelReviewText">' +
          escapeText(book.review).replace(/\n/g, '<br>') + '</div>';
        if (needsCollapse) {
          html += '<button class="panel-review-toggle" onclick="togglePanelReview(this)">展开全文</button>';
        }
        html += '</div>';
        html += '</div>';
      }

      if (!weread) {
        if (!book.review && !book.summary) {
          html += '<div class="panel-empty">暂无微信读书笔记</div>';
        }
        panelBody.innerHTML = html;
        return;
      }

      // Tabs
      const hlCount = weread.highlights ? weread.highlights.length : 0;
      const thCount = weread.thoughts ? weread.thoughts.length : 0;
      const popCount = weread.popularHighlights ? weread.popularHighlights.length : 0;

      html += '<div class="panel-tabs">';
      html += '<button class="panel-tab active" data-tab="highlights">划线 (' + hlCount + ')</button>';
      html += '<button class="panel-tab" data-tab="thoughts">想法 (' + thCount + ')</button>';
      html += '<button class="panel-tab" data-tab="popular">热门划线 (' + popCount + ')</button>';
      html += '</div>';

      // Highlights tab
      html += '<div class="panel-tab-content active" data-tab-content="highlights">';
      if (hlCount > 0) {
        weread.highlights.forEach(function(h) {
          html += '<div class="panel-note-item">';
          html += '<div class="panel-note-text">' + escapeHtml(h.text) + '</div>';
          if (h.chapter) html += '<div class="panel-note-chapter">——' + escapeHtml(h.chapter) + '</div>';
          html += '</div>';
        });
      } else {
        html += '<div class="panel-empty">暂无划线</div>';
      }
      html += '</div>';

      // Thoughts tab
      html += '<div class="panel-tab-content" data-tab-content="thoughts">';
      if (thCount > 0) {
        weread.thoughts.forEach(function(t) {
          html += '<div class="panel-note-item">';
          if (t.quote) {
            html += '<div class="panel-quote">' + escapeHtml(t.quote) + '</div>';
          }
          html += '<div class="panel-thought-content">' + escapeHtml(t.text) + '</div>';
          if (t.chapter) html += '<div class="panel-note-chapter">——' + escapeHtml(t.chapter) + '</div>';
          html += '</div>';
        });
      } else {
        html += '<div class="panel-empty">暂无想法</div>';
      }
      html += '</div>';

      // Popular highlights tab
      html += '<div class="panel-tab-content" data-tab-content="popular">';
      if (popCount > 0) {
        weread.popularHighlights.forEach(function(p) {
          html += '<div class="panel-note-item">';
          html += '<div class="panel-note-text">' + escapeHtml(p.text) + '</div>';
          html += '<div class="panel-note-count">' + p.count + '人划线</div>';
          if (p.chapter) html += '<div class="panel-note-chapter">——' + escapeHtml(p.chapter) + '</div>';
          html += '</div>';
        });
      } else {
        html += '<div class="panel-empty">暂无热门划线</div>';
      }
      html += '</div>';

      panelBody.innerHTML = html;

      // Tab click handlers
      panelBody.querySelectorAll('.panel-tab').forEach(function(tab) {
        tab.addEventListener('click', function() {
          panelBody.querySelectorAll('.panel-tab').forEach(function(t) { t.classList.remove('active'); });
          panelBody.querySelectorAll('.panel-tab-content').forEach(function(c) { c.classList.remove('active'); });
          tab.classList.add('active');
          panelBody.querySelector('[data-tab-content="' + tab.dataset.tab + '"]').classList.add('active');
          // 切换 tab 后重置滚动位置，防止抖动
          panelBody.scrollTop = 0;
        });
      });
    }

    function togglePanelReview(btn) {
      var textEl = document.getElementById('panelReviewText');
      if (textEl.classList.contains('collapsed')) {
        textEl.classList.remove('collapsed');
        btn.textContent = '收起';
      } else {
        textEl.classList.add('collapsed');
        btn.textContent = '展开全文';
      }
    }

    function togglePanelSummary(toggleEl) {
      var textEl = document.getElementById('panelSummaryText');
      var arrow = toggleEl.querySelector('.panel-summary-arrow');
      if (textEl.classList.contains('collapsed')) {
        textEl.classList.remove('collapsed');
        arrow.textContent = '▲';
      } else {
        textEl.classList.add('collapsed');
        arrow.textContent = '▼';
      }
    }

    function formatRatingCount(count) {
      if (count >= 10000) return (count / 10000).toFixed(1) + '万';
      if (count >= 1000) return (count / 1000).toFixed(1) + 'k';
      return String(count);
    }

    function escapeHtml(str) {
      var div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }

    // 属性值转义：在 escapeHtml 基础上再转义双引号，可安全放进 title="..." / href="..." 等属性
    function escapeAttr(str) {
      return escapeHtml(str).replace(/"/g, '&quot;');
    }

    // 正文转义（简介/短评）：全部转义，但保留豆瓣简介里既有的 <br/> 换行与 &nbsp; 空格
    function escapeText(str) {
      return escapeHtml(str)
        .replace(/&lt;br\s*\/?&gt;/gi, '<br>')
        .replace(/&amp;nbsp;/gi, '&nbsp;');
    }

    // 封面加载失败时的占位图：书名先 XML 转义再整体编码，避免书名里的引号/尖括号破坏 onerror
    function coverFallback(img, idx) {
      img.onerror = null;
      var title = (allBooks[idx] && allBooks[idx].title) || '';
      img.src = 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 150">' +
        '<rect fill="#f6f5f4" width="100" height="150"/>' +
        '<text x="50" y="80" text-anchor="middle" fill="#a39e98" font-size="10">' +
        escapeHtml(title) + '</text></svg>');
    }

    // 彩色光斑：空闲时自动巡游，手指或鼠标放上去时跟随
    function initCoverBar() {
      const bar = document.getElementById('globalSummary');
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let held = false, visible = true, idleAt = 0, timer, startX = 0, startY = 0, moved = false;
      const place = (x, y) => {
        wallCycle.lightX = x;
        wallCycle.lightY = y;
        bar.style.setProperty('--x', x + 'px');
        bar.style.setProperty('--y', y + 'px');
      };
      const follow = e => {
        clearTimeout(timer);
        held = true;
        const rect = bar.getBoundingClientRect();
        place(e.clientX - rect.left, e.clientY - rect.top);
        bar.classList.add('lit');
      };
      const release = delay => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          held = false;
          idleAt = performance.now();
          if (still) bar.classList.remove('lit');
        }, delay);
      };
      bar.addEventListener('pointerdown', e => { startX = e.clientX; startY = e.clientY; moved = false; follow(e); });
      bar.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse' && Math.hypot(e.clientX - startX, e.clientY - startY) > 10) moved = true;
        follow(e);
      });
      bar.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') release(1400); });
      bar.addEventListener('pointercancel', () => release(300));
      bar.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') release(300); });
      // 划动看封面后抬手，不跳转
      bar.addEventListener('click', e => { if (moved && e.detail) e.preventDefault(); moved = false; });

      if (still) return;
      bar.classList.add('lit');
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        wallCycle.visible = entry.isIntersecting;
      }).observe(bar);
      const cruise = t => {
        if (!held && visible && t - idleAt > 600) {
          place(bar.clientWidth * (0.5 - 0.45 * Math.cos(t / 1600)),
                bar.clientHeight * (0.5 + 0.25 * Math.sin(t / 1050)));
        }
        requestAnimationFrame(cruise);
      };
      requestAnimationFrame(cruise);
    }

    // ===== 封面墙横条：每次打开从本年的书里随机抽 32 本，按读完顺序排列 =====
    // 分档：有封面 1–7 本整张横幅不显示；池子不超过可见格子数时循环重复填满、静态；
    // 超过可见格子数（手机 16 格、桌面 32 格）时，被光斑扫过的封面进入阴影后轮换成没出现过的。
    const WALL_SIZE = 48; // 墨纸版桌面 16×3；窗景版只显示前 32 格、手机墨纸版前 24 格
    // 轮换状态：cells[i] 为第 i 格当前展示的书（点封面开面板也读它，随轮换更新），
    // queue 为还没出现过的书；litOnce[i] 表示当前封面已被光斑扫过一次；busy[i] 表示该格正在换图
    const wallCycle = {
      pool: [], queue: [], cells: [],
      bwImgs: [], colorImgs: [],
      litOnce: new Array(WALL_SIZE).fill(false),
      busy: new Array(WALL_SIZE).fill(false),
      color: new Array(WALL_SIZE).fill(false),
      hold: new Array(WALL_SIZE).fill(0),
      pending: new Set(), incoming: new Array(WALL_SIZE).fill(null),
      search: { mode: 'idle', snapshot: null, placed: new Map(), want: new Array(WALL_SIZE).fill(null), repl: {}, epoch: 0, timer: null, query: '' },
      lightX: -9999, lightY: -9999, visible: true
    };

    // 横条封面用独立 URL，与下方书墙封面区分，避免 iOS Safari 共用图片资源闪动
    function wallCoverUrl(book) {
      if (book.cover.startsWith('data:')) return book.cover;
      return book.cover + (book.cover.includes('?') ? '&wall' : '?wall');
    }

    function shuffleWall(list) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
      return list;
    }

    // 当前可见格子数：手机 8 列 × 2 行 = 16，桌面 16 列 × 2 行 = 32
    function visibleWallCount() {
      const cols = window.matchMedia('(max-width: 520px)').matches ? 8 : 16;
      const ink = document.getElementById('mastheadCard').classList.contains('cover-bg');
      return cols * (ink ? 3 : 2);
    }

    // 队列用完后重新洗牌（只避开当前可见格子上的书，保证不与可见墙面重复；
    // 手机上被隐藏的后 16 格不算上墙，其中的书可以进队列轮换进来）
    function refillWallQueue() {
      const onWall = new Set([...wallCycle.cells.slice(0, visibleWallCount()), ...wallCycle.pending]);
      wallCycle.queue = shuffleWall(wallCycle.pool.filter(b => !onWall.has(b)));
    }

    // 没被扫过的封面保持不变；被扫过一次后进入阴影区域，就换成队列里下一本
    function watchWallSweep() {
      const bar = document.getElementById('globalSummary');
      if (!bar || !wallCycle.visible || document.hidden) return;
      if (wallCycle.search.mode !== 'idle') return; // 搜索期间不轮换
      if (document.getElementById('mastheadCard').classList.contains('cover-bg')) return; // 墨纸版由翻页钟换图
      const narrow = window.matchMedia('(max-width: 520px)').matches;
      const cols = narrow ? 8 : 16;
      if (wallCycle.pool.length <= cols * 2) return; // 池子不超过可见格子数，不轮换
      const spot = narrow ? 150 : 220; // 与 CSS --spot 一致
      const cellW = bar.clientWidth / cols;
      const cellH = bar.clientHeight / 2;
      for (let i = 0; i < cols * 2; i++) {
        const cx = (i % cols + 0.5) * cellW;
        const cy = (Math.floor(i / cols) + 0.5) * cellH;
        const dist = Math.hypot(cx - wallCycle.lightX, cy - wallCycle.lightY);
        if (dist < spot * 0.6) {
          wallCycle.litOnce[i] = true; // 被扫过一次
        } else if (dist > spot && wallCycle.litOnce[i] && !wallCycle.busy[i]) {
          wallCycle.litOnce[i] = false; // 进入阴影，换图；新封面重新等待被扫
          swapWallCell(i);
        }
      }
    }

    async function swapWallCell(pick) {
      if (!wallCycle.queue.length) refillWallQueue();
      const next = wallCycle.queue.shift();
      if (!next) return;
      wallCycle.cells[pick] = next; // 先登记再淡出，避免队列重建时把同一本再分给另一格
      wallCycle.busy[pick] = true;
      try {
        // 先预加载并解码，成功才淡出替换，避免闪白；加载失败则跳过这本
        const pre = new Image();
        pre.src = wallCoverUrl(next);
        await pre.decode();
        const imgs = [wallCycle.bwImgs[pick], wallCycle.colorImgs[pick]].filter(Boolean);
        imgs.forEach(img => { img.classList.add('wall-swapping'); img.style.opacity = '0'; });
        await new Promise(resolve => setTimeout(resolve, 620));
        imgs.forEach(img => { img.src = wallCoverUrl(next); img.style.opacity = ''; });
        setTimeout(() => imgs.forEach(img => img.classList.remove('wall-swapping')), 650);
      } catch (e) { /* 加载失败就跳过这本 */ }
      finally { wallCycle.busy[pick] = false; wallCycle.pending.delete(next); }
    }


    // 铺墙选书：池子≥48 随机抽 48 本按读完顺序；池子<48 贪心重复填满，
    // 避开左邻与上邻同封面，并尽量让每本出现次数均匀
    function fillWallCells(pool) {
      const cols = window.matchMedia('(max-width: 520px)').matches ? 8 : 16;
      if (pool.length >= WALL_SIZE) {
        return shuffleWall([...pool]).slice(0, WALL_SIZE)
          .sort((a, b) => String(a.finish).localeCompare(String(b.finish)));
      }
      const counts = new Map(pool.map(b => [b, 0]));
      const cells = [];
      for (let i = 0; i < WALL_SIZE; i++) {
        const left = i % cols ? cells[i - 1] : null;
        const up = i >= cols ? cells[i - cols] : null;
        let cand = pool.filter(b => b !== left && b !== up);
        if (!cand.length) cand = pool;
        cand.sort((a, b) => counts.get(a) - counts.get(b) || Math.random() - 0.5);
        const pick = cand[0];
        counts.set(pick, counts.get(pick) + 1);
        cells.push(pick);
      }
      return cells;
    }

    // ── 翻页钟（墨纸版）：池子≥48 翻页换书；池子<48 只翻同一本、彩色停留后回黑白 ──
    const WALL_FLIP = { ms: 1000, persp: 4 };
    function scheduleWallFlip() {
      if (wallCycle.flipTimer) return;
      const narrow = window.matchMedia('(max-width: 520px)').matches;
      const gap = (narrow ? 600 : 250) + Math.random() * (narrow ? 900 : 1250);
      wallCycle.flipTimer = setTimeout(() => { wallCycle.flipTimer = null; flipRandomWallCells(); scheduleWallFlip(); }, gap);
    }
    function flipRandomWallCells() {
      if (wallCycle.phase !== 'random') return;
      const card = document.getElementById('mastheadCard');
      const bar = document.getElementById('globalSummary');
      if (!card || !bar || !card.classList.contains('cover-bg')) return;
      if (bar.classList.contains('cover-bar-plain')) return;
      if (!wallCycle.visible || document.hidden || bar.matches(':focus-within')) return;
      const narrow = window.matchMedia('(max-width: 520px)').matches;
      const cols = narrow ? 8 : 16;
      const cellW = bar.clientWidth / cols;
      if (!wallCycle.remaining) wallCycle.remaining = new Set(Array.from({length: cols * 3}, (_, i) => i).filter(i => wallCycle.cells[i]));
      const picks = shuffleWall([...wallCycle.remaining]).slice(0, 3); // 集合制：挑中即移除，绝不重复翻
      picks.forEach(i => wallCycle.remaining.delete(i));
      if (!wallCycle.spare) { const onWall = new Set(wallCycle.cells.slice(0, cols * 3)); wallCycle.spare = shuffleWall(wallCycle.pool.filter(b => !onWall.has(b))); const batches = Math.ceil(cols * 3 / 3); wallCycle.sparePlan = Array(batches).fill(0); const use = Math.min(wallCycle.spare.length, cols * 3); for (let k = 0; k < use; k++) wallCycle.sparePlan[use > 1 ? Math.round(k * (batches - 1) / (use - 1)) : 0]++; wallCycle.batch = 0; }
      let newCount = Math.min(wallCycle.sparePlan[wallCycle.batch++] || 0, picks.length);
      picks.forEach(i => {
        const next = newCount-- > 0 && wallCycle.spare.length ? wallCycle.spare.shift() : wallCycle.cells[i]; // 备用均匀分散到各批
        if (next !== wallCycle.cells[i]) wallCycle.pending.add(next);
        setTimeout(() => flipWallCell(i, cols, cellW, next, true, false), Math.random() * 800); // 每批3张0-0.8秒错落
      });
      if (!wallCycle.remaining.size) { // 攒满全彩：停1秒后全体翻灰，开始下一轮
        wallCycle.phase = 'full';
        clearTimeout(wallCycle.flipTimer); wallCycle.flipTimer = null;
        setTimeout(() => { if (wallCycle.phase === 'full') flipAllWall(false); }, 2000);
      }
    }
    function buildWallFlip(prevUrl, nextUrl, col, row, persp, wasColor, toColor = true, cols = 16) {
      const el = document.createElement('div');
      el.className = 'flip';
      el.style.left = ((col - 1) / cols * 100) + '%'; el.style.top = ((row - 1) / 3 * 100) + '%';
      el.style.width = (100 / cols) + '%'; el.style.height = (100 / 3) + '%';
      el.style.perspective = persp + 'px';
      const half = (cls, url, look) => {
        const h = document.createElement('div');
        h.className = 'flip-half ' + cls;
        const i = document.createElement('img');
        i.className = look;
        i.src = url;
        h.appendChild(i);
        return h;
      };
      el.append(
        half('flip-top flip-static', nextUrl, toColor ? 'look-c-in' : 'look-g'),
        half('flip-bottom flip-static', prevUrl, wasColor ? 'look-c' : 'look-g'),
        half('flip-bottom flip-flap-bottom', nextUrl, toColor ? 'look-c-in' : 'look-g'),
        half('flip-top flip-flap-top', prevUrl, wasColor ? 'look-c' : 'look-g')
      );
      return el;
    }
    async function flipWallCell(pick, cols, cellW, next, toColor = true, holdAfter = true, fromSearch = false) {
      if (wallCycle.search.mode !== 'idle' && !fromSearch) return null; // 搜索模式下只接受调度器的翻页
      if (wallCycle.busy[pick]) return null; // 同一格翻页未结束不叠加第二层浮层
      wallCycle.busy[pick] = true;
      wallCycle.incoming[pick] = next; // 翻页期间点开详情，打开翻入的那本
      let overlays = [];
      try {
        const nextUrl = wallCoverUrl(next);
        const pre = new Image();
        pre.src = nextUrl;
        await pre.decode();
        const prevUrl = wallCoverUrl(wallCycle.cells[pick]);
        const col = pick % cols + 1, row = Math.floor(pick / cols) + 1;
        const wasColor = wallCycle.color[pick];
        clearTimeout(wallCycle.hold[pick]);
        const wall = document.querySelector('.wall-color');
        const el = buildWallFlip(prevUrl, nextUrl, col, row, WALL_FLIP.persp * cellW, wasColor, toColor, cols);
        overlays = [el];
        wall.parentElement.appendChild(el); // 浮层移出带滤镜容器
        const imgs = [wallCycle.bwImgs[pick], wallCycle.colorImgs[pick]].filter(Boolean);
        imgs.forEach(img => { img.src = nextUrl; }); // 浮层盖住期间先换底层图并解码，撤浮层时不闪回旧封面
        await new Promise(resolve => setTimeout(resolve, WALL_FLIP.ms));
        // 终态先在遮罩下切好并等两帧绘制，再撤遮罩，避免灰层闪现
        wallCycle.color[pick] = toColor;
        if (wallCycle.colorImgs[pick]) { const ci = wallCycle.colorImgs[pick]; ci.classList.add('no-trans'); ci.classList.toggle('on', toColor); }
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        if (wallCycle.colorImgs[pick]) requestAnimationFrame(() => wallCycle.colorImgs[pick].classList.remove('no-trans'));
        wallCycle.cells[pick] = next;
        if (toColor && holdAfter) {
          const cid = wallCycle.cycleId;
          wallCycle.hold[pick] = setTimeout(() => {
            if (cid !== wallCycle.cycleId) return; // 已进入下一轮，不误关彩色
            if (wallCycle.colorImgs[pick]) wallCycle.colorImgs[pick].classList.remove('on');
            wallCycle.color[pick] = false;
          }, 3000);
        }
        return true;
      } catch (e) { return false; /* 加载失败就跳过这本，调度器据此剔除目标避免重试 */ }
      finally { overlays.forEach(el => el.remove()); wallCycle.busy[pick] = false; wallCycle.incoming[pick] = null; wallCycle.pending.delete(next); }
    }

    // ── 15 秒循环：整面彩色 3 秒 → 全体翻黑白 → 随机翻页 → 第15秒黑白格翻彩色 ──
    function setAllWallColor(on) {
      const cols = window.matchMedia('(max-width: 520px)').matches ? 8 : 16;
      for (let i = 0; i < cols * 3; i++) {
        if (!wallCycle.cells[i]) continue;
        wallCycle.color[i] = on;
        if (wallCycle.colorImgs[i]) wallCycle.colorImgs[i].classList.toggle('on', on);
      }
    }
    async function flipAllWall(toColor) {
      const card = document.getElementById('mastheadCard');
      const bar = document.getElementById('globalSummary');
      if (!card || !bar || !card.classList.contains('cover-bg')) return;
      wallCycle.phase = toColor ? 'toColor' : 'toGray';
      clearTimeout(wallCycle.flipTimer); wallCycle.flipTimer = null;
      const cols = window.matchMedia('(max-width: 520px)').matches ? 8 : 16;
      const cellW = bar.clientWidth / cols;
      const jobs = [];
      for (let i = 0; i < cols * 3; i++) {
        if (!wallCycle.cells[i] || wallCycle.busy[i]) continue;
        if (wallCycle.color[i] === toColor) continue; // 已是目标色不动
        jobs.push(new Promise(r => setTimeout(r, Math.random() * 800)).then(() => flipWallCell(i, cols, cellW, wallCycle.cells[i], toColor, false))); // 0.8秒内随机错落翻
      }
      await Promise.all(jobs);
      if (!toColor) { wallCycle.remaining = new Set(Array.from({length: cols * 3}, (_, i) => i).filter(i => wallCycle.cells[i])); wallCycle.spare = null; }
      if (!toColor && wallCycle.phase === 'toGray') {
        wallCycle.phase = 'random';
        scheduleWallFlip();
      }
    }
    function wallCycleRound(instantColor) {
      (wallCycle.cycleTimers || []).forEach(t => clearTimeout(t));
      wallCycle.cycleTimers = [];
      wallCycle.cycleId = (wallCycle.cycleId || 0) + 1; // 轮次隔离 hold 计时
      wallCycle.phase = 'color';
      if (instantColor) setAllWallColor(true);
      const later = (ms, fn) => {
        const tick = () => {
          const card = document.getElementById('mastheadCard');
          if (!card || !card.classList.contains('cover-bg')) return;
          if (document.hidden || !wallCycle.visible) { // 不可见时顺延，不堆积
            wallCycle.cycleTimers.push(setTimeout(tick, 1000));
            return;
          }
          fn();
        };
        wallCycle.cycleTimers.push(setTimeout(tick, ms));
      };
      later(1000, () => flipAllWall(false));
    }
    function startWallCycle() {
      if (wallCycle.search.mode !== 'idle') return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const card = document.getElementById('mastheadCard');
      if (!card || !card.classList.contains('cover-bg')) return;
      wallCycleRound(true);
    }
    function stopWallCycle() {
      (wallCycle.cycleTimers || []).forEach(t => clearTimeout(t));
      wallCycle.cycleTimers = [];
      clearTimeout(wallCycle.flipTimer); wallCycle.flipTimer = null;
      wallCycle.cycleId = (wallCycle.cycleId || 0) + 1;
      wallCycle.phase = null;
    }
    window.addEventListener('masthead-toggle', e => {
      if (e.detail) startWallCycle(); else stopWallCycle();
    });
    // ── 搜索 × 封面墙：focus 全墙翻灰，命中书从中心向外翻出彩色 ──
    function wallDims() {
      const cols = window.matchMedia('(max-width: 520px)').matches ? 8 : 16;
      const bar = document.getElementById('globalSummary');
      const rows = document.getElementById('mastheadCard').classList.contains('cover-bg') ? 3 : 2;
      return { cols, rows, cap: cols * rows, cellW: bar.clientWidth / cols, cellH: bar.clientHeight / rows };
    }
    function wallCenterOrder(cols, rows, cellW, cellH) {
      const cx = (cols - 1) / 2, cy = (rows - 1) / 2;
      const key = i => {
        const dx = i % cols - cx, dy = Math.floor(i / cols) - cy;
        let ang = Math.atan2(dx, -dy); if (ang < 0) ang += 2 * Math.PI;
        return [Math.round(Math.hypot(dx * cellW, dy * cellH) * 2) / 2, ang];
      };
      return Array.from({ length: cols * rows }, (_, i) => i)
        .sort((a, b) => { const A = key(a), B = key(b); return A[0] - B[0] || A[1] - B[1]; });
    }
    function matchBooks(q) {
      // 与下方书单同一套筛选（搜索词+国家/月份/年份/评分），保证墙与列表同步
      return getFilteredBooks()
        .filter(b => b.cover)
        .sort((a, b) => String(b.finish || '').localeCompare(String(a.finish || '')));
    }
    function planSearchCells(matches, placed, order, cap) {
      const next = new Map(), used = new Set();
      for (const b of matches) {
        const c = placed.get(b.id);
        if (c !== undefined && c < cap && !used.has(c)) { next.set(b.id, c); used.add(c); }
      }
      const free = order.filter(c => !used.has(c));
      for (const b of matches) if (!next.has(b.id) && free.length && next.size < cap) next.set(b.id, free.shift());
      return next;
    }
    function searchInstant() {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches || !wallCycle.visible || document.hidden;
    }
    function applyCellInstant(i, book, color) {
      wallCycle.cells[i] = book;
      wallCycle.color[i] = color;
      wallCycle.incoming[i] = null;
      const imgs = [wallCycle.bwImgs[i], wallCycle.colorImgs[i]].filter(Boolean);
      imgs.forEach(img => { img.src = wallCoverUrl(book); });
      if (wallCycle.colorImgs[i]) wallCycle.colorImgs[i].classList.toggle('on', color);
    }
    async function applyFadeCell(i, w) {
      if (wallCycle.busy[i]) return null;
      wallCycle.busy[i] = true;
      wallCycle.incoming[i] = w.book;
      try {
        if (wallCycle.cells[i] !== w.book) {
          const pre = new Image();
          pre.src = wallCoverUrl(w.book);
          await pre.decode();
          const imgs = [wallCycle.bwImgs[i], wallCycle.colorImgs[i]].filter(Boolean);
          imgs.forEach(img => { img.src = wallCoverUrl(w.book); });
          wallCycle.cells[i] = w.book;
        }
        wallCycle.color[i] = w.color;
        if (wallCycle.colorImgs[i]) wallCycle.colorImgs[i].classList.toggle('on', w.color);
        return true;
      } catch (e) { return false; }
      finally { wallCycle.busy[i] = false; wallCycle.incoming[i] = null; wallCycle.pending.delete(w.book); }
    }
    function reconcileSearchWall() {
      const s = wallCycle.search;
      if (s.mode === 'idle') return;
      const { cols, cap, cellW } = wallDims();
      const now = performance.now();
      let wake = Infinity, allDone = true;
      for (let i = 0; i < cap; i++) {
        const w = s.want[i];
        if (!w) continue;
        if (wallCycle.cells[i] === w.book && wallCycle.color[i] === w.color && !wallCycle.busy[i]) continue;
        allDone = false;
        if (wallCycle.busy[i]) { wake = Math.min(wake, 200); continue; } // 等正在翻的格子落地后重试
        if (now < w.notBefore) { wake = Math.min(wake, w.notBefore - now); continue; }
        if (searchInstant()) { applyCellInstant(i, w.book, w.color); continue; }
        const apply = s.render === 'fade' ? applyFadeCell(i, w) : flipWallCell(i, cols, cellW, w.book, w.color, false, true);
        apply.then(ok => {
          if (ok === false && s.want[i] === w) s.want[i] = null; // 解码失败剔除目标，避免无限重试
          reconcileSearchWall();
        });
      }
      clearTimeout(s.timer);
      if (wake !== Infinity) s.timer = setTimeout(reconcileSearchWall, Math.max(0, wake));
      if (s.mode === 'exiting' && allDone) finishSearchExit();
    }
    function grayTargetFor(i, placedBooks) {
      const s = wallCycle.search;
      const snap = s.snapshot ? s.snapshot.cells[i] : wallCycle.cells[i];
      if (snap && !placedBooks.has(snap)) return snap;
      if (s.repl[i] && !placedBooks.has(s.repl[i])) return s.repl[i];
      if (!wallCycle.queue.length) refillWallQueue();
      const next = wallCycle.queue.shift();
      if (next) { s.repl[i] = next; wallCycle.pending.add(next); return next; }
      return snap || wallCycle.cells[i];
    }
    function wallSearchEnter() {
      const card = document.getElementById('mastheadCard');
      const s = wallCycle.search;
      s.render = card.classList.contains('cover-bg') ? 'flip' : 'fade'; // 墨纸版翻页，窗景版渐变
      if (s.mode === 'search') return;
      const reenter = s.mode === 'exiting';
      s.mode = 'search';
      s.epoch++;
      stopWallCycle();
      if (!reenter) {
        s.snapshot = wallCycle.cells.length
          ? { cells: wallCycle.cells.slice(), color: wallCycle.color.slice() }
          : null;
        s.placed = new Map();
        s.repl = {};
      }
      if (!s.snapshot) return; // 墙还没铺好，数据到达时接上
      if (s.render === 'fade') {
        document.getElementById('globalSummary').classList.add('searching');
        wallCycle.color.fill(false);
        wallCycle.colorImgs.forEach(img => img && img.classList.remove('on'));
      }
      const { cap } = wallDims();
      const now = performance.now();
      for (let i = 0; i < WALL_SIZE; i++) {
        s.want[i] = i < cap && s.snapshot.cells[i]
          ? { book: s.snapshot.cells[i], color: false, notBefore: now + Math.random() * 800 }
          : null;
      }
      reconcileSearchWall();
      if (s.query) wallSearchUpdate(s.query);
    }
    function filterActive() { return selCountries.size > 0 || selMonths.size > 0 || selFilters.size || ratingRange; }
    function wallSearchUpdate(query) {
      const s = wallCycle.search;
      s.query = (query || '').toLowerCase().trim();
      const active = !!s.query || filterActive();
      if (s.mode === 'idle' && active) wallSearchEnter();
      if (!active && s.mode === 'search' && document.activeElement !== document.getElementById('searchInput')) { wallSearchExit(); return; }
      if (s.mode !== 'search' || !s.snapshot) return;
      const { cols, rows, cap, cellW, cellH } = wallDims();
      const matches = active ? matchBooks(s.query) : [];
      const order = wallCenterOrder(cols, rows, cellW, cellH);
      const prevPlaced = s.placed;
      s.placed = planSearchCells(matches, prevPlaced, order, cap);
      const byId = new Map(matches.map(b => [b.id, b]));
      const placedBooks = new Set([...s.placed.keys()].map(id => byId.get(id)));
      const now = performance.now();
      let seq = 0;
      const seqOf = new Map();
      for (const b of matches) if (s.placed.has(b.id) && prevPlaced.get(b.id) !== s.placed.get(b.id)) seqOf.set(b.id, seq++);
      for (let i = 0; i < WALL_SIZE; i++) {
        if (i >= cap) { s.want[i] = null; continue; }
        let placedBook = null;
        for (const [id, c] of s.placed) if (c === i) { placedBook = byId.get(id); break; }
        const prevWant = s.want[i];
        if (placedBook) {
          const isNew = seqOf.has(placedBook.id);
          s.want[i] = { book: placedBook, color: true, notBefore: isNew ? now + seqOf.get(placedBook.id) * 160 : 0 };
        } else {
          const target = (!wallCycle.color[i] && wallCycle.cells[i] && !placedBooks.has(wallCycle.cells[i])) ? wallCycle.cells[i] : grayTargetFor(i, placedBooks);
          const needsFlip = wallCycle.cells[i] !== target || wallCycle.color[i];
          // 翻回灰色也走 0~0.8 秒随机错落；同一目标已在等错落时不重置时间
          const notBefore = !needsFlip ? 0
            : (prevWant && prevWant.book === target && !prevWant.color && prevWant.notBefore > now)
              ? prevWant.notBefore
              : now + Math.random() * 800;
          s.want[i] = { book: target, color: false, notBefore };
        }
      }
      reconcileSearchWall();
    }
    function wallSearchExit(opts) {
      const s = wallCycle.search;
      if (s.mode === 'idle') return;
      const instant = opts && opts.instant;
      s.epoch++;
      s.query = '';
      s.placed = new Map();
      if (!s.snapshot) { s.mode = 'idle'; return; }
      const { cap } = wallDims();
      if (instant) {
        for (let i = 0; i < cap; i++) {
          if (s.snapshot.cells[i] && !wallCycle.busy[i]) applyCellInstant(i, s.snapshot.cells[i], false);
        }
        s.mode = 'exiting';
        s.want = s.want.map((w, i) => i < cap && s.snapshot.cells[i] ? { book: s.snapshot.cells[i], color: false, notBefore: 0 } : null);
        reconcileSearchWall();
        return;
      }
      s.mode = 'exiting';
      const now = performance.now();
      for (let i = 0; i < WALL_SIZE; i++) {
        s.want[i] = i < cap && s.snapshot.cells[i]
          ? { book: s.snapshot.cells[i], color: false, notBefore: now + Math.random() * 400 }
          : null;
      }
      reconcileSearchWall();
      const exitWatchdog = setTimeout(() => {
        if (s.mode === 'exiting') { wallCycle.busy.fill(false); finishSearchExit(); }
      }, 3000);
    }
    function wallSearchResetInstant() {
      const s = wallCycle.search;
      if (s.mode === 'idle') return;
      s.epoch++;
      clearTimeout(s.timer);
      if (s.snapshot) {
        for (let i = 0; i < WALL_SIZE; i++) {
          if (s.snapshot.cells[i] && !wallCycle.busy[i]) applyCellInstant(i, s.snapshot.cells[i], false);
        }
      }
      document.getElementById('globalSummary').classList.remove('searching');
      s.mode = 'idle';
      s.snapshot = null;
      s.placed = new Map();
      s.repl = {};
      s.want = new Array(WALL_SIZE).fill(null);
      const onWall = new Set(wallCycle.cells);
      wallCycle.pending.clear();
      wallCycle.queue = shuffleWall(wallCycle.pool.filter(b => !onWall.has(b)));
    }
    function finishSearchExit() {
      const s = wallCycle.search;
      document.getElementById('globalSummary').classList.remove('searching');
      s.mode = 'idle';
      s.snapshot = null;
      s.repl = {};
      s.want = new Array(WALL_SIZE).fill(null);
      clearTimeout(s.timer);
      // 重建 queue/remaining，避免同一本书既在墙上又在队列里
      const onWall = new Set(wallCycle.cells);
      wallCycle.pending.clear();
      wallCycle.queue = shuffleWall(wallCycle.pool.filter(b => !onWall.has(b)));
      const { cap } = wallDims();
      wallCycle.remaining = new Set(Array.from({ length: cap }, (_, i) => i).filter(i => wallCycle.cells[i]));
      const card = document.getElementById('mastheadCard');
      if (card.classList.contains('cover-bg') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        wallCycle.phase = 'random';
        scheduleWallFlip();
      }
    }
    window.matchMedia('(max-width: 520px)').addEventListener('change', () => {
      const s = wallCycle.search;
      if (s.mode === 'search') wallSearchUpdate(s.query);
      else if (s.mode === 'exiting') wallSearchExit();
    });


    window.addEventListener('pageshow', (e) => {
      if (e.persisted && !document.getElementById('searchInput').value.trim()) wallSearchExit({ instant: true });
    });
    window.addEventListener('masthead-toggle', (e) => {
      const input = document.getElementById('searchInput');
      const active = document.activeElement === input || input.value.trim() || filterActive();
      wallSearchResetInstant();
      if (active) { wallSearchEnter(); wallSearchUpdate(input.value); }
      else if (e.detail) startWallCycle();
    });


    (function () {
      const bar = document.getElementById('globalSummary');
      const pool = shuffleWall(allBooks.filter(b => b.cover));
      wallCycle.pool = pool;
      if (pool.length < 8) {
        // 年初书少：整张横幅卡片不显示
        bar.classList.add('cover-bar-plain');
        return;
      }
      // 铺墙：随机抽 32 本按读完顺序排；队列为不在可见格子上的书（洗牌）
      const buildWall = () => {
        wallCycle.cells = fillWallCells(pool);
        const onWall = new Set(wallCycle.cells);
        wallCycle.queue = shuffleWall(pool.filter(b => !onWall.has(b)));
        wallCycle.litOnce.fill(false);
        wallCycle.color.fill(false);
        wallCycle.hold.forEach(t => clearTimeout(t));
        const layers = [
          [document.querySelector('.wall-bw'), 'bwImgs'],
          [document.querySelector('.wall-color'), 'colorImgs']
        ];
        for (const [wall, key] of layers) {
          if (!wall) continue;
          wallCycle[key] = wallCycle.cells.map(book => {
            const img = new Image();
            img.alt = '';
            img.draggable = false;
            img.src = wallCoverUrl(book);
            return img;
          });
          wall.replaceChildren(...wallCycle[key]);
        }
      };
      buildWall();
      // 横竖屏跨过手机/桌面断点时重铺，避免隐藏格与可见格出现重复封面
      window.matchMedia('(max-width: 520px)').addEventListener('change', () => { if (wallCycle.search.mode === 'idle') buildWall(); });
      initCoverBar();
      // 池子比手机可见格子（16）多、且用户没开「减少动态效果」时，启动扫过轮换；
      // 是否真换由 watchWallSweep 按当前可见格子数判断
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!still && pool.length > 16) {
        setInterval(watchWallSweep, 100);
      }
      if (searchQuery) { wallSearchEnter(); wallSearchUpdate(searchQuery); }
      else if (!still) startWallCycle();
      /* iOS 触摸涂色：手指在封面墙上滑动时翻彩色，轻点仍开抽屉 */
      let touchPaint = false, touchStart = null;
      bar.addEventListener('touchstart', e => {
        if (wallCycle.search.mode !== 'idle') return;
        touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        touchPaint = false;
      }, { passive: true });
      bar.addEventListener('touchmove', e => {
        if (wallCycle.search.mode !== 'idle' || !touchStart) return;
        const t = e.touches[0];
        if (!touchPaint && Math.hypot(t.clientX - touchStart.x, t.clientY - touchStart.y) < 12) return;
        touchPaint = true;
        e.preventDefault();
        clearTimeout(wallCycle.flipTimer); wallCycle.flipTimer = null;
        const rect = bar.getBoundingClientRect();
        const cols = window.innerWidth <= 520 ? 8 : 16;
        const rows = document.getElementById('mastheadCard').classList.contains('cover-bg') ? 3 : 2;
        const col = Math.floor((t.clientX - rect.left) / rect.width * cols);
        const row = Math.floor((t.clientY - rect.top) / rect.height * rows);
        if (col < 0 || col >= cols || row < 0 || row >= rows) return;
        const i = row * cols + col;
        if (!wallCycle.cells[i] || wallCycle.color[i] || wallCycle.busy[i]) return;
        if (wallCycle.remaining) wallCycle.remaining.delete(i);
        if (rows === 3) flipWallCell(i, cols, rect.width / cols, wallCycle.cells[i], true, false);
        else { wallCycle.color[i] = true; if (wallCycle.colorImgs[i]) wallCycle.colorImgs[i].classList.add('on'); }
      }, { passive: false });
      bar.addEventListener('touchend', () => {
        if (touchPaint && wallCycle.search.mode === 'idle' && wallCycle.phase === 'random') scheduleWallFlip();
        touchPaint = false; touchStart = null;
      }, { passive: true });
      /* 桌面悬停涂色：无筛选/搜索时鼠标划过暂停翻页，划过的灰封面翻彩色，离开恢复 */
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        let hoverPaint = false;
        bar.addEventListener('mousemove', e => {
          if (wallCycle.search.mode !== 'idle') return;
          const rect = bar.getBoundingClientRect();
          const cols = window.innerWidth <= 520 ? 8 : 16;
          const rows = document.getElementById('mastheadCard').classList.contains('cover-bg') ? 3 : 2;
          const col = Math.floor((e.clientX - rect.left) / rect.width * cols);
          const row = Math.floor((e.clientY - rect.top) / rect.height * rows);
          if (col < 0 || col >= cols || row < 0 || row >= rows) return;
          const i = row * cols + col;
          if (!wallCycle.cells[i] || wallCycle.color[i] || wallCycle.busy[i]) return;
          if (!hoverPaint) { hoverPaint = true; clearTimeout(wallCycle.flipTimer); wallCycle.flipTimer = null; }
          if (wallCycle.remaining) wallCycle.remaining.delete(i);
          if (rows === 3) flipWallCell(i, cols, rect.width / cols, wallCycle.cells[i], true, false);
          else { wallCycle.color[i] = true; if (wallCycle.colorImgs[i]) wallCycle.colorImgs[i].classList.add('on'); }
        });
        bar.addEventListener('mouseleave', () => {
          if (!hoverPaint) return;
          hoverPaint = false;
          if (wallCycle.search.mode === 'idle' && wallCycle.phase === 'random') scheduleWallFlip();
        });
      }
      bar.addEventListener('click', e => {
        if (e.defaultPrevented) return; // 划动看封面后抬手
        const n = [...document.querySelectorAll('.wall-color img')].findIndex(img => {
          const r = img.getBoundingClientRect();
          return e.clientX >= r.left && e.clientX < r.right && e.clientY >= r.top && e.clientY < r.bottom;
        });
        if (n >= 0) openBookPanel(allBooks.indexOf(wallCycle.incoming[n] || wallCycle.cells[n]));
      });
    })();

    // ===== 国家 / 月份点选 =====
    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.id = 'clearPicked';
    clearBtn.className = 'filter-btn';
    clearBtn.hidden = true;
    clearBtn.onclick = () => { selCountries.clear(); selMonths.clear(); applySearchAndFilter(); };
    document.getElementById('filters').appendChild(clearBtn);



    // ===== 书影留存排序 =====
    (function initWallSort(){
      var box=document.getElementById('wallSort'); if(!box)return;
      var cur='finish', dir='desc';
      var labels={finish:'时间',rating:'评分',pages:'页数'};
      try{var v=localStorage.getItem('reading-tracker-wall-sort'); if(v){var parts=v.split(':'); if(labels[parts[0]])cur=parts[0]; if(parts[1]==='asc'||parts[1]==='desc')dir=parts[1];}}catch(e){}
      window.__wallSort=cur; window.__wallSortDir=dir;
      var paint=function(){box.querySelectorAll('button').forEach(function(b){var on=b.dataset.wsort===cur;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));b.textContent=labels[b.dataset.wsort]+(on?(dir==='desc'?' ↓':' ↑'):'');b.setAttribute('aria-label',labels[b.dataset.wsort]+(on?(dir==='desc'?'降序，再点切换为升序':'升序，再点切换为降序'):''));});};
      paint();
      box.addEventListener('click',function(e){
        var b=e.target.closest('button[data-wsort]'); if(!b)return;
        if(b.dataset.wsort===cur){ dir = dir==='desc' ? 'asc' : 'desc'; }
        else { cur=b.dataset.wsort; dir='desc'; }
        window.__wallSort=cur; window.__wallSortDir=dir; paint();
        try{localStorage.setItem('reading-tracker-wall-sort',cur+':'+dir);}catch(e2){}
        if(window.__wallList) renderWall(window.__wallList);
      });
    })();

    // ===== 书影留存折叠 =====
    (function initWallFold(){
      var sec=document.getElementById('coverWallSection'),btn=document.getElementById('wallFold'),lab=document.getElementById('wallFoldLabel');
      if(!sec||!btn)return;
      btn.addEventListener('click',function(){
        var folded=sec.classList.toggle('folded');
        btn.setAttribute('aria-expanded',String(!folded));
        lab.textContent=folded?'展开':'收起';
        try{localStorage.setItem('reading-tracker-wall-folded',folded?'1':'0');}catch(e){}
      });
    })();

    // ===== 初始渲染 =====
    applySearchAndFilter();

    // ===== 书影墙导出：点击“书影留存”导出当前墙面图片（见 export-wall.js） =====
    if (window.initWallExport) {
      initWallExport({
        getBooks: function () { return getSortedList(getFilteredBooks()); },
        getTitle: function () {
          if (searchQuery && !selFilters.size && !selCountries.size && !selMonths.size) return 'Reading';
          return 'Reading in ' + YEAR;
        },
        getFilename: function () {
          if (searchQuery && !selFilters.size && !selCountries.size && !selMonths.size) return 'my-reading.jpg';
          return 'my-reading-' + YEAR + '.jpg';
        },
        // 选中“全部”时返回 null；其余返回不带 emoji 与数量的干净标签
        getFilterLabel: function () {
          const ratingLabels = { high: '8.5分及以上', normal: '8.0–8.4分', low: '7.9分以下', report: '阅读报告' };
          return [[...selFilters].map(k => ratingLabels[k]).join('+'), ...selCountries, ...[...selMonths].sort((a, b) => a - b).map(m => m + '月')]
            .filter(Boolean).join(' · ') || null;
        },
        getTotal: function () { return allBooks.length; }
      });
    }
  </script>
  <script>
    /* ===== 主题切换 + 下拉露出搜索行 ===== */
    (function () {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      function applyTheme() {
        var pref = document.documentElement.dataset.themePref || 'auto';
        var dark = pref === 'dark' || (pref === 'auto' && mq.matches);
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        document.querySelectorAll('.theme-seg button').forEach(function (b) {
          b.classList.toggle('on', b.dataset.themePref === pref);
        });
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', dark ? '#0f0f11' : '#f3f0ea');
      }
      document.querySelectorAll('.theme-seg button').forEach(function (b) {
        b.addEventListener('click', function () {
          document.documentElement.dataset.themePref = b.dataset.themePref;
          try { localStorage.setItem('reading-tracker-theme', b.dataset.themePref); } catch (e) {}
          applyTheme();
          window.dispatchEvent(new CustomEvent('theme-change'));
        });
      });
      if (mq.addEventListener) mq.addEventListener('change', function () {
        if ((document.documentElement.dataset.themePref || 'auto') === 'auto') { applyTheme(); window.dispatchEvent(new CustomEvent('theme-change')); }
      });
      applyTheme();

      /* iOS 式：顶部下拉露出搜索行，往下滚收起；搜索有内容或聚焦时保持 */
      var input = document.getElementById('searchInput');
      function keepOpen() { return input && (document.activeElement === input || input.value); }
      function openSearch() { document.body.classList.add('search-open'); }
      function closeSearch() { if (!keepOpen()) document.body.classList.remove('search-open'); }
      var touchY = null;
      window.addEventListener('touchstart', function (e) { touchY = e.touches[0].clientY; }, { passive: true });
      window.addEventListener('touchmove', function (e) {
        if (touchY === null) return;
        var dy = e.touches[0].clientY - touchY;
        if (window.scrollY <= 0 && dy > 36) openSearch();
      }, { passive: true });
      window.addEventListener('wheel', function (e) {
        if (window.scrollY <= 0 && e.deltaY < -24) openSearch();
        else if (e.deltaY > 24) closeSearch();
      }, { passive: true });
      var ticking = false;
      window.addEventListener('scroll', function () {
        if (ticking) return; ticking = true;
        requestAnimationFrame(function () { ticking = false; if (window.scrollY > 90) closeSearch(); });
      }, { passive: true });
      if (input) {
        input.addEventListener('focus', openSearch);
        input.addEventListener('blur', function () { setTimeout(closeSearch, 150); });
        if (input.value) openSearch();
      }
      /* 带 ?search= 进来直接露出 */
      if (new URLSearchParams(location.search).get('search')) openSearch();
      /* 首次进页探头提示：露出一下再缩回，告知可搜索 */
      if (!document.body.classList.contains('search-open') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var peekTimers = [setTimeout(openSearch, 650), setTimeout(closeSearch, 2600)];
        var cancelPeek = function () { peekTimers.forEach(clearTimeout); };
        window.addEventListener('touchstart', cancelPeek, { passive: true, once: true });
        window.addEventListener('wheel', cancelPeek, { passive: true, once: true });
        if (input) input.addEventListener('focus', cancelPeek, { once: true });
      }
    })();
  </script>
</body>
</html>
`;

module.exports = template;

<!-- deploy trigger 20261220 -->

<!-- deploy3 -->
