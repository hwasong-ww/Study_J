// 2. 현재 위치와 단어별 학습 상태
let currentIndex = 0;
let studyWords = words;

// 퀴즈 진행 상태
let quizWords = [];
let quizIndex = 0;
let quizScore = 0;
let quizWrongWords = [];// 이번 퀴즈에서 틀린 단어

// 배열을 무작위 순서로 섞기
function shuffleArray(items) {
    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// 저장된 학습 상태 불러오기
const studyStatus = readStudyJJSON("studyJ-status", {});

// 같은 단어로 합쳐진 기존 ID의 기록을 보존합니다.
for (const word of words) {
    for (const alias of word.aliasIds || []) {
        if (studyStatus[word.id] === undefined && studyStatus[alias] !== undefined) studyStatus[word.id] = studyStatus[alias];
    }
}

// 기존 위치 번호로 저장된 기록을 단어 ID로 옮기기
words.forEach(function (word, index) {
    if (studyStatus[index] !== undefined) {
        if (studyStatus[word.id] === undefined) {
            studyStatus[word.id] = studyStatus[index];
        }

        delete studyStatus[index];
    }
});

delete studyStatus["undefined"];

saveStudyStatus();

function saveStudyStatus() {
    localStorage.setItem(
        "studyJ-status",
        JSON.stringify(studyStatus)
    );
}

const main = document.querySelector("main");
const homeHTML = main.innerHTML;

// 3. 현재 위치의 단어를 화면에 표시
function showWord() {
    main.classList.remove("is-home");
    Learning.setNavigation("words");
    const currentWord = studyWords[currentIndex];
    const currentStatus = studyStatus[currentWord.id] || "미학습";

    // 화면 만들기
    main.innerHTML = `
        <button type="button" id="home-button">
            홈으로
        </button>

        <h2>단어 학습</h2>
        <p>학습 상태: ${escapeHTML(currentStatus)}</p>
        <p>
            ${escapeHTML(currentWord.level)} ·
            ${currentIndex + 1} / ${studyWords.length}
        </p>

        <h3 lang="ja">${escapeHTML(currentWord.word)}</h3>

        <div id="word-answer" hidden>
            <p lang="ja">${escapeHTML(currentWord.reading)}</p>
            <p>뜻: ${escapeHTML(currentWord.meaning)}</p>
            ${currentWord.example ? `<p lang="ja">${escapeHTML(currentWord.example)}</p>` : ""}
            ${currentWord.translation ? `<p>${escapeHTML(currentWord.translation)}</p>` : ""}

            <div class="card-navigation">
                <button type="button" id="review-button">
                    다시 공부
                </button>

                <button type="button" id="know-button">
                    알아요
                </button>
            </div>
        </div>

        <button type="button" id="answer-button">
            정답 확인
        </button>

        <div class="card-navigation">
            <button type="button" id="previous-button">
                이전
            </button>

            <button type="button" id="next-button">
                다음
            </button>
        </div>
    `;

    // 만들어진 화면에서 요소 찾기
    const answerButton = document.querySelector("#answer-button");
    const wordAnswer = document.querySelector("#word-answer");
    const previousButton = document.querySelector("#previous-button");
    const nextButton = document.querySelector("#next-button");
    const reviewButton = document.querySelector("#review-button");
    const knowButton = document.querySelector("#know-button");

    // 정답 확인
    answerButton.addEventListener("click", function () {
        wordAnswer.hidden = false;
        answerButton.hidden = true;
    });

    // 첫 단어와 마지막 단어에서 이동 제한
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === studyWords.length - 1;

    // 이전 단어로 이동
    previousButton.addEventListener("click", function () {
        currentIndex--;
        showWord();
    });

    // 다음 단어로 이동
    nextButton.addEventListener("click", function () {
        currentIndex++;
        showWord();
    });

    // 다시 공부할 단어로 기록
    reviewButton.addEventListener("click", function () {
        studyStatus[currentWord.id] = "다시 공부";
        saveStudyStatus();
        showWord();
    });

    // 알고 있는 단어로 기록
    knowButton.addEventListener("click", function () {
        studyStatus[currentWord.id] = "알아요";
        saveStudyStatus();
        showWord();
    });

    const homeButton = document.querySelector("#home-button");

    homeButton.addEventListener("click", function () {
        showHome();
    });

    Learning.attachWordTools(currentWord, showWord);
} // showWord 함수 끝

// 4. 홈 화면 표시와 시작 버튼 연결
function showHome() {
    main.classList.add("is-home");
    Learning.setNavigation("home");
    main.innerHTML = homeHTML;

    // 학습 상태별 단어 수 계산
    const knownCount = words.filter(function (word) {
        return studyStatus[word.id] === "알아요";
    }).length;

    const reviewCount = words.filter(function (word) {
        return studyStatus[word.id] === "다시 공부";
    }).length;

    // 홈의 실제 학습 기록을 요약합니다.
    document.querySelector("#study-summary").innerHTML = `
        <section class="summary-section" aria-label="나의 학습 현황">
            <div class="section-heading"><div><p class="eyebrow">MY PROGRESS</p><h2>조금씩 쌓이는 나의 기록</h2></div><span>학습 상태는 이 브라우저에 저장돼요.</span></div>
            <dl class="stats-grid">
                <div><dt>전체 단어</dt><dd id="stat-all-words">${words.length}<small>개</small></dd><span>차근차근 채워갈 단어</span></div>
                <div><dt>알고 있는 단어</dt><dd id="stat-known">${knownCount}<small>개</small></dd><span>알아요로 기록한 단어</span></div>
                <div><dt>다시 공부할 단어</dt><dd id="stat-review">${reviewCount}<small>개</small></dd><span>한 번 더 만나볼 단어</span></div>
                <div><dt>등록된 한자</dt><dd>${kanjiData.length}<small>자</small></dd><span>훈독·음독과 함께 익히기</span></div>
            </dl>
        </section>
    `;

    // 홈 화면을 다시 만들었으므로 버튼도 다시 찾기
    const startButton = document.querySelector("#start-button");
    const reviewStartButton =
        document.querySelector("#review-start-button");

    // 전체 단어 학습
    startButton.addEventListener("click", function () {
        const selectedLevel =
            document.querySelector("#level-select").value;

        studyWords = words.filter(function (word) {
            return selectedLevel === "전체"
                || word.level === selectedLevel;
        });

        if (studyWords.length === 0) {
            alert("선택한 급수에 등록된 단어가 없습니다.");
            return;
        }

        currentIndex = 0;
        showWord();
    });

    // 다시 공부할 단어만 복습
    reviewStartButton.addEventListener("click", function () {
        const selectedLevel= document.querySelector("#level-select").value;

        studyWords = words.filter(function (word) {
            const matchesLevel =
                        selectedLevel === "전체"
                        || word.level === selectedLevel;
            const needsReview =
                        studyStatus[word.id] === "다시 공부";


            //선택한 급수에 해당한다. 학습 상태가 다시 공부
            return matchesLevel && needsReview;
        });

        if (studyWords.length === 0) {
            alert("선택한 급수에 복습할 단어가 없습니다.");
            return;
        }

        currentIndex = 0;
        showWord();
    });

    const quizStartButton =
        document.querySelector("#quiz-start-button");

   quizStartButton.addEventListener("click", function () {
       const selectedLevel =
           document.querySelector("#level-select").value;

       const selectedWords = words.filter(function (word) {
           return selectedLevel === "전체"
               || word.level === selectedLevel;
       });

       if (selectedWords.length === 0) {
           alert("선택한 급수에 등록된 단어가 없습니다.");
           return;
       }

       // 섞은 목록에서 최대 10개 선택
       quizWords = shuffleArray(selectedWords).slice(0, 10);

       quizIndex = 0;
       quizScore = 0;
       quizWrongWords = [];

       showQuiz();
   });
    Learning.attachHome(showHome);
} // showHome 끝

// 단어 뜻 퀴즈 한 문제 표시
// 현재 퀴즈 문제 표시
function showQuiz() {
    main.classList.remove("is-home");
    Learning.setNavigation("words");
    const questionWord = quizWords[quizIndex];

    // 중복 없는 오답 보기 만들기
    const otherMeanings = [...new Set(
        words
            .filter(function (word) {
                return word.meaning !== questionWord.meaning;
            })
            .map(function (word) {
                return word.meaning;
            })
    )];

    if (otherMeanings.length === 0) {
        alert("서로 다른 뜻의 단어가 더 필요합니다.");
        showHome();
        return;
    }

    const options = shuffleArray([
        questionWord.meaning,
        ...shuffleArray(otherMeanings).slice(0, 3)
    ]);

    main.innerHTML = `
        <h2>단어 퀴즈</h2>
        <p>${quizIndex + 1} / ${quizWords.length} 문제</p>
        <p>알맞은 뜻을 선택하세요.</p>

        <h3 lang="ja">${escapeHTML(questionWord.word)}</h3>

        <div id="quiz-options" class="card-navigation"></div>
        <p id="quiz-result" role="status"></p>
        <div id="quiz-explanation" hidden>
            <p id="quiz-reading" lang="ja"></p>
            <p id="quiz-meaning"></p>
            <p id="quiz-example" lang="ja"></p>
            <p id="quiz-translation"></p>
        </div>

        <div class="card-navigation">
            <button type="button" id="quiz-next-button" hidden>
                ${quizIndex === quizWords.length - 1
                    ? "결과 보기"
                    : "다음 문제"}
            </button>

            <button type="button" id="quiz-home-button">
                홈으로
            </button>
        </div>
    `;

    const optionsArea = document.querySelector("#quiz-options");
    const result = document.querySelector("#quiz-result");
    const nextButton = document.querySelector("#quiz-next-button");

    // 한 문제의 중복 채점 방지
    let answered = false;

    options.forEach(function (meaning) {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = meaning;
        optionsArea.appendChild(button);

        button.addEventListener("click", function () {
            if (answered) {
                return;
            }

            answered = true;

            const isCorrect = meaning === questionWord.meaning;

            if (isCorrect) {
                quizScore++;
                result.textContent = "정답입니다!";
            } else {
                result.textContent =
                    `오답입니다. 정답: ${questionWord.meaning}`;


                quizWrongWords.push(questionWord);

                studyStatus[questionWord.id] = "다시 공부";
                saveStudyStatus();
            }

            optionsArea.querySelectorAll("button")
                .forEach(function (item) {
                    item.disabled = true;
                });

            // 답을 고른 뒤 읽기·뜻·예문 표시
            document.querySelector("#quiz-reading").textContent =
                `읽기: ${questionWord.reading}`;

            document.querySelector("#quiz-meaning").textContent =
                `뜻: ${questionWord.meaning}`;

            document.querySelector("#quiz-example").textContent =
                questionWord.example;

            document.querySelector("#quiz-translation").textContent =
                questionWord.translation;

            document.querySelector("#quiz-example").hidden = !questionWord.example;
            document.querySelector("#quiz-translation").hidden = !questionWord.translation;

            document.querySelector("#quiz-explanation").hidden = false;

            nextButton.hidden = false;
        });
    });

    nextButton.addEventListener("click", function () {
        quizIndex++;

        if (quizIndex < quizWords.length) {
            showQuiz();
        } else {
            showQuizResult();
        }
    });

    document.querySelector("#quiz-home-button")
        .addEventListener("click", showHome);
}

// 모든 문제를 푼 뒤 결과 표시
function showQuizResult() {
    main.classList.remove("is-home");
    const wrongCount = quizWords.length - quizScore;
    const accuracy = Math.round(
        quizScore / quizWords.length * 100
    );

    main.innerHTML = `
        <h2>퀴즈 결과</h2>
        <p>전체 문제: ${quizWords.length}개</p>
        <p>정답: ${quizScore}개</p>
        <p>오답: ${wrongCount}개</p>
        <p>정답률: ${accuracy}%</p>
        <p>틀린 단어는 복습 대상으로 저장했습니다.</p>

        <h3>이번 퀴즈의 오답</h3>
        <ul id="quiz-wrong-list"></ul>

        <button type="button" id="retry-wrong-button">
            틀린 단어 다시 풀기
        </button>

        <button type="button" id="result-home-button">
            홈으로
        </button>
    `;
    const wrongList = document.querySelector("#quiz-wrong-list");

    if (quizWrongWords.length === 0) {
        const item = document.createElement("li");
        item.textContent = "모두 맞혔어요!";
        wrongList.appendChild(item);
    } else {
        quizWrongWords.forEach(function (word) {
            const item = document.createElement("li");

            item.textContent =
                `${word.word} (${word.reading}) — ${word.meaning}`;

            wrongList.appendChild(item);
        });
    }

     const retryButton =
            document.querySelector("#retry-wrong-button");

        retryButton.disabled = quizWrongWords.length === 0;

        retryButton.addEventListener("click", function () {
            quizWords = shuffleArray(quizWrongWords);

            quizIndex = 0;
            quizScore = 0;
            quizWrongWords = [];

            showQuiz();
        });


    document.querySelector("#result-home-button")
        .addEventListener("click", showHome);
} // showQuizResult 함수 끝

// 처음 접속했을 때 홈 화면 표시
showHome();
Learning.initNavigation(showHome);
