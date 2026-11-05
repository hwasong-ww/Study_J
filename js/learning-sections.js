function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
const Learning = (() => {
    const root = () => document.querySelector('main');
    let homeAction;
    let activeLevel = '전체';
    function el(tag, text, parent = root()) {
        const node = document.createElement(tag);
        if (text !== undefined) node.textContent = text;
        parent.appendChild(node);
        return node;
    }
    function button(text, action, parent = root()) {
        const node = el('button', text, parent); node.type = 'button'; node.addEventListener('click', action); return node;
    }
    function begin(title, back = homeAction) {
        root().classList.remove('is-home');
        setNavigation(title.includes('한자')||title.includes('예제 단어')?'kanji':title.includes('문법')?'grammar':title.includes('독해')?'reading':'words');
        root().replaceChildren(); button('홈으로', () => homeAction());
        if (back !== homeAction) button('목록으로', back);
        el('h2', title);
    }
    function sourceImage(path, description, parent = root()) {
        const link = el('a', undefined, parent);link.href = path;link.target = '_blank';link.rel = 'noopener';
        const image = el('img', undefined, link);image.src = path;image.alt = description;image.loading = 'lazy';image.className = 'source-image';
    }
    function sourceDetails(sources, parent = root()) {
        if (!sources?.length) return;
        const details = el('details', undefined, parent);el('summary','출처 원본 확인',details);
        for (const source of sources) {
            el('p',`${source.file} · PDF ${source.pdfPage}쪽`,details);
            if (source.image) sourceImage(source.image,`${source.file} ${source.pdfPage}쪽`,details);
        }
    }
    function matchesLevel(item) { return activeLevel === '전체' || item.level === activeLevel; }
    function list(title, items, label, open, help) {
        begin(title);
        if (help) el('p',help);
        const input=el('input');input.type='search';input.placeholder='검색';input.setAttribute('aria-label',`${title} 검색`);
        const count=el('p','');const area=el('div');area.className='learning-list';let limit=40;
        function render() {
            area.replaceChildren();const query=input.value.trim().toLowerCase();
            const filtered=items.filter(item=>label(item).toLowerCase().includes(query));count.textContent=`${filtered.length}개`;
            for(const item of filtered.slice(0,limit)) button(label(item),()=>open(item),area);
            if(filtered.length>limit) button('더 보기',()=>{limit+=40;render()},area);
            if(!filtered.length) el('p','해당 자료가 없습니다.',area);
        }
        input.addEventListener('input',()=>{limit=40;render()});render();
    }
    function kanjiList() {
        list('한자 학습',kanjiData.filter(matchesLevel),item=>`${item.kanji} ${item.koreanMeaning} · 묶음 ${item.section}`,showKanji,'한자 정보에서 훈독·음독을 확인하고, 아래 버튼으로 해당 한자의 단어 파트로 이동하세요.');
    }
    function showKanji(item) {
        begin('한자 학습',kanjiList);el('h3',item.kanji).lang='ja';
        if(item.koreanMeaning)el('p',item.koreanMeaning);
        el('h4','한자 · 음독 · 훈독');
        sourceImage(item.infoImage,`${item.kanji}의 한국 한자 뜻과 음독·훈독 원본`);
        if(item.textTranscriptionComplete) {
            const dl=el('dl');el('dt','음독',dl);el('dd',item.onyomi.join(' · '),dl).lang='ja';el('dt','훈독',dl);el('dd',item.kunyomi.join(' · '),dl).lang='ja';
        }
        button(`${item.kanji} 예제 단어로 이동`,()=>showKanjiWords(item));
    }
    function showKanjiWords(item) {
        const examples=kanjiWordData.find(part=>part.kanjiId===item.id);
        begin(`${item.kanji} · 예제 단어`,()=>showKanji(item));
        button('한자 정보로 돌아가기',()=>showKanji(item));
        for(const [type,title,path] of [['onyomi','음독 예제',examples.onyomiImage],['kunyomi','훈독 예제',examples.kunyomiImage]]) {
            el('h3',title);
            if(path) sourceImage(path,`${item.kanji} ${title}: 단어 한자 표기·히라가나·뜻 원본`);
            const typed=examples.words.filter(word=>word.readingType===type);
            if(typed.length) {
                const table=el('table'),head=el('thead',undefined,table),hr=el('tr',undefined,head);
                for(const title of ['한자·단어','히라가나','뜻']){const th=el('th',title,hr);th.scope='col'}
                const body=el('tbody',undefined,table);
                for(const word of typed){const row=el('tr',undefined,body);el('td',word.word,row).lang='ja';el('td',word.reading,row).lang='ja';el('td',word.meaning,row)}
            }
            if(!path&&!typed.length)el('p','원본에 해당 예제가 없습니다.');
        }
    }
    function grammarList() {
        list('문법·예문',grammarData.filter(matchesLevel),item=>`${item.pattern} ${item.meaning} ${(item.searchTerms||[]).join(' ')}`,showGrammar,'두 문법 자료의 문형을 함께 찾을 수 있습니다. 예문·해석은 원본 표기를 유지해 표시합니다.');
        button('필수 문법 15쪽 전체 보기',()=>sourceBook('필수 문법 전체',grammarSourcePages,grammarList));
    }
    function sourceBook(title,pages,back) {
        begin(title,back);
        for(const page of pages){el('h3',page.title||`${page.pdfPage}쪽`);sourceImage(page.image,page.title||`${title} ${page.pdfPage}쪽`)}
    }
    function showGrammar(item) {
        begin('문법·예문',grammarList);el('h3',item.pattern).lang='ja';if(item.meaning)el('p',item.meaning);
        if (item.connection) {
            el("h4", "접속 방법");
            el("p", item.connection);
        }

        if (item.explanation) {
            el("h4", "설명");
            el("p", item.explanation);
        }

        const textExamples = (item.examples || []).filter(example => example.japanese);

        if (textExamples.length > 0) {
            el("h4", "예문");

            for (const example of textExamples) {
                el("p", example.japanese).lang = "ja";
                el("p", example.reading).lang = "ja";
                el("p", example.translation);
            }

            sourceDetails(item.sources);
            return;
        }
        el('p','아래 원본에서 문법 설명과 해당 예문·해석을 함께 확인하세요. 이미지를 누르면 확대할 수 있습니다.');
        for(const source of item.sources){el('h4',`${source.file} · PDF ${source.pdfPage}쪽`);sourceImage(source.image,`${item.pattern}의 문법 설명과 예문 원본`)}
    }// showGrammar 함수 끝
    function wordLibrary() {
        list('단어 자료',words.filter(matchesLevel),item=>`${item.word} [${item.reading}] ${item.meaning}`,showWordDetail,'표기·읽기·뜻만 표시합니다. 원본 대조 전 항목은 원본을 확인하고 수정할 수 있습니다.');
        button('새 단어 추가',()=>wordEditor(null,wordLibrary));button('단어 JSON 내보내기',exportWords);
    }
    function showWordDetail(word) {
        begin('단어 자료',wordLibrary);el('h3',word.word).lang='ja';el('p',word.reading).lang='ja';el('p',word.meaning);el('p',`자료 상태: ${word.reviewStatus||'기존 자료'}`);
        button('이 단어 수정',()=>wordEditor(word,()=>showWordDetail(word)));sourceDetails(word.sources);
    }
    function wordEditor(word,back) {
        begin(word?'단어 수정':'단어 추가',back);const form=el('form'),fields={};
        for(const [key,label] of [['word','표기'],['reading','읽기'],['meaning','뜻'],['level','급수']]) {
            const caption=el('label',label,form);let input;
            if(key==='level'){input=el('select',undefined,caption);for(const level of ['N5','N4','N3']){const opt=el('option',level,input);opt.value=level}}
            else {input=el('input',undefined,caption);input.required=true;input.maxLength=key==='meaning'?300:100}
            input.name=key;input.value=word?.[key]||(key==='level'?'N3':'');fields[key]=input;
        }
        const message=el('p','',form);message.setAttribute('role','status');const submit=el('button','저장',form);submit.type='submit';
        form.addEventListener('submit',event=>{
            event.preventDefault();const value=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.value.trim()]));
            if(!value.word||!value.reading||!value.meaning){message.textContent='표기·읽기·뜻을 입력해 주세요.';return}
            if(words.some(other=>other.id!==word?.id&&studyJWordKey(other)===studyJWordKey(value))){message.textContent='같은 표기·읽기의 단어가 이미 있습니다.';return}
            try {
                if(word){const overrides=readStudyJJSON('studyJ-word-overrides',{});overrides[word.id]={...value,reviewStatus:'사용자 확인'};localStorage.setItem('studyJ-word-overrides',JSON.stringify(overrides));Object.assign(word,value,{reviewStatus:'사용자 확인'})}
                else{const item={...value,id:'custom-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)),example:'',translation:'',reviewStatus:'사용자 등록',sources:[]};const extra=readStudyJJSON('studyJ-added-words',[]);extra.push(item);localStorage.setItem('studyJ-added-words',JSON.stringify(extra));words.push(item)}
                back();
            } catch {message.textContent='저장 공간을 확인해 주세요. 단어 파일을 내보내 백업할 수 있습니다.'}
        });
        el('p','저장한 수정·추가 내용은 이 브라우저에 보관됩니다. JSON 내보내기로 별도 백업할 수 있습니다.');
    }
    function exportWords() {
        const url=URL.createObjectURL(new Blob([JSON.stringify(words,null,2)],{type:'application/json'}));
        const a=el('a');a.href=url;a.download='StudyJ_words.json';a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
    function attachWordTools(word,refresh) {
        if (word.reviewStatus) el('p', `자료 상태: ${word.reviewStatus}`);
        const tools=el('div');tools.className='card-navigation';button('단어 수정',()=>wordEditor(word,refresh),tools);
        sourceDetails(word.sources);
    }
    function readingHome() {
        const available=readingData.filter(matchesLevel);
        list('독해',available,item=>item.title,startReading,'지문·보기는 원본으로 표시하며, 답을 고른 뒤 정답과 해설을 확인합니다.');
        for(const test of [1,2]){const passages=available.filter(p=>p.test===test);if(passages.length)button(`제${test}회 독해 전체 16문제`,()=>readingSession(passages))}
    }
    function startReading(passage){readingSession([passage])}
    function readingSession(passages) {
        const tasks=passages.flatMap(passage=>passage.questions.map(question=>({passage,question})));
        let index=0,answers=[];
        const saved=readStudyJJSON('studyJ-reading-status',{});
        function render() {
            const {passage,question}=tasks[index];begin(`독해 ${question.number}번`,readingHome);el('p',`${passage.title} · ${index+1} / ${tasks.length}`);
            if (passage.passageText?.length) {
                for (const paragraph of passage.passageText) {
                    el('p', paragraph).lang = 'ja';
                }
            } else {
                for (const page of passage.pages) {
                    sourceImage(page.image, `${passage.title} 지문·문제 ${page.pdfPage}쪽`);
                }
            }

            if (question.prompt && question.choices?.length) {
                el('h3', question.prompt).lang = 'ja';

                const choices = el('ol');
                for (const choice of question.choices) {
                    el('li', choice, choices).lang = 'ja';
                }
            }
            const area=el('div');area.className='card-navigation';const result=el('p','');result.setAttribute('role','status');let answered=false;
            for(let option=1;option<=4;option++)button(String(option),()=>{
                if(answered)return;answered=true;const correct=option===question.answer;answers.push({id:question.id,number:question.number,selected:option,answer:question.answer,correct});
                saved[question.id]={selected:option,correct,updatedAt:new Date().toISOString()};localStorage.setItem('studyJ-reading-status',JSON.stringify(saved));
                result.textContent=correct?'정답입니다!':`오답입니다. 정답: ${question.answer}번`;
                const review = el('section');
                result.after(review);

                const translation = question.passageTranslation || passage.passageTranslation;
                const vocabulary = question.vocabulary || passage.vocabulary;

                if (translation?.length) {
                    el('h3', '지문 해석', review);
                    for (const paragraph of translation) {
                        el('p', paragraph, review);
                    }
                }

                if (question.explanation) {
                    el('h3', '정답 해설', review);
                    el('p', question.explanation, review);
                }

                if (vocabulary?.length) {
                    el('h3', '단어', review);
                    const vocabularyList = el('ul', '', review);

                    for (const { word, reading, pronunciation, meaning } of vocabulary) {
                        el('li', `${word} [${reading}: ${pronunciation} / ${meaning}]`, vocabularyList);
                    }
                }
                area.querySelectorAll('button').forEach(node=>node.disabled=true);
                const details=el('details');el('summary','이 회차 독해 해설·정답표 보기',details);sourceImage(passage.answerKey.image,`제${passage.test}회 정답표`,details);
                for(const page of passage.explanationPages)sourceImage(page.image,`독해 해설 ${page.pdfPage}쪽`,details);
                button(index===tasks.length-1?'독해 결과 보기':'다음 독해 문제',()=>{index++;if(index<tasks.length)render();else finish()});
            },area);
        }
        function finish() {
            begin('독해 결과',readingHome);const correct=answers.filter(a=>a.correct).length;el('p',`${answers.length}문제 중 ${correct}개 정답 · 정답률 ${Math.round(correct/answers.length*100)}%`);
            const wrong=answers.filter(a=>!a.correct);el('p',wrong.length?`오답: ${wrong.map(a=>a.number+'번').join(', ')}`:'모두 맞혔어요!');
            if(wrong.length)button('틀린 독해 문제 다시 풀기',()=>{const ids=new Set(wrong.map(a=>a.id));const subset=passages.map(p=>({...p,questions:p.questions.filter(q=>ids.has(q.id))})).filter(p=>p.questions.length);readingSession(subset)});
        }
        render();
    }
    function setNavigation(name) {
        document.querySelectorAll('[data-nav]').forEach(button => {
            if(button.dataset.nav===name) button.setAttribute('aria-current','page');
            else button.removeAttribute('aria-current');
        });
    }
    function initNavigation(action) {
        const actions={home:action,words:wordLibrary,kanji:kanjiList,grammar:grammarList,reading:readingHome};
        document.querySelectorAll('[data-nav]').forEach(button=>button.addEventListener('click',()=>actions[button.dataset.nav]()));
    }
    function attachHome(action) {
        homeAction=action;const select=document.querySelector('#level-select');select.value=activeLevel;select.addEventListener('change',()=>activeLevel=select.value);
        const area=el('section',undefined,document.querySelector('#learning-modules'));area.className='module-section';
        const heading=el('div',undefined,area);heading.className='section-heading';const label=el('div',undefined,heading);el('p','EXPLORE & LEARN',label).className='eyebrow';el('h2','오늘은 어떤 공부를 해볼까요?',label);
        const nav=el('div',undefined,area);nav.className='module-grid';
        const modules=[
            ['word-library-button','단어 자료·추가·수정','あ','단어','표기와 읽기, 뜻을 익히고 직접 추가해요.',`${words.length}개 단어`,wordLibrary],
            ['kanji-start-button','한자 학습 시작','字','한자','훈독·음독을 익히고 예제 단어로 이어가요.',`${kanjiData.length}자 한자`,kanjiList],
            ['grammar-start-button','문법·예문','文','문법','문형을 찾고 예문과 해석으로 확인해요.','두 문법 자료 함께 보기',grammarList],
            ['reading-start-button','독해','読','독해','지문을 읽고 문제를 풀며 이해를 넓혀요.','2회분 · 32문제',readingHome]
        ];
        for(const [id,name,symbol,title,description,count,action] of modules) {
            const card=button('',action,nav);card.id=id;card.className='module-card';card.setAttribute('aria-label',name);
            const icon=el('span',symbol,card);icon.className='module-symbol';icon.lang='ja';icon.setAttribute('aria-hidden','true');
            el('strong',title,card);el('span',description,card).className='module-description';el('small',count,card);
            const arrow=el('span','↗',card);arrow.className='module-arrow';arrow.setAttribute('aria-hidden','true');
        }
    }
    return {attachHome,attachWordTools,kanjiList,wordLibrary,grammarList,readingHome,setNavigation,initNavigation};
})();
