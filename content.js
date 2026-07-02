(function() {
    'use strict';

    // 1. 指定したセレクタに合致する「最初の1件」のcontentを取得するヘルパー関数
    const getMetaSingle = (selector) => {
        const el = document.querySelector(selector);
        return el ? encodeURIComponent(el.getAttribute('content').trim()) : '';
    };

    // 2. 指定したセレクタに合致する「すべての件数」を配列で取得するヘルパー関数（ISSN用）
    const getMetaMultiple = (selector) => {
        const elements = document.querySelectorAll(selector);
        return Array.from(elements)
            .map(el => el.getAttribute('content') ? el.getAttribute('content').trim() : '')
            .filter(content => content !== '')
            .map(content => encodeURIComponent(content));
    };

    // 3. 【二段構え】Google形式（citation_）とDublin Core形式（dc.）のハイブリッド取得
    const doi     = getMetaSingle('meta[name="citation_doi"]') || 
                    getMetaSingle('meta[name="dc.Identifier"][scheme="doi"]');
                    
    const title   = getMetaSingle('meta[name="citation_title"]') || 
                    getMetaSingle('meta[name="dc.Title"]');
                    
    const journal = getMetaSingle('meta[name="citation_journal_title"]');
    
    const author  = getMetaSingle('meta[name="citation_author"]') || 
                    getMetaSingle('meta[name="dc.Creator"]');
                    
    const date    = getMetaSingle('meta[name="citation_date"]') || 
                    getMetaSingle('meta[name="dc.Date"]');

    // J-STAGEなどの複数ISSNに対応するため、配列で根こそぎ取得
    const issns   = getMetaMultiple('meta[name="citation_issn"]');

    // 論文情報（DOIまたはタイトル）がどちらも取得できない場合は即座に終了
    if (!doi && !title) {
        return;
    }

    // 4. ストレージからリゾルバURLを読み込み
    chrome.storage.sync.get({
        resolverUrl: ''
    }, (items) => {
        if (chrome.runtime.lastError) {
            console.error("[GoToResolver] Storage error:", chrome.runtime.lastError);
            return;
        }

        const baseUrl = items.resolverUrl;
        if (!baseUrl) {
            console.warn("[GoToResolver] Link resolver URL is not configured in options.");
            return;
        }

        // OpenURL 1.0 (Z39.88) 規格に準拠したクエリの組み立て
        const params = [
            "url_ver=Z39.88-2004",
            "ctx_ver=Z39.88-2004"
        ];

        // 各データが存在する場合のみ、対応するOpenURLパラメータを追加
        if (doi)     params.push(`rft_id=info:doi/${doi}`);
        if (title)   params.push(`rft.atitle=${title}`);
        if (journal) params.push(`rft.jtitle=${journal}`);
        if (author)  params.push(`rft.au=${author}`);
        if (date)    params.push(`rft.date=${date}`);

        // 🌟複数見つかったISSNをすべてパラメータに突っ込む処理
        if (issns.length > 0) {
            issns.forEach(issn => {
                params.push(`rft.issn=${issn}`);
            });
        }

        const separator = baseUrl.includes('?') ? '&' : '?';
        const targetUrl = `${baseUrl}${separator}${params.join('&')}`;

        // 5. UI（リンクボタン）の動的生成
        const button = document.createElement('a');
        button.innerText = "Go to Resolver";
        button.href = targetUrl;
        button.target = "_blank";
        button.className = "goto-resolver-btn";

        document.body.appendChild(button);
    });
})();