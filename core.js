(() => {
  const DB_B64 = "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";
  if (window.__qaRun) { window.__qaRun(); return; }
  const ALIASES_B64 = "H4sIAAAAAAAC/91cS3PjxhH+KyiepDJZJkCKonKzN6nYlU0OLt8sn3JI7vkZuUCQsAIpEuJD1GZDrVg5721/AfKPMv11z2AwGPAleeOkXLtrUsA8evrx9dc9+umnVjEv7ou0eCyy4kH9ea/+f16Mi7xIg+JGfRipj4siKZbFc/FBfVZfT4tYPRcXd0UeqJ/E6nF6far+WxerQI03Uw/eqx/M1J+FGitptbs/t9Vk9KOsuMUQ4yJr08NqEJqPnpupASYBXn/EEPJlUCw6arqsmKhF5pgNwwYnP7754TTA23dYfayWuVBL3uDL+lD0UpE0DPatGqzVjrDSsXokVT/Qq5xhh/RSDElkJIklZiQB4WPC82mBbEgYsXprgSlSEpjae6xklqmXaKy8GAVmqlyNNuWv9KLGeI6/xjStdh/L08NeqzenzqAx7Z4WQQ/Q+WAxwWULYqevcFCXrUZJyBHe0OmoB2I1TUxLbLXP5Bhp13MzlloxDTJRApnKXhcBFp2I1N9Bmab47pqOPDdzkFw2dGyusGIWDU8Vt9oDzG1LOIPM59g5vTOhU6iKZob37yH5qZxdyktwdcOsjdRxor6mY6ETiL2y0+Kyz4mNJ6ODXxwg2mcSbdjD/kpB0mpIZa7Upzuo37pNu6VFzaAxmfp3iX2vaedzPHYr4lCmRAKi93OM8169F9OXSscjFib9UHT5HkeyxGHQcnMxaPWjCUx5rCbaYotsy2r2BNNtSiu5gW95wOt0JI9Ydw7VXBRPAcsL5urXRyWbvsjmFgLP1FTr4MRSj/VpsFVyvMDSKFhyZon2iU+wyIUaHrrFhkf2ldpTiK9zVUXNo1xIeIHlTjDaFXTQEmYuT9PaaBc1d3dq+4RxmyyJvEuxUh9vlGQ/GHdjq/4yePPbjqP9EF7EvneuJrzC0+yWSZkysY274kmJ1lKlGzrCQH62hGZP4UVkmH9Ch9klvtfCsGKBmjXErA+QljbX7//yR8fKLa/Jyhtry7ZlbZwGhSKSS0w6LCo8N55mZBZOW7wV52KWvkNBENkCR8mUuBPtoDiusASXUKUl3AZJ7MSRPL5FaJpjHu384MXZVEmCWgdXwRvI1daNjQy+qs2pNn/xf7V50aoDd/8gBg2jkSidYwsJLEUszkYXK9uOFoFj4upDr4Pnp9CzGb6+JUnEsJEFvpzCfjgYiGaS58Te3LibeZ0L6W+PzXLRQcS4w49ncAjbIkvq9b/kMuqRTgWVHlshBy8t4JRFqlQGQ47UlCy6GzzwzkTgp8bofhrIwTJ8fC87RhR3jzetQ8K1Whm79Gu4cAMjSD4raBMd46TdNM0HrBvO9ArSK13HcwBcgM+MsWwci+V8lHg0tlFhExDG+WZwwjuecYVEp9zvCWKiw+XXtYKsA+ybRDUr7ZTNWTQ1w5EkFddKK02U9t5CTGqQubZ4+vsKejNmf+AxNC8471/UfHUOnWEVyDXqvxXsz4tNJXbdwl6fYCsLxOEp5hxbRqIW86BNaU8h+r3+Wddr+gmOd4mNPVcCZGN2s1VD5kEtkk7ERX7ERu/pqaPi1lnoSTASOKGGNKO6kjVjJUDSVAz3ARubO+cmQLX6usafGtWUUG1VgR1qoZGFG7QTyzGrGrAdiKqPrflGDnLIYNDGkT/gvCa7g5HCCW31F8R1/t9exTfWIkiKLOB1287/EtvbJb4w4EshlCdfwdGye4AtnsEW1axWVJV86LSK/sVrVTH/qor4UzrIQVdyxjEmgX5FVla7wZul1Eqf3JgQqe8zCSIAvZAwJ8KTMlcd9AQHVyBvO9iihD519wQ8lceo4fviW3PZBL1+2ao7YpL1PcycHeUSy010UjsYmnFIkDivdiD2COQPycBnW+B4CqexEAPMIPEkECEn2D/7VXl+jCfgQ/x5ztcQMS1wUs0ZV+KuxwaA5K32eUlUSA60U6PVS2dmq3dIyyXu7LFddQof1SO8qHsZ7sJzwBuBSJvAwqdxHaAkEuc3dV+bqFxm+FXgO3ZlSid//vHt6St5YwFIDu6w4CRbcW5yxnk5kCfgI3JUaCFyNBU7/o06/n//vfhXqz1ku3xXitpm0xRGGoYN9rM7FzyeBomRWDsGf+p3VsOtIYJT/4rvrWyFfGu7xAuPlax8JLzAQtLnudG+FGdccfflQ/fYgzLqC5ZdAtPJRBxrLwDalu5WqS45+MNh4MXAGCs7YE2AMJDysx4XQ3EfZSKX7pvIVdyCZYb0rzziQYe+hG1TrIzfSBy96tT4zEmznWdBaUQdLPdBvG0pDEOrGBxSj7LElXV/TZZxFBNImziT5KwpscAGyNnORWvgFcJuJHqBtF8D9Caxpz73ui0cht2hMK2xoYdynRUGBwUc4ffZKDdqwjEdQKaZszuzV/bIU9vEGJXP1MQmTOAs14ZUJvCcVgJuGHY99LjviDMdMaqFhhPKJH441dke4xnekKukJ3VEd7qbUS8Rj4CbqgoLPxuG0Qv38e2bPXfxeV3dxedPv6JdHHAaX2AfNRbjOAb1dUPKwfWQFxU96iBgW0UjPB5t2qAetauyJAY3eNlS40e9VxrfHf3zp3J0TrkSU7oogUf6dSCuLoUbXjO3VGJkctYRkpS3HeaQOiL8bA/XWXWBJE+p2hyjh3PY240NuccuiVnRwc5eShhGQy/N//tXo/lDQ3Vz1WHMFKPfWkbueKMAEkK1WRJejUJysYgMJi5srEjLRvCbwIY9W+q4Phhgsd4W4dOpMZDrwJCvUx1X6eEnWlqJdVyuc8O02nXVuyUBcn/6PiuppdiuBiRYzjOe4qDfi4wt3VRi/Hdvv+l8/z09MXCptwZuW1hbGuLGZmvvIRzXjuSQbG0kiT0Rkctehgkbk8OGvaExg41WcxslVeBTVTM9/tEV4C0SdDUqm9N0v+J02LswJEu17u6XUe0IvLy5zm7JkfS7DmEec60HNh9oR1wmrAywU4vPFVmT8nzQaG43f1TyRDHMI2UoWBMIQf+qSIbnxnIZaFZSniqVVUYiUF9/I/Lv1Ken/R0p55Zh23ZBCzrJRa0HLO/aHE7ua0KBZU1Aa7P1G441cDJTp3LdQFLN2b7d0KNeojhrU/yMhuv6MeFaGicBDKGZH6kPSes4M4WIqTApnJcvydDcut5SuyBopoOKtscuOvn+QA5pgZJEJsKCxvpLbPHOEtsYmjVmp9JYVQv750djAlqZXVjYMotVhih9x7qaizQQ/f5CRSXL6wjDNhdkVULdIyoXohOvwpaFZ1Ejj2Ec98H0Zm4KS2LkQm2yKkxQ9LpsVcgxca5kKlfqDAlfyLGmVCFLSgvKjPU0QoZ7i8LV/ttbQUsZYNh+FQd9ZmMHTwV4Yrh3rTDJqxwIJ0ZkfEx60NMUKs4G3iJZvefKYdx9BIav+ktT6IrIvSGNKpG72mpjNfv4Wm2O7LRxYcb2IM1u8MLvjbcqNDrlqk7vDqeRcYOVo73hIDzaBXlQeSpgpUKS6KDMsTUVWGW1I+xGAltA/WDwxfsrynOqZb9H9FaEA0+HSOD2WqDpk2sJmV/OonnOK3/6w+khPaE76EE7FYiJaw3Pu0frT+Ip0kTntcbCKwy8wPqvaca+YZp3Nfx6+PPG9HN1MA3i10eravXiAh0NV6bRzaXzdP/CeRo4Qb65Llz2Ruzl4KlWRAseevoJc5PZWiUTx0tWk511Yy5iUw2C7Us/tLY7JA3S5k6OWgXhQQqVjzrl0xHfAUfDrt8RbyPDRyAEq+3E62J0GjRVfBuamMPhFy/6mWLfS9o+FmJgY9GSYFf3x/G9H+FQ1xh0AQ9JkU6f0rIf0NYA4PuDkgU2yGHPBlBeIPSyPvoGSqaOnnJaTf/1WEuPunq1tVTKl0/7eb3ntPakM8gmY0VzuzlzXQ/jFrDcSulpwu/eUrPKFfRPAyOHk5tCvtzQtrSoHxwEOqYjX8DOAq+Rzp3Ex/KxzHPOpJ415X7AGCE2s7tQ+z6CkvUg3SMPuoDGvmlKZbegmT3T2IvzF9X4Yh8u7Q59RdNmWNSuYrstmedSOj+hCkc7nah7SMas6b+8tvt6VXqPpLmcFAlzB3nnP7CDzStm0JEp3u6EWpctbGcihdKFa1VuKTS7bDUgMTyesO5Z9dZAULyJbLdsqtdyYpnhw5La5aaszLDXdiePH2CcoPl1TLerur1996/82GH7//zpf2f/v0jLVP+rpmY56pr68a/ha3VNRWHvKERei48xvE7uYh0KiFH33JuFMlLCjNVLPG56+PxKlGLUvdhWGiFphKbOHRseqcQc3KW9BxCnoSJ9K8Cus64b2vv1OfiC5Ba2p1Zrge40Xlk7+oZOODiei/XQ+KOaFL1gfIrcdMmlNCTUcn3MLVL+7hXvIoXuBTWr2JvqqwqVqLuVQ6+UUqgRmeaIjrK5+dm+rHYU9a3LCom+QcgM313pLIwHnDJtb5kuP+25NmS76lyujKW7impRdGZYRn9C6BZSfSWaLYnbyfF6dlreojy6v6XxJnKR8FXk6Phihq9+dcAVYH0ZOvISaWOI504Gvun40rErUwq7sXOuWr1aTSLF91pR3NvdX26x8agPb6aRo7zkwiIbgC8m9eBvFTJpfIxaR+SxZnac83addoIXZ6bk0ZTnZjptu8KHJ5rLQ3hvvS5MK+nLvhIRqr6vmarDr9/bS52T5Ht8Tg3dYTYiqcfXZnjl8Y+wAgnQ4Xn0Yijx4pQukgL+BBgoL68D+ChH8Yf0VtnHbDrD225zUBNjNDULZd4oc66VTWBbM2T0M6HINIZg05Ryu880m66LxRoH58ZCrE4Iq1Jgl3yEVbLx77IhvksXz8pcZqnQ6dViB/0OhhPPo3Jy9d6YlJyeXNp7nV+ywDcZFof+poWo3/d5XotQbevQ7MuOPwJ7LsQ44krHAt0hhbpOpSPG8B62POxLoHDoleBPC+TgtJIUixDvwlxTiUuOeC/c2x+absb6r/5wWg7bDcOY+8jcsvQCIuKs0g3m7xZtyMIaErBgn3LDPXXbTKCcS3budi5riqjm5hM5e+4Sse/rNrH1dqhYcf9I1XTsAx6RFPq66d8Hij0xZbVnTFk5Pn9UA+K3cKYlRaBrshTSpLrdsCywn86yPn/6csva92Zq3UE+V5o3TFfV61FPZ+cl2Vuv5hpSZAbvmaPUxL0WtKL673iocy2C99VUgwZEd9w16nZQp+yqseSyZZXCTT9ddRa3nl8/gazpBGhH4V5AuK5Xua1HZcC9am59bEDJg2jXdUfd0qqWQHvMxR+/29JhyFrwKF6J9Fh8y6JTs4+R25YxsjRsv4ZGz3QDuQSTYx5povN61sSTgKYWDzwKhDAk2V1jLQurWygDDUcjInnrnWs30uTfvavAPYNd964n9Xebo8+k2h0c66y7WhRcOCVGEt0vuwPlNb/YHsQnzSXE36A/+Lq0CL7ps6WR5VZ+98GdVfmhRu5AvrWywx23iLj516IwqIMitJpOn2q/+yYNePH3DJs67j3OcPirBNFS5w7QMJJbv7ulBqOp8p4LnkQ1hY9mVHYkenF07+ef/wNqlujgY04AAA==";
  if (!/\/mod\/quiz\//.test(location.pathname) || location.pathname.endsWith('/summary.php')) return;

  const $ = (root, selector) => root.querySelector(selector);
  const all = (root, selector) => Array.from(root.querySelectorAll(selector));
  const root = document.documentElement;
  const controller = new AbortController();
  const saved = new Map();
  const listen = (target, type, fn, capture = false) =>
    target.addEventListener(type, fn, {capture, signal: controller.signal});
  let indexPromise, observer, scheduled, revision = 0, busy = false, disposed = false;
  let current = [];
  const style = document.createElement('style');
  style.id = 'qa-reference-style';
  style.textContent = `
    * { -webkit-user-select: text !important; user-select: text !important; }
    .que .info .qa-note {
      font-size: 11px; color: #6c757d; margin-top: 6px; line-height: 1.4;
      overflow-wrap: anywhere; -webkit-user-select: none !important; user-select: none !important;
    }
    html:not(.qa-hidden) .qa-match {
      border-bottom: 1px dotted #94a3b8 !important;
    }
    html.qa-hidden .qa-note { display: none !important; }
  `;

  async function unpack(base64) {
    if (!window.DecompressionStream) throw Error('Браузер не поддерживает DecompressionStream.');
    const bytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
    const data = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(data).json();
  }

  function normalize(value) {
    return String(value ?? '').normalize('NFKC').toLowerCase()
      .replace(/[\u00ad\u200b-\u200d\ufeff]/g, '').replace(/ё/g, 'е')
      .replace(/[‐‑‒–—―−]/g, '-').replace(/[«»„“”"'’]/g, '')
      .replace(/\s*([-/,])\s*/g, '$1').replace(/\s+/g, ' ')
      .replace(/[.:;!?]+\s*$/g, '').trim()
      .replace(/с(?=[1-9]|d\d)/g, 'c').replace(/(c\d)а/g, '$1a')
      .replace(/(?:в|b)(?:с|c)r/g, 'bcr').replace(/нla/g, 'hla')
      .replace(/мнс/g, 'mhc').replace(/igа/g, 'iga')
      .replace(/\bmlg(?=[amdge])/g, 'mig').replace(/igg\/\|ge/g, 'igg/ige')
      .replace(/(cd\d\+)\s*/g, '$1 ').trim()
      .replace(/фактор в$/g, 'фактор b').replace(/н-цеп/g, 'h-цеп')
      .replace(/vн/g, 'vh').replace(/fc-?рагмент/g, 'fc-фрагмент')
      .replace(/иммуноблотинг/g, 'иммуноблоттинг')
      .replace(/электорфорез/g, 'электрофорез').replace(/адьювант/g, 'адъювант')
      .replace(/аффинност([ьи])[14]/g, 'аффинност$1').replace(/опреде7ляются/g, 'определяются')
      .replace(/флогогенность3/g, 'флогогенность').replace(/гемопоез/g, 'гемопоэз')
      .replace(/антиген-зависим/g, 'антигензависим').replace(/вирус-инфицирован/g, 'вирусинфицирован')
      .replace(/кислород-(не)?зависим/g, 'кислород$1зависим')
      .replace(/антитело-образован/g, 'антителообразован').replace(/fc фрагмент/g, 'fc-фрагмент');
  }
  function questionText(value) {
    return normalize(value).replace(/^вопрос\s*№?\s*\d+[\s:.–-]+/u,'')
      .replace(/[^\p{L}\p{N}+-]+/gu,' ').replace(/\s+/g,' ').trim();
  }
  function optionText(value) {
    return normalize(String(value).trim().replace(/^(?:[a-zа-яё][.)]|\d+\)|\d+\.(?!\d))\s*(?=\S)/iu,''))
      .replace(/^н- и l-цепи$/, 'h- и l-цепи')
      .replace(/^с-домен/, 'c-домен').replace(/^сh$/, 'ch')
      .replace(/^флюорохромы$/, 'флуорохромы')
      .replace(/^фактор в$/, 'фактор b')
      .replace(/^с([345])([ab])$/, 'c$1$2')
      .replace(/^фактор р$/, 'фактор p')
      .replace(/комплемент-зависимой цитолиз/g,'комплемент-зависимый цитолиз')
      .replace(/^(?:рмирование|рмируется) /, text => 'фо'+text)
      .replace(/рекомбинатн/g, 'рекомбинантн')
      .replace(/субьединичн/g, 'субъединичн');
  }
  function tokens(text) {
    return new Set(text.split(/[^\p{L}\p{N}+]+/u).filter(Boolean));
  }
  function prepare([bank, aliases]) {
    const exact = new Map(), list = [];
    function add(label,id) {
      const phrase = questionText(label);
      if (!phrase || !bank[id]) throw Error('Повреждён индекс формулировок.');
      if (exact.has(phrase)) {
        if (exact.get(phrase) !== id) throw Error('Неоднозначная запись в индексе.');
        return;
      }
      exact.set(phrase,id);
      list.push({phrase,id,set:tokens(phrase)});
    }
    bank.forEach(([q],i) => add(q,i));
    aliases.forEach(([q,i]) => add(q,i));
    return {bank,exact,list};
  }
  const database = () => indexPromise ??= Promise.all([unpack(DB_B64),unpack(ALIASES_B64)]).then(prepare);

  function find(index, raw, selected = false) {
    const query = questionText(raw);
    if (!query) return null;
    const known = index.exact.get(query);
    if (known !== undefined) return {pair:index.bank[known], score:1, confident:true};
    const set = tokens(query), hits = new Map();
    for (const {phrase,id,set:other} of index.list) {
      let overlap = 0;
      for (const word of set) if (other.has(word)) overlap++;
      const ratio = overlap / (set.size + other.size - overlap || 1);
      const short = Math.min(phrase.length, query.length);
      const included = phrase.includes(query) || query.includes(phrase);
      let score = ratio;
      if (included && short >= 6) score = Math.max(0.95,ratio);
      else if (selected && query.length >= 4 && phrase.includes(query)) score = Math.max(0.43,ratio);
      if (score < 0.42) continue;
      if (!selected && ['не','кроме','исключением','неверно'].some(w => other.has(w) !== set.has(w))) continue;
      if (!selected && contradicts(query,phrase)) continue;
      const previous = hits.get(id);
      if (!previous || score > previous.score || (score === previous.score && ratio > previous.ratio)) {
        hits.set(id,{id,score,ratio,size:short});
      }
    }
    const [best,runner] = [...hits.values()].sort((a,b) => b.score-a.score || b.ratio-a.ratio || b.size-a.size);
    if (!best) return null;
    if (runner && best.score === runner.score && best.ratio === runner.ratio && best.size === runner.size) return null;
    const gap = runner ? best.score - runner.score : 1;
    return {pair:index.bank[best.id],score:best.score,confident:gap >= 0.06 && best.ratio >= 0.60};
  }
  function contradicts(a,b) {
    for (const re of [/\bhla-ii?\b/g,/\bcd[48]\b/g,/\b(?:m|s)?ig[adegm]\b/g,
                      /(?:^| )(?:т|в)-лимфоцит/g,/(?:^| )(?:пассивн|активн|искусственн|естественн)/g]) {
      const first = a.match(re)?.map(w => w.trim()), second = b.match(re)?.map(w => w.trim());
      if (first && second && !first.some(w => second.includes(w))) return true;
    }
    return false;
  }
  // Выделяем списки только при полном совпадении их элементов с вариантами.
  // Например, «ткань, ассоциированная со слизистыми» остаётся единым ответом.
  function parts(value,separator) {
    let n=0, buf='', out=[];
    for (const ch of value) {
      if (ch === '(') n++;
      if (ch === ')') n = Math.max(0,n-1);
      if (ch === separator && !n) { if (buf.trim()) out.push(buf.trim()); buf=''; }
      else buf+=ch;
    }
    if (buf.trim()) out.push(buf.trim());
    return out;
  }
  function targets(value,options) {
    const available = new Set(options.map(o => o.text));
    const wanted = new Set();
    for (const ref of parts(value,'|')) {
      const whole = optionText(ref);
      if (available.has(whole)) {wanted.add(whole); continue;}
      const split = parts(ref,',').map(optionText);
      if (split.length > 1 && split.every(s => available.has(s))) split.forEach(s => wanted.add(s));
      else wanted.add(whole);
    }
    return wanted;
  }
  function visibleText(el) {
    if (!el) return '';
    const copy = el.cloneNode(true);
    all(copy,'.answernumber,.accesshide,.sr-only,.visually-hidden,.qa-note,select,input,button,.feedback,.specificfeedback,script,style').forEach(n => n.remove());
    all(copy,'br').forEach(n => n.replaceWith(' '));
    all(copy,'div,p,li').forEach(n => n.append(' '));
    return copy.textContent.trim();
  }
  function readOptions(block) {
    const result = [];
    for (const row of all(block,'.answer .r0, .answer .r1')) {
      const input = $(row,'input[type=radio], input[type=checkbox]');
      if (!input || input.value === '-1' || result.some(o => o.input===input)) continue;
      const label = $(row,'.flex-fill.ms-1') || $(row,'label .flex-fill') ||
                    $(row,'[data-region="answer-label"] .flex-fill, .flex-fill') || $(row,'label') || input.labels?.[0];
      if (!label) continue;
      const number = $(row,'.answernumber')?.textContent.trim() || '';
      const letter = number.match(/[\p{L}\d]+/u)?.[0] || '';
      result.push({input, label, letter, text:optionText(visibleText(label))});
    }
    return result;
  }
  function selectMatches(block,answer) {
    const pairs = parts(answer,'|').flatMap(p => parts(p,',')).map(p => p.split(/\s*(?:→|->)\s*/))
      .filter(p => p.length===2).map(p => p.map(optionText));
    const picks = [];
    for (const select of all(block,'.answer select')) {
      const row = select.closest('tr,.r0,.r1') || select.parentElement;
      const name = visibleText($(row,'.text, .subquestion, .prompt, th, td:first-child') || row) ||
                   select.getAttribute('aria-label') || '';
      const prompt = optionText(name);
      const values = pairs.filter(([key]) => key===prompt).map(p => p[1]);
      const matches = Array.from(select.options).filter(o => !o.disabled && o.value !== '' && values.includes(optionText(o.textContent)));
      const option = matches.length === 1 ? matches[0] : null;
      picks.push({select,option,name,ref:option ? option.textContent.trim() : '—'});
    }
    return picks;
  }
  function note(info,kind) {
    let node=$(info,'.qa-'+kind);
    if (!node) {
      node = document.createElement('div');
      node.className='qa-note qa-'+kind;
      const after = $(info,kind==='ref' ? '.grade,.mark' : '.qa-ref');
      if (after) after.after(node); else info.append(node);
    }
    return node;
  }
  function clearMatches() {
    all(document,'.qa-match').forEach(n => n.classList.remove('qa-match'));
    all(document,'.qa-ref').forEach(n => n.remove());
    current=[];
  }
  function check(index,block) {
    const box = block.closest('.que');
    const info = $(box,'.info');
    const q = visibleText($(block,'.qtext'));
    const hit = find(index,q);
    const ref = info && note(info,'ref');
    if (ref) ref.textContent='Ref: —';
    if (!hit) return;
    const [canonical,answer] = hit.pair;
    const options = readOptions(block);
    const wanted = targets(answer,options);
    const matches=options.filter(o => o.text && wanted.has(o.text));
    const picks=selectMatches(block,answer);
    matches.forEach(o => o.label.classList.add('qa-match'));
    picks.forEach(p => { if (p.option) p.select.classList.add('qa-match'); });
    const single = options.some(o => o.input.type==='radio');
    const refs = matches.map(o => o.letter || '—').join(single ? ' / ' : ', ');
    const mapped = picks.map(p => p.name+' → '+p.ref).join(', ');
    if (ref) {
      ref.textContent='Ref: '+([refs,mapped].filter(Boolean).join(', ') || '—');
      ref.title = canonical+'\n'+answer.split('|').join(' · ');
    }
    current.push({hit,block,single,options,matches,picks});
  }
  async function run() {
    if (disposed) return;
    const token=++revision;
    try {
      const index=await database();
      if (token!==revision || disposed) return;
      clearMatches();
      for (const block of all(document,'.que .formulation')) check(index,block);
    } catch (error) {
      console.error('[QA]',error);
      const info=$(document,'.que .info');
      if (info) note(info,'ref').textContent='Ref: ошибка загрузки базы';
    }
  }
  function apply() {
    for (const {hit,block,single,matches,picks} of current) {
      if (!block.isConnected || !hit.confident) continue;
      if (single && matches.length !== 1) continue;
      for (const {input,text} of matches) {
        if (!input.isConnected || input.matches(':disabled') || input.checked ||
            matches.filter(o => o.text===text).length!==1) continue;
        input.click();
      }
      for (const {select,option} of picks) {
        if (!select.isConnected || !option || select.matches(':disabled') || select.selectedIndex===option.index) continue;
        select.selectedIndex=option.index;
        for (const type of ['input','change']) select.dispatchEvent(new Event(type,{bubbles:true}));
      }
    }
  }
  function keyboard(e) {
    if (e.repeat || e.isComposing || e.ctrlKey || e.metaKey || e.target.isContentEditable || e.target.closest?.('input[type=text],textarea,[contenteditable=true]')) return;
    if (e.code==='Backquote' || ['ё','Ё','`','~'].includes(e.key)) {
      e.preventDefault();
      root.classList.toggle('qa-hidden');
    } else if (e.altKey && (e.code==='KeyA' || ['a','A','ф','Ф'].includes(e.key)) && !busy) {
      e.preventDefault();
      apply();
    }
  }
  async function selection() {
    const query=window.getSelection()?.toString().trim() || '';
    if (query.length<4) return;
    const info=$(document,'.que .info');
    if (!info) return;
    const hit=find(await database(),query,true);
    if (info.isConnected && !disposed) note(info,'sel').textContent='Sel: '+(hit?.pair[1].split('|').join(' | ') || '—');
  }

  // В навигации используются только адреса текущей установки Moodle.
  const quizBase = new URL('./',location.href);
  const own = (url,file) => url.origin===location.origin && url.pathname===quizBase.pathname+file;
  const isAttempt = url => own(url,'attempt.php');
  const attempt = () => new URL(location.href).searchParams.get('attempt');
  const sameAttempt = url => !attempt() || url.searchParams.get('attempt')===attempt();
  const responseForm = () => $(document,'form#responseform, #region-main form[action*="/mod/quiz/processattempt.php"]');
  function formRequest(form,button,page) {
    if (!form || !isAttempt(new URL(location.href))) return null;
    const url=new URL(button?.getAttribute('formaction') || form.action,location.href);
    if (!own(url,'processattempt.php') && !isAttempt(url)) return null;
    if (form.target && form.target!=='_self') return null;
    const method=(button?.getAttribute('formmethod') || form.method || 'get').toUpperCase();
    if (!['POST','GET'].includes(method)) return null;
    const data=new FormData(form,button || undefined);
    if (button?.name && !data.has(button.name)) data.append(button.name,button.value);
    const stopFields=['finishattempt','timeup','submitallandfinish','finish','confirm','saveflags'];
    if (stopFields.some(name => data.has(name) && !['','0','false'].includes(String(data.get(name)).toLowerCase()))) return null;
    if (data.has('attempt') && attempt() && String(data.get('attempt'))!==attempt()) return null;
    if (page!==undefined) data.set('nextpage',String(page));
    if (['prev','previous'].includes(button?.name) && data.has('thispage')) data.set('nextpage',String(Number(data.get('thispage'))-1));
    if (data.has('nextpage') && Number(data.get('nextpage'))<0) return null;
    if (method==='POST') return {url,method,body:data};
    for (const [k,v] of data) url.searchParams.append(k,String(v));
    return {url,method};
  }
  function linkRequest(url) {
    const form=responseForm();
    const page=url.searchParams.get('page') ?? '0';
    if (!/^\d+$/.test(page)) return null;
    if (form && form.elements.namedItem('nextpage')) {
      const request=formRequest(form,null,page);
      if (request) return {...request,hash:url.hash};
      return null;
    }
    if (form && $(form,'input:checked,textarea,select,input[type=text]')) return null;
    return {url,method:'GET',hash:url.hash};
  }
  function scrollToQuestion(hash) {
    let element=null;
    try { element=document.getElementById(decodeURIComponent(hash.slice(1))); } catch {}
    if (element) element.scrollIntoView({block:'start'});
    else window.scrollTo(0,0);
  }
  // Импортируем разметку без повторного запуска сценариев, полученных в HTML.
  function importRegion(next) {
    const fresh=document.importNode(next,true);
    all(fresh,'script,base,meta[http-equiv]').forEach(n => n.remove());
    return fresh;
  }
  function updateRegions(parsed,main,mainNext) {
    const nav=$(document,'#mod_quiz_navblock'), navNext=$(parsed,'#mod_quiz_navblock');
    const fresh=importRegion(mainNext);
    const oldForm=responseForm(), newForm=$(fresh,'form#responseform');
    const timer=$(main,'#quiz-timer-wrapper, #quiz-timer');
    if (timer) $(fresh,'#'+timer.id)?.replaceWith(timer);
    if (oldForm && newForm && main.contains(oldForm) && oldForm.id===newForm.id) {
      // Сохраняем обработчики Moodle, зарегистрированные на самой форме.
      for (const attr of Array.from(oldForm.attributes)) if (!newForm.hasAttribute(attr.name)) oldForm.removeAttribute(attr.name);
      for (const attr of newForm.attributes) oldForm.setAttribute(attr.name,attr.value);
      oldForm.replaceChildren(...newForm.childNodes);
      newForm.replaceWith(oldForm);
    }
    if (nav && navNext && !main.contains(nav) && !mainNext.contains(navNext)) {
      const newNav=importRegion(navNext);
      const oldTimer=$(nav,'#quiz-timer-wrapper, #quiz-timer');
      if (oldTimer) $(newNav,'#'+oldTimer.id)?.replaceWith(oldTimer);
      nav.replaceChildren(...newNav.childNodes);
    }
    main.replaceChildren(...fresh.childNodes);
    if (parsed.title) document.title=parsed.title;
  }
  async function navigate(request,fromHistory=false) {
    if (busy || disposed) return;
    busy=true;
    clearTimeout(scheduled);
    const main=$(document,'#region-main');
    const aborter=new AbortController();
    const timer=setTimeout(() => aborter.abort(),30000);
    const wasBusy=main?.getAttribute('aria-busy');
    main?.setAttribute('aria-busy','true');
    try {
      const response=await fetch(request.url,{
        method:request.method,body:request.body,credentials:'same-origin',mode:'same-origin',
        signal:aborter.signal,cache:'no-store'
      });
      if (disposed) return;
      if (!response.ok) throw Error('HTTP '+response.status);
      const dest=new URL(response.url || request.url.href);
      if (dest.origin!==location.origin) throw Error('Получен внешний адрес.');
      if (own(dest,'summary.php') || own(dest,'review.php')) {location.assign(dest.href);return;}
      if (!isAttempt(dest) || !sameAttempt(dest)) throw Error('Ответ не соответствует текущей попытке.');
      if (request.hash) dest.hash=request.hash;
      const parsed=new DOMParser().parseFromString(await response.text(),'text/html');
      const next=$(parsed,'#region-main');
      const returnedAttempt=$(parsed,'#responseform input[name="attempt"]')?.value;
      if (attempt() && returnedAttempt && returnedAttempt!==attempt()) throw Error('Номер попытки не совпал.');
      if (!main || !next || !$(next,'.que .formulation') || (responseForm()?.id==='responseform' && !$(next,'#responseform'))) {
        throw Error('В загруженной странице отсутствуют вопросы или форма.');
      }
      if (disposed) return;
      updateRegions(parsed,main,next);
      if (!fromHistory) history.pushState({qaPage:true},'',dest.href);
      else if (dest.href!==location.href) history.replaceState({qaPage:true},'',dest.href);
      await run();
      scrollToQuestion(dest.hash);
    } catch (error) {
      if (disposed) return;
      console.error('[QA] Ошибка навигации',error);
      if (fromHistory) {location.reload();return;}
      const info=$(document,'.que .info') || main;
      if (info) {
        const warning=note(info,'error');
        warning.setAttribute('role','alert');
        warning.textContent='Не удалось обновить страницу. Проверьте сохранение ответов в Moodle. Запрос не повторялся.';
      }
    } finally {
      clearTimeout(timer);
      if (wasBusy===null) main?.removeAttribute('aria-busy');
      else if (wasBusy!==undefined) main?.setAttribute('aria-busy',wasBusy);
      busy=false;
    }
  }
  function handleSubmit(e) {
    if (e.defaultPrevented || !isAttempt(new URL(location.href)) || e.target!==responseForm()) return;
    const button=e.submitter;
    if (button?.name && !['next','previous','prev','saveattempt'].includes(button.name)) return;
    const request=formRequest(e.target,button);
    if (!request) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    void navigate(request);
  }
  function handleLink(e) {
    if (e.defaultPrevented || e.button!==0 || e.altKey || e.ctrlKey || e.shiftKey || e.metaKey) return;
    const a=e.target.closest?.('a[href]');
    if (!a || a.hasAttribute('download') || (a.target && a.target!=='_self')) return;
    const url=new URL(a.href,location.href);
    if (!isAttempt(new URL(location.href)) || !isAttempt(url) || !sameAttempt(url)) return;
    if (!a.closest('#mod_quiz_navblock,.qn_buttons,.pagination,.paging,.quiznav,.mod_quiz-next-nav') &&
        !url.searchParams.has('page') && !a.classList.contains('qnbutton')) return;
    if (url.pathname===location.pathname && url.search===location.search && url.hash) return;
    const request=linkRequest(url);
    if (!request) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    void navigate(request);
  }
  function historyChanged() {
    const url=new URL(location.href);
    if (!isAttempt(url) || disposed) return;
    if (busy) {location.reload();return;}
    const currentPage=responseForm()?.elements.namedItem('thispage')?.value;
    if (currentPage!==undefined && currentPage===(url.searchParams.get('page') ?? '0')) {
      scrollToQuestion(url.hash);return;
    }
    const request=linkRequest(url);
    if (request) void navigate(request,true);
    else location.reload();
  }
  function start() {
    if (disposed) return;
    (document.head || root).append(style);
    const halt = event => event.stopImmediatePropagation();
    for (const type of ['copy','cut','paste','contextmenu','selectstart']) listen(window,type,halt,true);
    for (const type of ['visibilitychange','blur','focusout']) {
      listen(window,type,event => {
        if (type==='visibilitychange' || event.target===window || event.target===document ||
            (type==='focusout' && !event.relatedTarget)) halt(event);
      },true);
    }
    for (const [key,value] of [['hidden',false],['visibilityState','visible']]) {
      const descriptor=Object.getOwnPropertyDescriptor(document,key);
      try {
        Object.defineProperty(document,key,{configurable:true,get:()=>value});
        saved.set(key,descriptor);
      } catch (err) { console.warn('[QA]',key,err); }
    }
    listen(window,'keydown',keyboard,true);
    listen(document,'mouseup',()=>void selection().catch(error=>console.warn('[QA]',error)),true);
    listen(window,'submit',handleSubmit,true);
    listen(window,'click',handleLink,true);
    listen(window,'popstate',historyChanged);
    listen(window,'pageshow',e => { if (e.persisted) void run(); });
    observer=new MutationObserver(records => {
      if (busy || disposed) return;
      if (records.some(r => r.target.closest?.('.qtext,.answer') ||
        [...r.addedNodes,...r.removedNodes].some(n => n.nodeType===1 &&
          (n.matches('.que,.formulation,.qtext,.answer') || $(n,'.que,.formulation,.qtext,.answer'))))) {
        clearTimeout(scheduled);
        scheduled=setTimeout(run,60);
      }
    });
    observer.observe(document.body,{childList:true,subtree:true});
    void run();
  }
  window.__qaRun=run;
  window.__qaStop=() => {
    disposed=true;
    controller.abort();
    observer?.disconnect();
    clearTimeout(scheduled);
    clearMatches();
    all(document,'.qa-note').forEach(n=>n.remove());
    style.remove();
    root.classList.remove('qa-hidden');
    for (const [key,descriptor] of saved) {
      if (descriptor) Object.defineProperty(document,key,descriptor);
      else delete document[key];
    }
    delete window.__qaRun;
    delete window.__qaStop;
  };
  if (document.readyState==='loading') listen(document,'DOMContentLoaded',start);
  else start();
})();
