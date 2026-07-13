(function() {
    'use strict';

    const getMetaSingle = (selector) => {
        const el = document.querySelector(selector);
        return el ? encodeURIComponent(el.getAttribute('content').trim()) : '';
    };

    const getMetaMultiple = (selector) => {
        const elements = document.querySelectorAll(selector);
        return Array.from(elements)
            .map(el => el.getAttribute('content') ? el.getAttribute('content').trim() : '')
            .filter(content => content !== '')
            .map(content => encodeURIComponent(content));
    };

    const doi     = getMetaSingle('meta[name="citation_doi"]') || 
                    getMetaSingle('meta[name="dc.Identifier"][scheme="doi"]');
                    
    const title   = getMetaSingle('meta[name="citation_title"]') || 
                    getMetaSingle('meta[name="dc.Title"]');
                    
    const journal = getMetaSingle('meta[name="citation_journal_title"]');
    
    const author  = getMetaSingle('meta[name="citation_author"]') || 
                    getMetaSingle('meta[name="dc.Creator"]');
                    
    const date    = getMetaSingle('meta[name="citation_date"]') || 
                    getMetaSingle('meta[name="dc.Date"]');

    const issns   = getMetaMultiple('meta[name="citation_issn"]');

    if (!doi && !title) {
        return;
    }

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

        // Build OpenURL 1.0 (Z39.88) query parameters
        const params = [
            "url_ver=Z39.88-2004",
            "ctx_ver=Z39.88-2004"
        ];

        if (doi)     params.push(`rft_id=info:doi/${doi}`);
        if (title)   params.push(`rft.atitle=${title}`);
        if (journal) params.push(`rft.jtitle=${journal}`);
        if (author)  params.push(`rft.au=${author}`);
        if (date)    params.push(`rft.date=${date}`);

        if (issns.length > 0) {
            issns.forEach(issn => {
                params.push(`rft.issn=${issn}`);
            });
        }

        const separator = baseUrl.includes('?') ? '&' : '?';
        const targetUrl = `${baseUrl}${separator}${params.join('&')}`;

        const button = document.createElement('a');
        button.innerText = "Go to Resolver";
        button.href = targetUrl;
        button.target = "_blank";
        button.rel= "noopener noreferrer";
        button.className = "goto-resolver-btn";

        document.body.appendChild(button);
    });
})();