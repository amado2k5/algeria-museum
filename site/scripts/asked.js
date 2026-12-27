// Runs in the head of the page between two records, before the first paint: an address that names a record keeps room for the
// answer, so that nothing moves when it comes.
if (/[?&#](from|to)=./.test(location.search + location.hash)) document.documentElement.setAttribute('data-asked', '');
