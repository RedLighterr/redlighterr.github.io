// `/` → tercih edilen dil. GitHub Pages'ta sunucu yönlendirmesi olmadığı için tarayıcıda yapılır (dist/index.html).
// Mantık src/lib/i18n.ts preferredLocale ile aynı olmalı (rootRedirect.test.ts denetler).
var cookie = /(?:^|;\s*)lang=(tr|en)(?:;|$)/.exec(document.cookie)
var first = (navigator.languages && navigator.languages[0]) || ''
location.replace('/' + (cookie ? cookie[1] : first.toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en') + '/')
