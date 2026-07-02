# GoToResolver

# GoToResolver

A lightweight, privacy-focused Chrome Extension that automatically detects journal metadata (DOI, Title, ISSN, etc.) and injects a button linking directly to your institution's OpenURL link resolver.

論文サイトから大学図書館のリンクリゾルバ（OpenURL）へ直接ジャンプするための、軽量でプライバシーに配慮したChrome拡張機能です。

---

## Features / 特徴

- **Zero-Configuration Server:** No external database or server communication. Your privacy is fully protected. (外部サーバーとの通信は一切行いません)
- **Hybrid Metadata Extraction:** Supports both Google Scholar format (`citation_*`) and Dublin Core format (`dc.*`). (SAGEやTaylor & Francisなど、人文社会科学系の主要プラットフォームにも幅広く対応)
- **Multi-ISSN Support:** Correctly handles multiple ISSNs (Print/Online) for accurate journal identification. (J-STAGEなどの複数ISSNも漏らさず抽出)
- **Unpaywall Friendly:** Placed unobtrusively in the bottom-right corner, making it perfect to use alongside Unpaywall. (Unpaywallの表示を邪魔しない右下フローティング配置)

---

## How to Install / インストール方法

1. Download this repository as a ZIP file and unzip it.
   (このリポジトリをZIPでダウンロードして解凍します)
2. Open Chrome and navigate to `chrome://extensions/`.
   (Chromeで `chrome://extensions/` を開きます)
3. Enable **"Developer mode"** in the top right.
   (右上の「デベロッパーモード」をONにします)
4. Click **"Load unpacked"** and select the unzipped folder.
   (「パッケージ化されていない拡張機能を読み込む」から解凍したフォルダを選択します)

---

## Configuration / 設定方法

After installation, go to the extension options and enter the Base URL of your institution's link resolver (e.g., SFX, EBSCO FTF).

インストール後、拡張機能の「オプション」を開き、ご所属の大学図書館などのリンクリゾルバのベースURL（OpenURL受付窓口）を入力して保存してください。

**Examples / 入力例:**
- `https://example.ac.jp/openurl`
- `https://sfx.usaco.co.jp/example/cgi/core/openurl.cgi`

---

## Supported Platforms (Tested) / 動作確認済みサイト

- PubMed
- ScienceDirect (Elsevier)
- SpringerLink
- Wiley Online Library
- SAGE Journals
- Taylor & Francis Online
- Project MUSE
- Oxford Academic (OUP)
- J-STAGE
- CiNii Research

---

## License / ライセンス

MIT License
