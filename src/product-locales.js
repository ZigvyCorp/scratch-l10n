const LANGUAGE_KEY = 'tcode-ai_language';
const PRODUCT_LOCALES = new Set(['en', 'es', 'fr', 'zh', 'zh-tw', 'pl', 'vi', 'pt', 'pt-br', 'ja', 'de']);

const getPlaygroundLocale = locale => {
    const code = String(locale || '').trim().toLowerCase().replace(/_/g, '-');
    if (code === 'zh-cn') return 'zh';
    return PRODUCT_LOCALES.has(code) ? code : null;
};

const getProductEditorLocale = locale => {
    const productLocale = getPlaygroundLocale(locale);
    return productLocale === 'zh' ? 'zh-cn' : productLocale;
};

const getSyncedEditorLocale = (playgroundLocale, currentEditorLocale) => {
    // Keep the selected editor locale when both applications already use the same language code.
    if (currentEditorLocale && getPlaygroundLocale(currentEditorLocale) === playgroundLocale) {
        return currentEditorLocale;
    }
    return getProductEditorLocale(playgroundLocale) || playgroundLocale;
};

module.exports = {LANGUAGE_KEY, getPlaygroundLocale, getProductEditorLocale, getSyncedEditorLocale};
