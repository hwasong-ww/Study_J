// 기존 단어의 ID와 배열 앞부분을 유지해 저장된 학습 기록을 보존합니다.
function readStudyJJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || 'null') || fallback; }
    catch { return fallback; }
}
const studyJWordKey = item => `${item.word.normalize('NFKC').trim()}\u0000${item.reading.normalize('NFKC').trim()}`;
const studyJWordMap = new Map(words.map(item => [studyJWordKey(item), item]));
for (const incoming of allWordData) {
    const key = studyJWordKey(incoming);
    const existing = studyJWordMap.get(key);
    if (existing) {
        const id = existing.id, level = existing.level;
        Object.assign(existing, incoming, {id, level, aliasIds: [incoming.id, ...(incoming.aliasIds || [])]});
    } else {
        words.push({...incoming});
        studyJWordMap.set(key, words[words.length - 1]);
    }
}
const studyJWordOverrides = readStudyJJSON('studyJ-word-overrides', {});
const studyJAddedWords = readStudyJJSON('studyJ-added-words', []);
if (Array.isArray(studyJAddedWords)) {
    for (const item of studyJAddedWords) {
        if (item && typeof item.id === 'string' && typeof item.word === 'string' && typeof item.reading === 'string' && typeof item.meaning === 'string' && !words.some(word => word.id === item.id)) words.push(item);
    }
}
for (const word of words) {
    const edit = studyJWordOverrides[word.id];
    if (edit && ['word','reading','meaning','level'].every(key => typeof edit[key] === 'string')) Object.assign(word, edit);
    word.example = '';
    word.translation = '';
}
