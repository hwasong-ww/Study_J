const grammarData = [{
    id: "grammar-speed-001",
    level: "N3",
    pattern: "〜間に",
    meaning: "~하는 사이에, ~하는 동안에",

    connection: "동사 ている형 + 間に / 명사 + の間に",

    explanation:
        "어떤 상태나 동작이 계속되는 기간 안에 다른 일이 일어나는 것을 나타냅니다.",

    examples: [
        {
            japanese: "昨日、寝ている間に地震がありました。",
            reading: "きのう、ねているあいだにじしんがありました。",
            translation: "어제 자고 있는 동안에 지진이 있었습니다."
        }
    ],

    sources: [
        {
            file: "n3_speedgrammer.pdf",
            pdfPage: 2,
            image: "assets/source/n3_speedgrammer-p002.jpg"
        },
        {
            file: "n3_grammar.pdf",
            pdfPage: 9,
            image: "assets/source/n3_grammar-p009.jpg"
        }
    ],

    searchTerms: ["〜間に", "〜あいだに"]
},{
    id: "grammar-speed-002",
    level: "N3",
    pattern: "～以上 / ～以下 / ～以内 / ～以外",
    meaning: "~이상 / ~이하 / ~이내 / ~이외",
    connection: "수량 + 以上・以下・以内 / 명사 + 以外 / 동사 보통형 + 以上",
    explanation: "수량 뒤에서 以上과 以下는 기준값을 포함하고, 以内는 정해진 한도 안을 뜻해요. 以外는 앞에 나온 대상을 제외할 때 써요. 아래 예문에서 以上은 이미 성립한 상황을 근거로 뒤의 결론을 이끄는 ‘~한 이상’이라는 뜻이에요.",
    sources: [
        {
            file: "n3_speedgrammer.pdf",
            pdfPage: 3,
            image: "assets/source/n3_speedgrammer-p003.jpg",
            kind: "文法・例文"
        }
    ],
    examples: [
        {
            japanese: "本体がこわれてしまっている以上、どうすることもできません。",
            reading: "ほんたいがこわれてしまっているいじょう、どうすることもできません。",
            translation: "본체가 고장 나 버린 이상, 어떻게 할 수도 없습니다."
        }
    ],
    reviewStatus: "PDF 3쪽 예문 확인"
},{
    id: "grammar-speed-003",
    level: "N3",
    pattern: "～一方(で)",
    meaning: "~하는 한편",
    connection: "동사 보통형 + 一方（で）",
    explanation: "두 가지 측면을 함께 제시해요. 예문에서는 한 사람이 배우로도, 감독으로도 활약한다는 뜻이에요.",
    sources: [
        { file: "n3_speedgrammer.pdf", pdfPage: 4, image: "assets/source/n3_speedgrammer-p004.jpg", kind: "文法・例文" }
    ],
    examples: [{
        japanese: "彼は俳優として活躍する一方、監督としても高い評価を受けている。",
        reading: "かれははいゆうとしてかつやくするいっぽう、かんとくとしてもたかいひょうかをうけている。",
        translation: "그는 배우로서 활약하는 한편, 감독으로서도 높은 평가를 받고 있다."
    }],
    reviewStatus: "스피드 문법 PDF 예문 확인"
},
    {
        id: "grammar-speed-004",
        level: "N3",
        pattern: "～うちに/～ないうちに",
        meaning: "~하는 동안에, ~하기 전에",
        connection: "동사 사전형・ている형・ない형 + うちに / 명사 + のうちに",
        explanation: "어떤 상태가 이어지는 동안을 나타내요. 동사의 ない형 뒤에 붙으면 어떤 일이 일어나기 전이라는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 5, image: "assets/source/n3_speedgrammer-p005.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 10, image: "assets/source/n3_grammar-p010.jpg", kind: "필수 문법·예문" }
        ],
        examples: [{
            japanese: "パパが帰ってこないうちに全部食べちゃおうよ。",
            reading: "ぱぱがかえってこないうちにぜんぶたべちゃおうよ。",
            translation: "아빠가 돌아오기 전에 전부 먹어 버리자."
        }],
        reviewStatus: "스피드 문법 PDF 예문 확인",
        searchTerms: ["～うちに", "～ないうちに"]
    },
    {
        id: "grammar-speed-005",
        level: "N3",
        pattern: "～(よ)うと思う",
        meaning: "~하려고 생각하다",
        connection: "동사 의지형 + と思う / と思っている",
        explanation: "앞으로 무엇을 할 생각인지 말할 때 써요. 예문에서는 내년에 일본에 갈 계획을 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 6, image: "assets/source/n3_speedgrammer-p006.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "来年日本に行こうと思っています。",
            reading: "らいねんにほんにいこうとおもっています。",
            translation: "내년에 일본에 가려고 생각하고 있습니다."
        }],
        reviewStatus: "스피드 문법 PDF 예문 확인"
    },
    {
        id: "grammar-speed-006",
        level: "N3",
        pattern: "～(よ)うとする",
        meaning: "~하려고 하다",
        connection: "동사 의지형 + とする",
        explanation: "어떤 행동을 시도하거나 막 하려는 상황을 나타내요. 예문에서는 병뚜껑을 열려고 시도했어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 7, image: "assets/source/n3_speedgrammer-p007.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "びんのふたを開けようとしたが、固くて開けられなかった。",
            reading: "びんのふたをあけようとしたが、かたくてあけられなかった。",
            translation: "병뚜껑을 열려고 했지만, 너무 꽉 닫혀 있어서 열 수 없었다."
        }],
        reviewStatus: "스피드 문법 PDF 예문 확인"
    },
    {
        id: "grammar-speed-007",
        level: "N3",
        pattern: "～おかげで/～おかげだ",
        meaning: "~덕분에/~덕분이다",
        connection: "동사・い형용사 보통형 / な형용사 + な / 명사 + の 뒤에 おかげで 또는 おかげだ",
        explanation: "주로 좋은 결과가 생긴 원인을 말해요. おかげで 뒤에는 결과가 오고, おかげだ로 문장을 끝낼 수 있어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 8, image: "assets/source/n3_speedgrammer-p008.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }
        ],
        examples: [{
            japanese: "一生懸命勉強したおかげで、成績が上がりました。",
            reading: "いっしょうけんめいべんきょうしたおかげで、せいせきがあがりました。",
            translation: "열심히 공부한 덕분에 성적이 올랐습니다."
        }],
        reviewStatus: "스피드 문법 PDF 예문 확인",
        searchTerms: ["～おかげ(で)"]
    },
    {
        id: "grammar-speed-008",
        level: "N3",
        pattern: "～終わる",
        meaning: "다 ~하다",
        connection: "동사 ます형에서 ます를 뺀 형태 + 終わる",
        explanation: "어떤 행동을 끝까지 마친다는 뜻이에요. 読み終わる [よみおわる: 요미오와루 / 다 읽다]처럼 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 9, image: "assets/source/n3_speedgrammer-p009.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }
        ],
        examples: [{
            japanese: "その新聞はもう読み終わりましたか。",
            reading: "そのしんぶんはもうよみおわりましたか。",
            translation: "그 신문은 벌써 다 읽었습니까?"
        }],
        reviewStatus: "스피드 문법 PDF 예문 확인",
        searchTerms: ["～終わる"]
    },
    {
        id: "grammar-speed-009",
        level: "N3",
        pattern: "～がする",
        meaning: "소리·냄새·맛이 나다, 느낌이 들다",
        connection: "감각이나 느낌을 나타내는 명사 + がする",
        explanation: "소리나 냄새, 맛이 느껴지거나 어떤 느낌이 들 때 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 10, image: "assets/source/n3_speedgrammer-p010.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "この辺りは夜遅くまでバイクの音がします。",
            reading: "このあたりはよるおそくまでばいくのおとがします。",
            translation: "이 부근은 밤늦게까지 오토바이 소리가 납니다."
        }],
        reviewStatus: "스피드 문법 PDF 예문 확인"
    },
    {
        id: "grammar-speed-010",
        level: "N3",
        pattern: "～がっている",
        meaning: "~하게 여기고 있다, ~워 하고 있다",
        connection: "감정을 나타내는 い형용사에서 い를 뺀 형태 또는 일부 な형용사의 어간 + がっている",
        explanation: "다른 사람이 행동이나 표정으로 드러내는 감정이나 반응을 표현해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 11, image: "assets/source/n3_speedgrammer-p011.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "その話をしたら山田さんは不思議がっていた。",
            reading: "そのはなしをしたらやまださんはふしぎがっていた。",
            translation: "그 이야기를 했더니 야마다 씨는 이상하게 여기고 있었다."
        }],
        reviewStatus: "스피드 문법 PDF 예문 확인"
    },
    {
        id: "grammar-speed-011",
        level: "N3",
        pattern: "～かというと/～かといえば",
        meaning: "~하는가 하면, ~인가 하면",
        connection: "의문사가 들어간 절 + かというと / かといえば",
        explanation: "질문을 먼저 꺼내고 이어서 답이나 이유를 설명할 때 써요. 예문에서는 왜 일본에 왔는지 설명해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 12, image: "assets/source/n3_speedgrammer-p012.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "なぜ日本に来たかというと、柔道に興味があったからです。",
            reading: "なぜにほんにきたかというと、じゅうどうにきょうみがあったからです。",
            translation: "왜 일본에 왔는가 하면, 유도에 흥미가 있었기 때문입니다."
        }],
        reviewStatus: "스피드 문법 PDF 예문 확인"
    },
    {
        id: "grammar-speed-012",
        level: "N3",
        pattern: "必ずしも～ない",
        meaning: "반드시 ~인 것은 아니다",
        connection: "必ずしも + 부정 표현",
        explanation: "모든 경우에 해당한다고 단정할 수 없을 때 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 13, image: "assets/source/n3_speedgrammer-p013.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "サッカーが好きな人が必ずしも上手だというわけではない。",
            reading: "さっかーがすきなひとがかならずしもじょうずだというわけではない。",
            translation: "축구를 좋아하는 사람이 반드시 축구를 잘하는 것은 아니다."
        }],
        reviewStatus: "스피드 문법 PDF 예문 확인"
    },{
        id: "grammar-speed-013",
        level: "N3",
        pattern: "～かもしれない",
        meaning: "~지도 모른다",
        connection: "동사·い형용사 보통형 + かもしれない / 명사·な형용사의 현재 긍정형은 だ를 빼고 붙임",
        explanation: "확실하지 않은 가능성을 말할 때 써요. 과거에 일어난 일도 추측할 수 있어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 14, image: "assets/source/n3_speedgrammer-p014.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 6, image: "assets/source/n3_grammar-p006.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～かもしれない"],
        examples: [{
            japanese: "石田さんはその時まだ家に着いていなかったかもしれない。",
            reading: "いしださんはそのときまだいえについていなかったかもしれない。",
            translation: "이시다 씨는 그때 아직 집에 도착하지 않았을지도 모른다."
        }]
    },
    {
        id: "grammar-speed-014",
        level: "N3",
        pattern: "～くなる",
        meaning: "~해지다",
        connection: "い형용사에서 마지막 い를 빼고 + くなる",
        explanation: "상태가 바뀐다는 뜻이에요. おかしくなる [おかしくなる: 오카시쿠나루 / 이상해지다]처럼 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 15, image: "assets/source/n3_speedgrammer-p015.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "こんなにうるさい音楽を聞いていると頭がおかしくなる。",
            reading: "こんなにうるさいおんがくをきいているとあたまがおかしくなる。",
            translation: "이렇게 시끄러운 음악을 듣고 있으면 머리가 이상해진다."
        }]
    },
    {
        id: "grammar-speed-015",
        level: "N3",
        pattern: "～くらい/～くらいだ",
        meaning: "~정도, ~정도이다",
        connection: "수량 표현이나 동사 보통형 뒤에 くらい 또는 ぐらい",
        explanation: "대략적인 양이나 정도를 나타내요. 예문은 걸을 수 없을 만큼 바람이 강했다는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 16, image: "assets/source/n3_speedgrammer-p016.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "立って歩けないぐらいの風が吹いていた。",
            reading: "たってあるけないぐらいのかぜがふいていた。",
            translation: "서서 걸을 수 없을 정도로 바람이 불고 있었다."
        }]
    },
    {
        id: "grammar-speed-016",
        level: "N3",
        pattern: "～こと",
        meaning: "~일, ~것",
        connection: "동사 보통형 + こと / 명사 + のこと",
        explanation: "동사 뒤에서는 행동이나 일을 명사처럼 나타내요. 사람을 가리키는 말 뒤에 のこと를 붙이면 그 사람에 관한 일을 말할 수 있어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 17, image: "assets/source/n3_speedgrammer-p017.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 5, image: "assets/source/n3_grammar-p005.jpg", kind: "필수 문법·예문" },
            { file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～こと", "こと"],
        examples: [{
            japanese: "アメリカに留学している娘のことが心配です。",
            reading: "あめりかにりゅうがくしているむすめのことがしんぱいです。",
            translation: "미국에 유학 중인 딸이 걱정됩니다."
        }]
    },
    {
        id: "grammar-speed-017",
        level: "N3",
        pattern: "～ことか",
        meaning: "얼마나 ~한지, 얼마나 ~했던가",
        connection: "どれほど・どんなに 등 + 동사·い형용사 보통형 또는 な형용사 + な + ことか",
        explanation: "감정이나 정도를 강조하는 감탄 표현이에요. 예문에서는 얼마나 지루한지 강조해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 18, image: "assets/source/n3_speedgrammer-p018.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "つまらない話を２時間も聞かされる身にもなってください。どれほど退屈なことか。",
            reading: "つまらないはなしをにじかんもきかされるみにもなってください。どれほどたいくつなことか。",
            translation: "재미없는 이야기를 두 시간이나 들어야 하는 처지를 생각해 보세요. 얼마나 지루한지요!"
        }]
    },
    {
        id: "grammar-speed-018",
        level: "N3",
        pattern: "～ことから",
        meaning: "~라는 점에서, ~을 근거로",
        connection: "동사·い형용사 보통형 + ことから",
        explanation: "어떤 사실을 판단이나 추론의 근거로 제시할 때 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 19, image: "assets/source/n3_speedgrammer-p019.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "現場に争った形跡がないことから、その殺人は顔見知りの犯行と推定された。",
            reading: "げんばにあらそったけいせきがないことから、そのさつじんはかおみしりのはんこうとすいていされた。",
            translation: "현장에 다툰 흔적이 없다는 점에서, 그 살인 사건은 면식범의 범행으로 추정되었다."
        }]
    },
    {
        id: "grammar-speed-019",
        level: "N3",
        pattern: "～ことができる",
        meaning: "~할 수 있다",
        connection: "동사 사전형 + ことができる",
        explanation: "어떤 행동을 할 능력이 있거나 상황상 그 행동이 가능할 때 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 20, image: "assets/source/n3_speedgrammer-p020.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "この会議室は予約した人だけが利用することができます。",
            reading: "このかいぎしつはよやくしたひとだけがりようすることができます。",
            translation: "이 회의실은 예약한 사람만 이용할 수 있습니다."
        }]
    },
    {
        id: "grammar-speed-020",
        level: "N3",
        pattern: "可能形",
        meaning: "가능형, ~할 수 있다",
        connection: "5단 동사는 끝 음을 え단으로 바꾸고 る를 붙임 / 1단 동사는 끝 る를 빼고 られる를 붙임 / する → できる, 来る → 来られる",
        explanation: "동사의 형태를 바꿔 가능 여부를 표현해요. やめられる [やめられる: 야메라레루 / 그만둘 수 있다]의 부정형은 やめられない예요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 21, image: "assets/source/n3_speedgrammer-p021.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "タバコはやめられたが、お酒はやめられない。",
            reading: "たばこはやめられたが、おさけはやめられない。",
            translation: "담배는 끊을 수 있었지만, 술은 끊을 수 없다."
        }]
    },
    {
        id: "grammar-speed-021",
        level: "N3",
        pattern: "～ことで",
        meaning: "~해서, ~로 인해",
        connection: "동사 사전형·た형 + ことで",
        explanation: "어떤 행동이나 경험이 뒤의 결과를 가져왔음을 나타내요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 22, image: "assets/source/n3_speedgrammer-p022.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "留学したことで、異なる文化に興味を持つようになった。",
            reading: "りゅうがくしたことで、ことなるぶんかにきょうみをもつようになった。",
            translation: "유학을 하면서 다른 문화에 관심을 갖게 되었다."
        }]
    },
    {
        id: "grammar-speed-022",
        level: "N3",
        pattern: "～ことにする",
        meaning: "~하기로 하다",
        connection: "동사 사전형·ない형 + ことにする",
        explanation: "자신이 어떤 행동을 하거나 하지 않기로 결정할 때 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 23, image: "assets/source/n3_speedgrammer-p023.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ことにする"],
        examples: [{
            japanese: "どうしようか考えましたが、パーティーに出席することにしました。",
            reading: "どうしようかかんがえましたが、ぱーてぃーにしゅっせきすることにしました。",
            translation: "어떻게 할까 고민했지만, 파티에 참석하기로 했습니다."
        }]
    },{
        id: "grammar-speed-023",
        level: "N3",
        pattern: "～ことになる/～ことになっている",
        meaning: "~하게 되다, ~하기로 되어 있다",
        connection: "동사 사전형·ない형 + ことになる / ことになっている",
        explanation: "ことになる는 결정이나 상황의 결과를 말해요. ことになっている는 이미 정해진 일정이나 규칙을 나타내요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 24, image: "assets/source/n3_speedgrammer-p024.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ことになる", "～ことになっている"],
        examples: [{
            japanese: "日本では自動車は左側を走ることになっている。",
            reading: "にほんではじどうしゃはひだりがわをはしることになっている。",
            translation: "일본에서는 자동차가 왼쪽으로 달리게 되어 있다."
        }]
    },
    {
        id: "grammar-speed-024",
        level: "N3",
        pattern: "～し",
        meaning: "~하고, ~하니까",
        connection: "보통형 + し / 명사·な형용사의 현재 긍정형은 だし",
        explanation: "특징이나 이유를 나열할 때 써요. 예문에서는 집이 좁고 불편하다는 두 가지 이유를 들어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 25, image: "assets/source/n3_speedgrammer-p025.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 11, image: "assets/source/n3_grammar-p011.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～し"],
        examples: [{
            japanese: "この家は狭いし、不便だし、もっといいところに住みたい。",
            reading: "このいえはせまいし、ふべんだし、もっといいところにすみたい。",
            translation: "이 집은 좁고 불편하니까 좀 더 좋은 곳에 살고 싶다."
        }]
    },
    {
        id: "grammar-speed-025",
        level: "N3",
        pattern: "～しか～ない",
        meaning: "~밖에 ~않다",
        connection: "명사·수량 표현 또는 조사가 붙은 표현 + しか + 부정 표현",
        explanation: "범위가 거기까지라는 뜻이에요. 예문에서는 우체국이 5시까지만 열려 있다고 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 26, image: "assets/source/n3_speedgrammer-p026.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "郵便局は５時までしか開いていません。",
            reading: "ゆうびんきょくはごじまでしかあいていません。",
            translation: "우체국은 5시까지만 열려 있습니다."
        }]
    },
    {
        id: "grammar-speed-026",
        level: "N3",
        pattern: "～すぎる",
        meaning: "너무 ~하다, 지나치게 ~하다",
        connection: "동사 ます형에서 ます를 뺀 형태 / い형용사에서 い를 뺀 형태 / な형용사 어간 + すぎる",
        explanation: "행동이나 상태가 적당한 정도를 넘었을 때 써요. 예문에서는 차가 너무 뜨거워서 마실 수 없어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 27, image: "assets/source/n3_speedgrammer-p027.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～過ぎる"],
        examples: [{
            japanese: "このお茶は熱すぎて飲めない。",
            reading: "このおちゃはあつすぎてのめない。",
            translation: "이 차는 너무 뜨거워서 마실 수 없다."
        }]
    },
    {
        id: "grammar-speed-027",
        level: "N3",
        pattern: "～ずに/～ないで",
        meaning: "~하지 않고",
        connection: "동사 ない형 + で / ない형에서 ない를 빼고 + ずに. する는 せずに",
        explanation: "앞의 행동을 하지 않은 채 뒤의 행동을 했다는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 28, image: "assets/source/n3_speedgrammer-p028.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ないで", "～ずに"],
        examples: [{
            japanese: "勉強せずに、テストを受けた。",
            reading: "べんきょうせずに、てすとをうけた。",
            translation: "공부하지 않고 시험을 봤다."
        }]
    },
    {
        id: "grammar-speed-028",
        level: "N3",
        pattern: "～せいか/～せいで",
        meaning: "~탓인지, ~탓으로",
        connection: "동사·い형용사 보통형 / な형용사 + な / 명사 + の 뒤에 せいか 또는 せいで",
        explanation: "せいで는 주로 좋지 않은 결과의 원인을 나타내요. せいか는 원인이 확실하지 않을 때 써요. 예문의 気のせいか [きのせいか: 키노세이카 / 기분 탓인지]는 그렇게 느꼈을 수도 있다는 말이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 29, image: "assets/source/n3_speedgrammer-p029.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～せいか"],
        examples: [{
            japanese: "最近あまり見かけなかったが、彼女は気のせいかやせたようだ。",
            reading: "さいきんあまりみかけなかったが、かのじょはきのせいかやせたようだ。",
            translation: "최근에 별로 보지 못했지만, 기분 탓인지 그녀가 살이 빠진 것 같다."
        }]
    },
    {
        id: "grammar-speed-029",
        level: "N3",
        pattern: "～そうだ",
        meaning: "~한 듯하다, ~라고 한다",
        connection: "양태는 동사 ます형에서 ます를 뺀 형태, い형용사에서 い를 뺀 형태, 또는 な형용사 어간 + そうだ / 전달은 보통형 + そうだ",
        explanation: "겉으로 보이는 상황으로 판단할 때와 들은 내용을 전달할 때 모두 써요. 예문의 降りそう [ふりそう: 후리소오 / 내릴 것 같다]는 하늘이 어두워진 걸 보고 한 판단이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 31, image: "assets/source/n3_speedgrammer-p031.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 6, image: "assets/source/n3_grammar-p006.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～そうだ"],
        examples: [{
            japanese: "暗くなってきましたよ。もうすぐ、雨が降りそうですね。",
            reading: "くらくなってきましたよ。もうすぐ、あめがふりそうですね。",
            translation: "어두워졌어요. 이제 곧 비가 올 것 같네요."
        }]
    },
    {
        id: "grammar-speed-030",
        level: "N3",
        pattern: "～そうもない/～そうに(も)ない",
        meaning: "~할 것 같지도 않다",
        connection: "동사 ます형에서 ます를 뺀 형태 + そうもない / そうにない / そうにもない",
        explanation: "현재 상황을 봤을 때 어떤 일이 이루어질 가능성이 낮다고 판단할 때 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 32, image: "assets/source/n3_speedgrammer-p032.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "原稿のしめきりまであと１週間では、とても間に合いそうもない。",
            reading: "げんこうのしめきりまであといっしゅうかんでは、とてもまにあいそうもない。",
            translation: "원고 마감까지 일주일밖에 남지 않아 도저히 제때 맞출 수 있을 것 같지 않다."
        }]
    },
    {
        id: "grammar-speed-031",
        level: "N3",
        pattern: "～だけで(は)なく/～ばかりで(は)なく/～ばかりか/～に限らず",
        meaning: "~뿐만 아니라",
        connection: "명사 뒤에 네 표현을 모두 쓸 수 있어요. 동사 보통형 뒤에는 だけで(は)なく, ばかりで(は)なく, ばかりか를 붙일 수 있어요.",
        explanation: "앞에 든 대상이나 범위에 더해 다른 것도 해당한다고 말해요. 예문의 中年に限らず [ちゅうねんにかぎらず: 추우넨니 카기라즈 / 중년층에 한정하지 않고]는 범위를 중년층 밖으로 넓혀요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 33, image: "assets/source/n3_speedgrammer-p033.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 12, image: "assets/source/n3_grammar-p012.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～だけで(は)なく"],
        examples: [{
            japanese: "中年に限らず、肥満の人は糖尿病にかかる危険がある。",
            reading: "ちゅうねんにかぎらず、ひまんのひとはとうにょうびょうにかかるきけんがある。",
            translation: "중년층에 한정되지 않고, 비만인 사람은 당뇨병에 걸릴 위험이 있다."
        }]
    },
    {
        id: "grammar-speed-032",
        level: "N3",
        pattern: "～たことがある",
        meaning: "~한 적이 있다",
        connection: "동사 た형 + ことがある",
        explanation: "과거에 해 본 경험을 말해요. 경험이 없으면 ～たことがない를 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 34, image: "assets/source/n3_speedgrammer-p034.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～たことがある"],
        examples: [{
            japanese: "学生のころ、一時、家庭教師のアルバイトをしたことがある。",
            reading: "がくせいのころ、いちじ、かていきょうしのあるばいとをしたことがある。",
            translation: "학생 시절에 한때 가정교사 아르바이트를 한 적이 있다."
        }]
    },{
        id: "grammar-speed-033",
        level: "N3",
        pattern: "～だって",
        meaning: "~도, ~일지라도, ~래",
        connection: "명사·의문사 + だって / 들은 내용을 전할 때는 인용할 문장 + って",
        explanation: "예문의 だれだって [だれだって: 다레닷테 / 누구라도]는 누구에게나 해당한다는 뜻이에요. 다른 사람의 말을 전할 때는 명사나 な형용사의 だ 뒤에 인용 조사 って가 붙어 だって가 되기도 해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 35, image: "assets/source/n3_speedgrammer-p035.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "あの二人が結婚したと聞けば、だれだってびっくりするよ。",
            reading: "あのふたりがけっこんしたときけば、だれだってびっくりするよ。",
            translation: "그 두 사람이 결혼했다고 들으면 누구라도 깜짝 놀랄 거야."
        }]
    },
    {
        id: "grammar-speed-034",
        level: "N3",
        pattern: "～たところだ",
        meaning: "막 ~한 참이다",
        connection: "동사 た형 + ところだ",
        explanation: "어떤 행동이 방금 끝났다는 뜻이에요. 예문에서는 여행 경비를 방금 다 모았다고 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 36, image: "assets/source/n3_speedgrammer-p036.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～たところだ"],
        examples: [{
            japanese: "みんなから旅行のお金を集め終わったところです。",
            reading: "みんなからりょこうのおかねをあつめおわったところです。",
            translation: "모두에게서 여행 경비를 막 다 모은 참입니다."
        }]
    },
    {
        id: "grammar-speed-035",
        level: "N3",
        pattern: "～たばかり",
        meaning: "~한 지 얼마 안 됐다, 막 ~했다",
        connection: "동사 た형 + ばかり",
        explanation: "말하는 사람이 어떤 일이 일어난 지 얼마 안 됐다고 느낄 때 써요. 예문에서는 수술 후 일하기엔 아직 이르다고 보는 거예요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 37, image: "assets/source/n3_speedgrammer-p037.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "手術したばかりなのに、もう働くなんてとんでもない。",
            reading: "しゅじゅつしたばかりなのに、もうはたらくなんてとんでもない。",
            translation: "수술한 지 얼마 안 됐는데 벌써 일을 하다니 당치도 않다."
        }]
    },
    {
        id: "grammar-speed-036",
        level: "N3",
        pattern: "～たび(に)",
        meaning: "~할 때마다",
        connection: "동사 사전형 + たび(に) / 명사 + のたび(に)",
        explanation: "같은 일이 반복될 때 그때마다 다른 일도 일어난다는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 38, image: "assets/source/n3_speedgrammer-p038.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～たびに"],
        examples: [{
            japanese: "このカードは使うたびにポイントがたまる。",
            reading: "このかーどはつかうたびにぽいんとがたまる。",
            translation: "이 카드는 사용할 때마다 포인트가 쌓인다."
        }]
    },
    {
        id: "grammar-speed-037",
        level: "N3",
        pattern: "～たまま/～まま",
        meaning: "~한 채로, ~대로",
        connection: "동사 た형·ない형 + まま / 명사 + のまま",
        explanation: "어떤 상태를 그대로 유지한다는 뜻이에요. 예문에서는 문을 열어 둔 상태를 유지해 달라고 부탁해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 39, image: "assets/source/n3_speedgrammer-p039.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～たまま"],
        examples: [{
            japanese: "ドアを開けたままにしておいてください。",
            reading: "どあをあけたままにしておいてください。",
            translation: "문은 열어 둔 채로 놔 주세요."
        }]
    },
    {
        id: "grammar-speed-038",
        level: "N3",
        pattern: "～ため(に)",
        meaning: "~하기 위해서, ~때문에",
        connection: "목적은 주로 동사 사전형 + ために / 원인은 동사 보통형 + ため(に) / 명사는 のため(に)",
        explanation: "무엇을 하려는지 목적을 말하거나, 어떤 결과가 생긴 원인을 설명할 때 써요. 예문에서는 일본 회사에서 일하는 것이 일본어를 공부하는 목적이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 40, image: "assets/source/n3_speedgrammer-p040.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ため(に)"],
        examples: [{
            japanese: "日本の会社で働くために、日本語を勉強しています。",
            reading: "にほんのかいしゃではたらくために、にほんごをべんきょうしています。",
            translation: "일본 회사에서 일하기 위해 일본어를 공부하고 있습니다."
        }]
    },
    {
        id: "grammar-speed-039",
        level: "N3",
        pattern: "～だろう",
        meaning: "~일 것이다, ~할 것이다",
        connection: "보통형 + だろう / 명사·な형용사의 현재 긍정형은 だ를 빼고 붙임",
        explanation: "말하는 사람의 추측이나 예상을 나타내요. 예문처럼 동사 ない형 뒤에도 붙일 수 있어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 41, image: "assets/source/n3_speedgrammer-p041.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "この敗戦の悔しさは決して忘れないだろう。",
            reading: "このはいせんのくやしさはけっしてわすれないだろう。",
            translation: "이번 패배의 분함은 결코 잊지 않을 것이다."
        }]
    },
    {
        id: "grammar-speed-040",
        level: "N3",
        pattern: "～だろうと思う",
        meaning: "~할 것으로 생각하다",
        connection: "～だろう + と思う",
        explanation: "자신이 예상하는 내용을 말할 때 써요. 예문에서는 세금이 오른 뒤 가계 사정이 어려워질 것으로 예상해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 42, image: "assets/source/n3_speedgrammer-p042.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 6, image: "assets/source/n3_grammar-p006.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～だろうと思う"],
        examples: [{
            japanese: "税金が上がり、これから家計が厳しくなるだろうと思う。",
            reading: "ぜいきんがあがり、これからかけいがきびしくなるだろうとおもう。",
            translation: "세금이 올라 앞으로 가계 사정이 어려워질 것으로 생각한다."
        }]
    },
    {
        id: "grammar-speed-041",
        level: "N3",
        pattern: "～って",
        meaning: "~라고 하는, ~라고, ~란",
        connection: "인용할 말 + って / 화제로 꺼낼 말 + って",
        explanation: "일상 대화에서 말을 인용하거나 화제를 꺼낼 때 써요. 예문의 行こうって [いこうって: 이코옷테 / 가자고]는 상대가 한 제안을 인용한 표현이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 43, image: "assets/source/n3_speedgrammer-p043.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 12, image: "assets/source/n3_grammar-p012.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～って"],
        examples: [{
            japanese: "彼女に映画に行こうって誘われた。",
            reading: "かのじょにえいがにいこうってさそわれた。",
            translation: "그녀가 영화를 보러 가자고 했다."
        }]
    },
    {
        id: "grammar-speed-042",
        level: "N3",
        pattern: "～つもりだ",
        meaning: "~할 생각이다, ~할 작정이다",
        connection: "동사 사전형·ない형 + つもりだ",
        explanation: "어떤 일을 할 생각인지 말할 때 써요. 동사 ない형에 붙이면 하지 않을 생각이라는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 44, image: "assets/source/n3_speedgrammer-p044.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～つもりだ"],
        examples: [
            {
                japanese: "今度の休暇はどうするつもりですか。",
                reading: "こんどのきゅうかはどうするつもりですか。",
                translation: "이번 휴가에는 어떻게 할 생각입니까?"
            },
            {
                japanese: "インドを旅行するつもりです。",
                reading: "いんどをりょこうするつもりです。",
                translation: "인도를 여행할 생각입니다."
            }
        ]
    },{
        id: "grammar-speed-043",
        level: "N3",
        pattern: "～てある",
        meaning: "~해져 있다, ~해 놓았다",
        connection: "타동사 て형 + ある",
        explanation: "누군가 의도적으로 한 행동의 결과가 남아 있을 때 써요. 예문에서는 누군가 방을 잠가 둬서 지금도 잠겨 있어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 45, image: "assets/source/n3_speedgrammer-p045.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～てある"],
        examples: [{
            japanese: "部屋にはかぎがかけてあるからだれも入れない。",
            reading: "へやにはかぎがかけてあるからだれもはいれない。",
            translation: "방이 잠겨 있어서 아무도 들어갈 수 없다."
        }]
    },
    {
        id: "grammar-speed-044",
        level: "N3",
        pattern: "～ている",
        meaning: "~하고 있다, ~해져 있다",
        connection: "동사 て형 + いる",
        explanation: "동사와 문맥에 따라 진행 중인 행동, 반복되는 습관, 변화의 결과로 남은 상태를 나타내요. 예문에서는 역 주변이 바뀐 상태를 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 46, image: "assets/source/n3_speedgrammer-p046.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ている"],
        examples: [{
            japanese: "駅の周りがすっかり変わっているのを見て驚いた。",
            reading: "えきのまわりがすっかりかわっているのをみておどろいた。",
            translation: "역 주변이 완전히 바뀌어 있는 것을 보고 놀랐다."
        }]
    },
    {
        id: "grammar-speed-045",
        level: "N3",
        pattern: "～でいい",
        meaning: "~로 충분하다, ~라도 괜찮다",
        connection: "명사 또는 だけ가 붙은 표현 + でいい",
        explanation: "제시한 선택이나 조건으로 충분하다고 말할 때 써요. 예문에서는 햄만 있으면 된다고 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 47, image: "assets/source/n3_speedgrammer-p047.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "ハムだけでいいです。たまごは要りません。",
            reading: "はむだけでいいです。たまごはいりません。",
            translation: "햄만 있으면 됩니다. 달걀은 필요 없어요."
        }]
    },
    {
        id: "grammar-speed-046",
        level: "N3",
        pattern: "～ておく",
        meaning: "~해 놓다, ~해 두다",
        connection: "동사 て형 + おく",
        explanation: "나중을 위해 미리 행동하거나 어떤 상태로 두는 것을 나타내요. 예문에서는 수업 전에 미리 예습하는 것이 중요하다고 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 48, image: "assets/source/n3_speedgrammer-p048.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ておく"],
        examples: [{
            japanese: "授業の前に予習しておくことが大事です。",
            reading: "じゅぎょうのまえによしゅうしておくことがだいじです。",
            translation: "수업 전에 예습해 두는 것이 중요합니다."
        }]
    },
    {
        id: "grammar-speed-047",
        level: "N3",
        pattern: "～てから",
        meaning: "~하고 나서, ~한 뒤",
        connection: "동사 て형 + から",
        explanation: "앞의 행동이 끝난 뒤에 다음 행동이 일어났다는 순서를 나타내요. 어떤 상태가 시작된 시점을 나타낼 때도 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 49, image: "assets/source/n3_speedgrammer-p049.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "仕事が終わってからデパートに行った。",
            reading: "しごとがおわってからでぱーとにいった。",
            translation: "일이 끝나고 나서 백화점에 갔다."
        }]
    },
    {
        id: "grammar-speed-048",
        level: "N3",
        pattern: "～てくる",
        meaning: "~하고 오다, ~해지다, ~하기 시작하다",
        connection: "동사 て형 + くる",
        explanation: "어떤 행동을 하고 돌아오거나, 변화가 지금까지 이어져 왔음을 나타내요. 예문에서는 낮의 길이가 점점 짧아진 변화를 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 50, image: "assets/source/n3_speedgrammer-p050.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～てくる"],
        examples: [{
            japanese: "日が短くなってきましたね。５時にはもう暗いですよ。",
            reading: "ひがみじかくなってきましたね。ごじにはもうくらいですよ。",
            translation: "낮이 짧아졌네요. 다섯 시면 벌써 어두워요."
        }]
    },
    {
        id: "grammar-speed-049",
        level: "N3",
        pattern: "～てしまう",
        meaning: "~해 버리다, ~하고 말다",
        connection: "동사 て형 + しまう / 회화에서는 てしまう → ちゃう, でしまう → じゃう",
        explanation: "행동을 끝까지 마치거나 뜻하지 않은 일이 일어났을 때 써요. 예문의 なっちゃった [なっちゃった: 낫챳타 / 되어 버렸다]는 なってしまった를 줄인 말이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 51, image: "assets/source/n3_speedgrammer-p051.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～てしまう"],
        examples: [{
            japanese: "困っちゃったなあ。自動車が動かなくなっちゃった。",
            reading: "こまっちゃったなあ。じどうしゃがうごかなくなっちゃった。",
            translation: "곤란하네. 자동차가 움직이지 않게 돼 버렸어."
        }]
    },
    {
        id: "grammar-speed-050",
        level: "N3",
        pattern: "～てほしい",
        meaning: "~해 주었으면 한다",
        connection: "(사람 + に) + 동사 て형 + ほしい",
        explanation: "다른 사람이 어떤 행동을 해 주기를 바랄 때 써요. 예문에서는 정치인이 대중의 목소리에 더 귀 기울이기를 바라요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 52, image: "assets/source/n3_speedgrammer-p052.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～てほしい"],
        examples: [{
            japanese: "政治家は大衆の声をもっと聞いてほしい。",
            reading: "せいじかはたいしゅうのこえをもっときいてほしい。",
            translation: "정치인들이 대중의 목소리를 좀 더 들어 주었으면 한다."
        }]
    },
    {
        id: "grammar-speed-051",
        level: "N3",
        pattern: "～てみる",
        meaning: "시험 삼아 ~해 보다",
        connection: "동사 て형 + みる",
        explanation: "결과가 어떨지 알아보기 위해 어떤 행동을 해 볼 때 써요. 예문은 먼저 말을 건네고 상대의 반응을 살펴보라는 제안이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 53, image: "assets/source/n3_speedgrammer-p053.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～てみる"],
        examples: [{
            japanese: "彼女に言いたいことがあるならとりあえず言って、反応を見てみたら？",
            reading: "かのじょにいいたいことがあるならとりあえずいって、はんのうをみてみたら？",
            translation: "그녀에게 하고 싶은 말이 있다면 일단 말하고, 반응을 살펴보는 건 어때?"
        }]
    },
    {
        id: "grammar-speed-052",
        level: "N3",
        pattern: "～ても",
        meaning: "~하더라도, ~해도, ~했지만",
        connection: "동사 て형 + も / い형용사 어간 + くても / な형용사 어간·명사 + でも",
        explanation: "앞의 조건이 성립해도 뒤의 결과나 판단이 달라지지 않는다는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 54, image: "assets/source/n3_speedgrammer-p054.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "この急カーブではいつ事故が起きてもおかしくない。",
            reading: "このきゅうかーぶではいつじこがおきてもおかしくない。",
            translation: "이 급커브에서는 언제 사고가 나더라도 이상하지 않다."
        }]
    },{
        id: "grammar-speed-053",
        level: "N3",
        pattern: "～てもいい/～てもかまわない",
        meaning: "~해도 좋다, ~해도 상관없다",
        connection: "동사 て형 + もいい / もかまわない",
        explanation: "어떤 행동을 해도 괜찮다고 허용할 때 써요. 끝에 ですか를 붙이면 예문처럼 허락을 구할 수 있어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 55, image: "assets/source/n3_speedgrammer-p055.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～てもいい"],
        examples: [{
            japanese: "ここで写真をとってもいいですか。",
            reading: "ここでしゃしんをとってもいいですか。",
            translation: "여기서 사진을 찍어도 될까요?"
        }]
    },
    {
        id: "grammar-speed-054",
        level: "N3",
        pattern: "～ても仕方がない",
        meaning: "~해도 소용없다",
        connection: "동사 て형 + も仕方がない",
        explanation: "어떤 행동을 해도 상황을 바꿀 수 없다는 뜻이에요. 예문에서는 이미 모두가 알아서 숨겨도 소용없어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 56, image: "assets/source/n3_speedgrammer-p056.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "もうみんな知っているんだから隠してもしかたがない。",
            reading: "もうみんなしっているんだからかくしてもしかたがない。",
            translation: "이미 모두 알고 있으니까 숨겨도 소용없다."
        }]
    },
    {
        id: "grammar-speed-055",
        level: "N3",
        pattern: "～てよかった",
        meaning: "~해서 다행이다",
        connection: "동사 て형 + よかった / 동사 ない형에서 ない를 빼고 + なくてよかった",
        explanation: "어떤 일이 일어난 결과에 안도하거나 기뻐할 때 써요. なくてよかった는 어떤 일이 일어나지 않아서 다행이라는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 57, image: "assets/source/n3_speedgrammer-p057.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "〈贈り物を渡して〉気に入っていただいてよかった。",
            reading: "〈おくりものをわたして〉きにいっていただいてよかった。",
            translation: "〈선물을 건네고〉 마음에 들어 하셔서 다행이에요."
        }]
    },
    {
        id: "grammar-speed-056",
        level: "N3",
        pattern: "～という",
        meaning: "~라고 하는, ~라는",
        connection: "이름 또는 인용할 내용 + という + 명사",
        explanation: "뒤에 오는 명사의 이름이나 내용을 알려 줘요. 예문에서는 언니가 대학에 합격했다는 것이 소식의 내용이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 58, image: "assets/source/n3_speedgrammer-p058.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 10, image: "assets/source/n3_grammar-p010.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～という"],
        examples: [{
            japanese: "父は姉が大学に合格したという知らせを聞いて、今にも泣きそうな顔をしていた。",
            reading: "ちちはあねがだいがくにごうかくしたというしらせをきいて、いまにもなきそうなかおをしていた。",
            translation: "아버지는 언니가 대학에 합격했다는 소식을 듣고 금방이라도 울 것 같은 표정을 지었다."
        }]
    },
    {
        id: "grammar-speed-057",
        level: "N3",
        pattern: "～というのは",
        meaning: "~이라는 것은, ~이란",
        connection: "설명할 말이나 내용 + というのは",
        explanation: "어떤 말을 화제로 꺼내고 그 뜻이나 내용을 설명할 때 써요. 예문에서는 下水 [げすい: 게스이 / 하수]의 뜻을 풀이해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 60, image: "assets/source/n3_speedgrammer-p060.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "「下水」というのは、台所などで使った汚れた水のことである。",
            reading: "「げすい」というのは、だいどころなどでつかったよごれたみずのことである。",
            translation: "하수란 부엌 등에서 사용해 더러워진 물을 말한다."
        }]
    },
    {
        id: "grammar-speed-058",
        level: "N3",
        pattern: "～と思う",
        meaning: "~라고 생각하다",
        connection: "보통형 + と思う / 명사·な형용사의 현재 긍정형은 だ + と思う",
        explanation: "자신의 의견이나 판단을 말할 때 써요. 예문에서는 스모가 재미있다는 의견을 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 61, image: "assets/source/n3_speedgrammer-p061.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "すもうはおもしろいと思います。",
            reading: "すもうはおもしろいとおもいます。",
            translation: "스모는 재미있다고 생각합니다."
        }]
    },
    {
        id: "grammar-speed-059",
        level: "N3",
        pattern: "～ところだ/～ているところだ",
        meaning: "막 ~하려는 참이다, ~하는 중이다",
        connection: "동사 사전형 + ところだ / 동사 ている형 + ところだ",
        explanation: "사전형은 행동이 시작되기 직전, ている형은 행동이 진행 중인 시점을 나타내요. 예문에서는 방송이 곧 시작돼요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 62, image: "assets/source/n3_speedgrammer-p062.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ところだ", "～ているところだ"],
        examples: [{
            japanese: "早くおいで。今、番組が始まるところだよ。",
            reading: "はやくおいで。いま、ばんぐみがはじまるところだよ。",
            translation: "빨리 와. 지금 방송이 막 시작하려는 참이야."
        }]
    },
    {
        id: "grammar-speed-060",
        level: "N3",
        pattern: "～としたら/～とすれば/～とすると",
        meaning: "~라고 가정하면, ~라고 한다면",
        connection: "보통형 + としたら / とすれば / とすると",
        explanation: "어떤 상황을 가정한 뒤 그 경우의 행동이나 결과를 말해요. 예문에서는 복권에 당첨됐다고 가정해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 63, image: "assets/source/n3_speedgrammer-p063.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "宝くじで１億円当たったとしたら、あなたは何に使いますか。",
            reading: "たからくじでいちおくえんあたったとしたら、あなたはなににつかいますか。",
            translation: "복권에 당첨되어 1억 엔을 받는다면 어디에 쓰겠습니까?"
        }]
    },
    {
        id: "grammar-speed-061",
        level: "N3",
        pattern: "～として",
        meaning: "~로서",
        connection: "역할·자격·입장을 나타내는 명사 + として",
        explanation: "어떤 역할이나 자격을 기준으로 말할 때 써요. 예문의 医師としては [いしとしては: 이시토시테와 / 의사로서는]는 의사라는 자격에 초점을 맞춰요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 64, image: "assets/source/n3_speedgrammer-p064.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 10, image: "assets/source/n3_grammar-p010.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～として"],
        examples: [{
            japanese: "彼は医師としては不適格です。",
            reading: "かれはいしとしてはふてきかくです。",
            translation: "그는 의사로서는 부적격입니다."
        }]
    },
    {
        id: "grammar-speed-062",
        level: "N3",
        pattern: "～としても",
        meaning: "~라고 해도",
        connection: "보통형 + としても / 명사·な형용사의 현재 긍정형은 だ + としても",
        explanation: "앞의 상황이 사실이라고 가정해도 뒤의 판단이나 결과가 달라지지 않을 때 써요. たとえ와 함께 쓰면 그 가정을 강조해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 65, image: "assets/source/n3_speedgrammer-p065.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "たとえあなたの言う通りだとしても、私の気持ちはおさまらない。",
            reading: "たとえあなたのいうとおりだとしても、わたしのきもちはおさまらない。",
            translation: "설령 당신 말이 맞다고 해도 내 기분은 풀리지 않는다."
        }]
    },{
        id: "grammar-speed-063",
        level: "N3",
        pattern: "途中",
        meaning: "도중",
        connection: "동사 사전형 + 途中 / 명사 + の途中",
        explanation: "이동이나 일이 아직 끝나지 않은 중간을 나타내요. 예문의 途中まで [とちゅうまで: 토추우마데 / 도중까지]는 목적지에 도착하기 전 어느 지점까지라는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 66, image: "assets/source/n3_speedgrammer-p066.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "彼女が途中までいっしょに来てくれた。",
            reading: "かのじょがとちゅうまでいっしょにきてくれた。",
            translation: "그녀가 도중까지 함께 와 주었다."
        }]
    },
    {
        id: "grammar-speed-064",
        level: "N3",
        pattern: "～な",
        meaning: "~하지 마라",
        connection: "동사 사전형 + な",
        explanation: "어떤 행동을 하지 말라고 강하게 금지할 때 써요. 예문의 さわるな [さわるな: 사와루나 / 손대지 마]는 물건을 만지지 말라는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 67, image: "assets/source/n3_speedgrammer-p067.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 5, image: "assets/source/n3_grammar-p005.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～な"],
        examples: [{
            japanese: "きたない手で品物にさわるな。",
            reading: "きたないてでしなものにさわるな。",
            translation: "더러운 손으로 물건에 손대지 마라."
        }]
    },
    {
        id: "grammar-speed-065",
        level: "N3",
        pattern: "命令形",
        meaning: "명령형",
        connection: "5단 동사는 끝 음을 え단으로 바꿈 / 1단 동사는 끝 る를 빼고 ろ를 붙임 / する → しろ, 来る → 来い",
        explanation: "상대에게 행동을 강하게 지시할 때 써요. 예문의 にげろ [にげろ: 니게로 / 도망쳐]는 화재 상황에서 즉시 피하라는 명령이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 68, image: "assets/source/n3_speedgrammer-p068.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "火事の時、父は私たちに大きな声で「早くにげろ！」と言った。",
            reading: "かじのとき、ちちはわたしたちにおおきなこえで「はやくにげろ！」といった。",
            translation: "불이 났을 때 아버지는 우리에게 큰 소리로 “빨리 도망쳐!”라고 말했다."
        }]
    },
    {
        id: "grammar-speed-066",
        level: "N3",
        pattern: "～ないといけない/～なくてはいけない/～なければならない",
        meaning: "~해야 한다",
        connection: "동사 ない형 + といけない / ない형에서 ない를 빼고 + なくてはいけない 또는 なければならない",
        explanation: "어떤 행동을 해야 한다는 의무나 필요를 나타내요. 예문에서는 8시까지 집에 돌아가야 한다고 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 69, image: "assets/source/n3_speedgrammer-p069.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 3, image: "assets/source/n3_grammar-p003.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～なければならない", "～なくてはいけない", "～ないといけない"],
        examples: [{
            japanese: "今日は８時までに家に帰らなくてはいけません。",
            reading: "きょうははちじまでにいえにかえらなくてはいけません。",
            translation: "오늘은 8시까지 집에 돌아가야 합니다."
        }]
    },
    {
        id: "grammar-speed-067",
        level: "N3",
        pattern: "～直す",
        meaning: "고쳐 ~하다, 다시 ~하다",
        connection: "동사 ます형에서 ます를 뺀 형태 + 直す",
        explanation: "같은 행동을 다시 하거나, 앞서 한 것을 고쳐서 다시 할 때 써요. かけ直す [かけなおす: 카케나오스 / 전화를 다시 걸다]는 전화를 한 번 더 건다는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 70, image: "assets/source/n3_speedgrammer-p070.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～直す"],
        examples: [{
            japanese: "〈電話で〉30分したら、こちらからかけ直します。",
            reading: "〈でんわで〉さんじゅっぷんしたら、こちらからかけなおします。",
            translation: "〈전화로〉 30분 뒤에 제가 다시 걸겠습니다."
        }]
    },
    {
        id: "grammar-speed-068",
        level: "N3",
        pattern: "～ながら",
        meaning: "~하면서, ~이지만",
        connection: "동시 동작은 동사 ます형에서 ます를 뺀 형태 + ながら / 양보는 명사 + ながら 등",
        explanation: "한 사람이 두 행동을 동시에 할 때 쓰거나, 앞의 사실과 대비되는 내용을 이어 말할 때 써요. 예문은 신인인데도 에이스 역할을 해냈다는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 71, image: "assets/source/n3_speedgrammer-p071.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 13, image: "assets/source/n3_grammar-p013.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ながら"],
        examples: [{
            japanese: "彼はルーキーながらエースとしての責任を十分に果たした。",
            reading: "かれはるーきーながらえーすとしてのせきにんをじゅうぶんにはたした。",
            translation: "그는 신인 선수지만 에이스로서의 책임을 충분히 다했다."
        }]
    },
    {
        id: "grammar-speed-069",
        level: "N3",
        pattern: "～なんか",
        meaning: "~같은 건, ~따위",
        connection: "명사 + なんか",
        explanation: "일상 대화에서 예를 가볍게 들어 제안하거나, 문맥에 따라 대상을 낮춰 말할 때 써요. 예문에서는 생일 선물로 가방을 제안해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 72, image: "assets/source/n3_speedgrammer-p072.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "山田さんの誕生日プレゼントはかばんなんかどう？",
            reading: "やまださんのたんじょうびぷれぜんとはかばんなんかどう？",
            translation: "야마다 씨 생일 선물로 가방 같은 건 어때?"
        }]
    },
    {
        id: "grammar-speed-070",
        level: "N3",
        pattern: "～にくい",
        meaning: "~하기 어렵다",
        connection: "동사 ます형에서 ます를 뺀 형태 + にくい",
        explanation: "어떤 행동을 하기가 쉽지 않다는 뜻이에요. 言いにくい [いいにくい: 이이니쿠이 / 말하기 어렵다]는 꺼내기 곤란한 이야기를 할 때도 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 73, image: "assets/source/n3_speedgrammer-p073.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～にくい"],
        examples: [{
            japanese: "言いにくいことなのですが、仕事をクビになりました。",
            reading: "いいにくいことなのですが、しごとをくびになりました。",
            translation: "말하기 어려운 일입니다만, 직장에서 해고됐습니다."
        }]
    },
    {
        id: "grammar-speed-071",
        level: "N3",
        pattern: "～に比べ(て)/～と比べ(て)",
        meaning: "~에 비해, ~와 비교해서",
        connection: "비교 기준이 되는 명사 + に比べ(て) / と比べ(て) / と比べると",
        explanation: "두 대상을 비교해 차이를 말할 때 써요. 예문에서는 작년을 기준으로 올해 비가 적다고 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 74, image: "assets/source/n3_speedgrammer-p074.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 7, image: "assets/source/n3_grammar-p007.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～に比べて"],
        examples: [{
            japanese: "今年は去年と比べると雨が少ない。",
            reading: "ことしはきょねんとくらべるとあめがすくない。",
            translation: "올해는 작년과 비교하면 비가 적다."
        }]
    },
    {
        id: "grammar-speed-072",
        level: "N3",
        pattern: "～にしたがって/～にしたがい",
        meaning: "~함에 따라",
        connection: "변화를 나타내는 동사 사전형·명사 + にしたがって 또는 にしたがい",
        explanation: "한 가지 변화에 따라 다른 변화도 일어날 때 써요. 예문에서는 스마트폰이 보급되면서 생활이 편리해졌다고 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 75, image: "assets/source/n3_speedgrammer-p075.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～にしたがって"],
        examples: [{
            japanese: "スマホの普及にしたがって生活が便利になった。",
            reading: "すまほのふきゅうにしたがってせいかつがべんりになった。",
            translation: "스마트폰 보급에 따라 생활이 편리해졌다."
        }]
    },{
        id: "grammar-speed-073",
        level: "N3",
        pattern: "～にする",
        meaning: "~로 정하다",
        connection: "선택하는 대상 + にする",
        explanation: "여러 선택지 중 하나로 정할 때 써요. 예문에서는 주문할 음료를 아이스티로 정해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 76, image: "assets/source/n3_speedgrammer-p076.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 10, image: "assets/source/n3_grammar-p010.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～にする"],
        examples: [{
            japanese: "〈喫茶店で〉私はアイスティーにします。",
            reading: "〈きっさてんで〉わたしはあいすてぃーにします。",
            translation: "〈찻집에서〉 저는 아이스티로 할게요."
        }]
    },
    {
        id: "grammar-speed-074",
        level: "N3",
        pattern: "～に対して",
        meaning: "~에 대해, ~에게, ~에 비해",
        connection: "명사 + に対して / 뒤의 명사를 꾸밀 때는 명사 + に対する + 명사",
        explanation: "행동이나 태도가 향하는 대상을 나타내거나 두 대상을 대비할 때 써요. 예문에서는 に対する가 뒤의 農薬の規制 [のうやくのきせい: 노오야쿠노 키세이 / 농약 규제]를 꾸며요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 77, image: "assets/source/n3_speedgrammer-p077.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 7, image: "assets/source/n3_grammar-p007.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～に対して"],
        examples: [{
            japanese: "政府は野菜に対する農薬の規制を強めた。",
            reading: "せいふはやさいにたいするのうやくのきせいをつよめた。",
            translation: "정부는 채소에 사용하는 농약에 대한 규제를 강화했다."
        }]
    },
    {
        id: "grammar-speed-075",
        level: "N3",
        pattern: "～について",
        meaning: "~에 대해서, ~에 관해서",
        connection: "주제를 나타내는 명사 + について",
        explanation: "이야기하거나 조사하는 주제를 나타내요. 예문에서는 장래 희망이 대화의 주제예요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 78, image: "assets/source/n3_speedgrammer-p078.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 7, image: "assets/source/n3_grammar-p007.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～について"],
        examples: [{
            japanese: "私たちは将来の希望について話し合いました。",
            reading: "わたしたちはしょうらいのきぼうについてはなしあいました。",
            translation: "우리는 장래 희망에 대해 이야기를 나누었습니다."
        }]
    },
    {
        id: "grammar-speed-076",
        level: "N3",
        pattern: "～にとって",
        meaning: "~에게 있어, ~의 입장에서",
        connection: "사람이나 집단을 나타내는 명사 + にとって",
        explanation: "누구의 입장에서 내린 평가인지 나타내요. 예문에서는 외국인의 입장에서 일본어 조사를 구분해 쓰기 어렵다고 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 79, image: "assets/source/n3_speedgrammer-p079.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～にとって"],
        examples: [{
            japanese: "日本語の助詞の使い分けは、外国人にとっては難しい。",
            reading: "にほんごのじょしのつかいわけは、がいこくじんにとってはむずかしい。",
            translation: "외국인에게는 일본어 조사를 구분해서 쓰기가 어렵다."
        }]
    },
    {
        id: "grammar-speed-077",
        level: "N3",
        pattern: "～によって/～により",
        meaning: "~에 의해, ~에 따라",
        connection: "명사 + によって / により",
        explanation: "문맥에 따라 원인이나 수단을 나타내거나, 대상에 따라 결과가 달라진다고 말할 때 써요. 예문의 人によっては [ひとによっては: 히토니 욧테와 / 사람에 따라서는]는 일부 사람이 화낼 수도 있다는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 80, image: "assets/source/n3_speedgrammer-p080.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～によって"],
        examples: [{
            japanese: "その話を聞けば、人によっては怒るかもしれません。",
            reading: "そのはなしをきけば、ひとによってはおこるかもしれません。",
            translation: "그 이야기를 들으면 사람에 따라서는 화를 낼지도 모릅니다."
        }]
    },
    {
        id: "grammar-speed-078",
        level: "N3",
        pattern: "～の",
        meaning: "~것",
        connection: "동사 보통형 + の",
        explanation: "앞의 행동이나 상황을 명사처럼 다룰 수 있게 해 줘요. 예문에서는 그가 일을 그만두려고 하는 일이 を로 표시된 목적어예요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 81, image: "assets/source/n3_speedgrammer-p081.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "私は、彼が仕事をやめようとしているのを止めた。",
            reading: "わたしは、かれがしごとをやめようとしているのをとめた。",
            translation: "나는 그가 일을 그만두려는 것을 말렸다."
        }]
    },
    {
        id: "grammar-speed-079",
        level: "N3",
        pattern: "～のだ/～んだ",
        meaning: "~인 것이다, ~인 거다",
        connection: "동사·い형용사 보통형 + のだ / 명사·な형용사의 현재 긍정형 + なのだ",
        explanation: "상황의 배경이나 이유를 설명할 때 써요. 회화에서는 のだ를 んだ로 줄여서 자주 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 82, image: "assets/source/n3_speedgrammer-p082.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "寒い日が続いたから花がさかないのだ。",
            reading: "さむいひがつづいたからはながさかないのだ。",
            translation: "추운 날이 계속됐기 때문에 꽃이 피지 않는 거야."
        }]
    },
    {
        id: "grammar-speed-080",
        level: "N3",
        pattern: "～はじめる",
        meaning: "~하기 시작하다",
        connection: "동사 ます형에서 ます를 뺀 형태 + はじめる",
        explanation: "어떤 행동이나 변화가 시작될 때 써요. かき始める [かきはじめる: 카키하지메루 / 그리기 시작하다]처럼 붙여요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 83, image: "assets/source/n3_speedgrammer-p083.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～始める"],
        examples: [{
            japanese: "山田さんは70歳を過ぎてから絵をかき始めた。",
            reading: "やまださんはななじゅっさいをすぎてからえをかきはじめた。",
            translation: "야마다 씨는 70세가 지나서 그림을 그리기 시작했다."
        }]
    },
    {
        id: "grammar-speed-081",
        level: "N3",
        pattern: "～はずがない",
        meaning: "~할 리가 없다",
        connection: "동사·い형용사 보통형 + はずがない / 명사 + のはずがない / な형용사 어간 + なはずがない",
        explanation: "알고 있는 정황을 근거로 어떤 일이 그럴 리 없다고 강하게 판단할 때 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 84, image: "assets/source/n3_speedgrammer-p084.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 6, image: "assets/source/n3_grammar-p006.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～はずがない"],
        examples: [{
            japanese: "こんな時間に中山さんが家にいるはずがないよ。",
            reading: "こんなじかんになかやまさんがいえにいるはずがないよ。",
            translation: "이런 시간에 나카야마 씨가 집에 있을 리가 없어."
        }]
    },
    {
        id: "grammar-speed-082",
        level: "N3",
        pattern: "～はずだ",
        meaning: "~할 것이다, ~일 터이다",
        connection: "동사·い형용사 보통형 + はずだ / 명사 + のはずだ / な형용사 어간 + なはずだ",
        explanation: "알고 있는 사실을 근거로 어떤 결과를 예상할 때 써요. 예문에서는 고등학교를 졸업했다는 사실을 근거로 신문을 읽을 수 있을 거라고 판단해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 85, image: "assets/source/n3_speedgrammer-p085.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 6, image: "assets/source/n3_grammar-p006.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～はずだ"],
        examples: [{
            japanese: "高校を出たから、新聞は読めるはずです。",
            reading: "こうこうをでたから、しんぶんはよめるはずです。",
            translation: "고등학교를 졸업했으니 신문은 읽을 수 있을 거예요."
        }]
    },{
        id: "grammar-speed-083",
        level: "N3",
        pattern: "～ば～ほど",
        meaning: "~하면 ~할수록",
        connection: "동사 ば형 + 같은 동사의 사전형 + ほど / い형용사 ければ형 + 같은 형용사의 기본형 + ほど",
        explanation: "한쪽의 정도가 커질수록 다른 쪽도 달라진다는 뜻이에요. 예문에서는 일본어를 공부할수록 더 재미있어진다고 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 86, image: "assets/source/n3_speedgrammer-p086.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 12, image: "assets/source/n3_grammar-p012.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ば～ほど"],
        examples: [{
            japanese: "日本語は勉強すればするほどおもしろくなります。",
            reading: "にほんごはべんきょうすればするほどおもしろくなります。",
            translation: "일본어는 공부하면 할수록 재미있어집니다."
        }]
    },
    {
        id: "grammar-speed-084",
        level: "N3",
        pattern: "～方",
        meaning: "~쪽, ~편",
        connection: "동사 보통형 + ほう / 명사 + のほう",
        explanation: "여러 선택지 중 어느 쪽을 가리킬 때 써요. 예문의 するほう [するほう: 스루 호오 / 하는 쪽]는 인터넷으로 쇼핑하는 쪽을 뜻해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 87, image: "assets/source/n3_speedgrammer-p087.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～方"],
        examples: [{
            japanese: "多くの人がネットでショッピングをするほうを好む。",
            reading: "おおくのひとがねっとでしょっぴんぐをするほうをこのむ。",
            translation: "많은 사람이 인터넷으로 쇼핑하는 쪽을 더 좋아한다."
        }]
    },
    {
        id: "grammar-speed-085",
        level: "N3",
        pattern: "～ほうがいい",
        meaning: "~하는 편이 좋다",
        connection: "동사 た형 + ほうがいい / 동사 ない형 + ほうがいい",
        explanation: "어떤 행동을 권하거나 피하라고 조언할 때 써요. 예문에서는 위험하니 가지 않는 편이 좋다고 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 89, image: "assets/source/n3_speedgrammer-p089.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～たほうがいい"],
        examples: [{
            japanese: "そこは危ないから行かないほうがいいよ。",
            reading: "そこはあぶないからいかないほうがいいよ。",
            translation: "거기는 위험하니까 안 가는 게 좋아."
        }]
    },
    {
        id: "grammar-speed-086",
        level: "N3",
        pattern: "ほか/別",
        meaning: "~외, 다른 것, 별도",
        connection: "명사 + のほかに / 別の + 명사 / 別に",
        explanation: "ほか는 이미 언급한 대상 이외의 것을 가리켜요. 別の [べつの: 베츠노 / 다른]는 다른 대상을, 別に [べつに: 베츠니 / 따로]는 별도로 처리한다는 뜻을 나타낼 수 있어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 90, image: "assets/source/n3_speedgrammer-p090.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "彼のほかに適当な人はいない。",
            reading: "かれのほかにてきとうなひとはいない。",
            translation: "그 사람 외에는 적임자가 없다."
        }]
    },
    {
        id: "grammar-speed-087",
        level: "N3",
        pattern: "～ほど～ない",
        meaning: "~만큼 ~하지 않다",
        connection: "비교 기준이 되는 명사 + ほど + 부정 표현",
        explanation: "비교 대상만큼 정도가 높지 않다는 뜻이에요. 예문에서는 야마다 씨만큼 머리가 좋은 사람이 없다고 추측해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 91, image: "assets/source/n3_speedgrammer-p091.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 12, image: "assets/source/n3_grammar-p012.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ほど～ない"],
        examples: [{
            japanese: "この学校で山田さんほど頭のいい人はいないだろう。",
            reading: "このがっこうでやまださんほどあたまのいいひとはいないだろう。",
            translation: "이 학교에서 야마다 씨만큼 머리가 좋은 사람은 없을 것이다."
        }]
    },
    {
        id: "grammar-speed-088",
        level: "N3",
        pattern: "～みたいだ",
        meaning: "~인 것 같다, ~와 같다",
        connection: "동사·い형용사 보통형 + みたいだ / 명사·な형용사의 현재 긍정형은 だ 없이 붙임",
        explanation: "일상 대화에서 상황을 보고 추측하거나, 어떤 대상이 다른 것과 닮았다고 말할 때 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 92, image: "assets/source/n3_speedgrammer-p092.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 6, image: "assets/source/n3_grammar-p006.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～みたいだ"],
        examples: [{
            japanese: "ぼくの車は彼のと比べるとおもちゃみたいだ。",
            reading: "ぼくのくるまはかれのとくらべるとおもちゃみたいだ。",
            translation: "내 차는 그의 차와 비교하면 장난감 같다."
        }]
    },
    {
        id: "grammar-speed-089",
        level: "N3",
        pattern: "～やすい",
        meaning: "~하기 쉽다, ~하기 편하다",
        connection: "동사 ます형에서 ます를 뺀 형태 + やすい",
        explanation: "어떤 행동을 하기가 쉽거나 편하다는 뜻이에요. 대화에서는 住みやすい [すみやすい: 스미야스이 / 살기 편하다]와 住みにくい [すみにくい: 스미니쿠이 / 살기 어렵다]가 대비돼요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 93, image: "assets/source/n3_speedgrammer-p093.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～やすい"],
        examples: [
            {
                japanese: "A「私の田舎は空気はきれいだし、野菜や魚はおいしいし、とても住みやすいところです。」",
                reading: "A「わたしのいなかはくうきはきれいだし、やさいやさかなはおいしいし、とてもすみやすいところです。」",
                translation: "A “제가 사는 시골은 공기도 맑고 채소나 생선도 맛있어서 아주 살기 편한 곳이에요.”"
            },
            {
                japanese: "B「そうですか。それに比べると東京は住みにくいですね。」",
                reading: "B「そうですか。それにくらべるととうきょうはすみにくいですね。」",
                translation: "B “그렇군요. 그에 비하면 도쿄는 살기 어렵네요.”"
            }
        ]
    },
    {
        id: "grammar-speed-090",
        level: "N3",
        pattern: "～ようだ",
        meaning: "~인 것 같다, ~와 같다",
        connection: "동사·い형용사 보통형 + ようだ / 명사 + のようだ / な형용사 어간 + なようだ",
        explanation: "보고 들은 단서를 바탕으로 추측하거나, 다른 대상에 빗대어 말할 때 써요. 예문에서는 현관 벨 소리를 듣고 누군가 왔다고 추측해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 94, image: "assets/source/n3_speedgrammer-p094.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 6, image: "assets/source/n3_grammar-p006.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ようだ"],
        examples: [{
            japanese: "げんかんのベルが鳴った。だれか来たようだ。",
            reading: "げんかんのべるがなった。だれかきたようだ。",
            translation: "현관 벨이 울렸다. 누군가 온 것 같다."
        }]
    },
    {
        id: "grammar-speed-091",
        level: "N3",
        pattern: "～ような/～ように",
        meaning: "~와 같은, ~처럼",
        connection: "명사 + の / 동사 보통형 뒤에 ような 또는 ように",
        explanation: "ような는 뒤의 명사를 꾸미고, ように는 주로 행동이나 상태를 꾸며요. 예문에서는 고양이를 어떻게 대하는지 설명해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 95, image: "assets/source/n3_speedgrammer-p095.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ように"],
        examples: [{
            japanese: "彼女は飼いネコを我が子のように扱っている。",
            reading: "かのじょはかいねこをわがこのようにあつかっている。",
            translation: "그녀는 기르는 고양이를 자기 자식처럼 대한다."
        }]
    },
    {
        id: "grammar-speed-092",
        level: "N3",
        pattern: "～ようなら",
        meaning: "~할 것 같으면",
        connection: "동사 보통형 + ようなら",
        explanation: "상황을 살펴보고 어떤 조건이 맞을 것 같으면 그에 따라 행동하겠다고 말할 때 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 96, image: "assets/source/n3_speedgrammer-p096.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "この服、着られるようならあなたにあげます。",
            reading: "このふく、きられるようならあなたにあげます。",
            translation: "이 옷을 입을 수 있을 것 같으면 당신에게 줄게요."
        }]
    },{
        id: "grammar-speed-093",
        level: "N3",
        pattern: "～ように/～ないように",
        meaning: "~하도록, ~하지 않도록",
        connection: "동사 사전형·가능형·ない형 + ように",
        explanation: "원하는 상태나 피하고 싶은 결과를 목표로 삼을 때 써요. 예문에서는 모두에게 들리는 것이 목표예요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 97, image: "assets/source/n3_speedgrammer-p097.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "みんなに聞こえるようにもっと大きな声で言ってください。",
            reading: "みんなにきこえるようにもっとおおきなこえでいってください。",
            translation: "모두에게 들리도록 더 큰 소리로 말해 주세요."
        }]
    },
    {
        id: "grammar-speed-094",
        level: "N3",
        pattern: "～ようにする/～ないようにする",
        meaning: "~하도록 하다, ~하지 않도록 하다",
        connection: "동사 사전형·ない형 + ようにする",
        explanation: "어떤 행동을 하거나 피하려고 의식적으로 노력할 때 써요. ようにしている는 그렇게 꾸준히 실천하고 있다는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 98, image: "assets/source/n3_speedgrammer-p098.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ようにする"],
        examples: [{
            japanese: "毎朝６時から軽い運動をするようにしています。",
            reading: "まいあさろくじからかるいうんどうをするようにしています。",
            translation: "매일 아침 6시부터 가볍게 운동하려고 하고 있습니다."
        }]
    },
    {
        id: "grammar-speed-095",
        level: "N3",
        pattern: "～ようになる",
        meaning: "~하게 되다, ~할 수 있게 되다",
        connection: "동사 사전형·가능형·ない형 + ようになる",
        explanation: "능력이나 습관이 이전과 달라졌다는 뜻이에요. 예문에서는 일본어 소설을 읽을 수 있게 됐어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 99, image: "assets/source/n3_speedgrammer-p099.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "日本語で書かれた小説が読めるようになりました。",
            reading: "にほんごでかかれたしょうせつがよめるようになりました。",
            translation: "일본어로 쓰인 소설을 읽을 수 있게 되었습니다."
        }]
    },
    {
        id: "grammar-speed-096",
        level: "N3",
        pattern: "～より(も)",
        meaning: "~보다(도)",
        connection: "비교 기준이 되는 명사나 절 + より(も)",
        explanation: "비교의 기준을 나타내요. 예문에서는 실제 구장의 크기를 생각했던 크기와 비교해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 100, image: "assets/source/n3_speedgrammer-p100.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "甲子園球場は思っていたよりずっと広かった。",
            reading: "こうしえんきゅうじょうはおもっていたよりずっとひろかった。",
            translation: "고시엔 구장은 생각했던 것보다 훨씬 넓었다."
        }]
    },
    {
        id: "grammar-speed-097",
        level: "N3",
        pattern: "～より～ほうが",
        meaning: "~보다 ~쪽이",
        connection: "AよりBのほうが / B가 동사 표현이면 Aより 동사 보통형 + ほうが",
        explanation: "A를 기준으로 B의 정도가 더 높거나 B를 더 선호한다고 말할 때 써요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 101, image: "assets/source/n3_speedgrammer-p101.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "私は冬より夏のほうが好きです。",
            reading: "わたしはふゆよりなつのほうがすきです。",
            translation: "저는 겨울보다 여름을 더 좋아합니다."
        }]
    },
    {
        id: "grammar-speed-098",
        level: "N3",
        pattern: "～らしい",
        meaning: "~답다, ~인 것 같다",
        connection: "전형적인 특징은 명사 + らしい / 추측은 보통형 + らしい, 명사·な형용사의 현재 긍정형은 だ 없이 붙임",
        explanation: "그 대상다운 특징을 나타내거나, 들은 정보나 정황을 바탕으로 추측할 때 써요. 예문의 秋らしい [あきらしい: 아키라시이 / 가을답다]는 가을 특유의 느낌을 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 102, image: "assets/source/n3_speedgrammer-p102.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 6, image: "assets/source/n3_grammar-p006.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～らしい"],
        examples: [{
            japanese: "今日は秋らしい日だった。",
            reading: "きょうはあきらしいひだった。",
            translation: "오늘은 가을다운 날이었다."
        }]
    },
    {
        id: "grammar-speed-099",
        level: "N3",
        pattern: "～を中心に",
        meaning: "~을 중심으로",
        connection: "사람·장소·주제 등을 나타내는 명사 + を中心に",
        explanation: "활동을 이끄는 사람이나 활동의 주된 범위를 나타내요. 예문에서는 사토 씨가 작업의 중심이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 103, image: "assets/source/n3_speedgrammer-p103.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "そのグループは佐藤さんを中心に作業を進めている。",
            reading: "そのぐるーぷはさとうさんをちゅうしんにさぎょうをすすめている。",
            translation: "그 그룹은 사토 씨를 중심으로 작업을 진행하고 있다."
        }]
    },
    {
        id: "grammar-speed-100",
        level: "N3",
        pattern: "～(さ)せる",
        meaning: "~하게 하다, ~시키다",
        connection: "5단 동사는 끝 음을 あ단으로 바꾸고 せる를 붙임(う → わせる) / 1단 동사는 끝 る를 빼고 させる / する → させる, 来る → 来させる",
        explanation: "다른 사람에게 행동을 시키거나 허용하는 사역형이에요. 예문에서는 아버지가 아들에게 TV를 끄게 해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 104, image: "assets/source/n3_speedgrammer-p104.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "お父さんは息子にテレビを消させました。",
            reading: "おとうさんはむすこにてれびをけさせました。",
            translation: "아버지는 아들에게 텔레비전을 끄게 했습니다."
        }]
    },
    {
        id: "grammar-speed-101",
        level: "N3",
        pattern: "～(さ)せてください",
        meaning: "~하게 해 주세요",
        connection: "동사 사역형의 て형 + ください / 사역형의 ない형 + でください",
        explanation: "させてください는 행동을 할 수 있게 해 달라는 요청이에요. 원본 예문의 触らせないでください [さわらせないでください: 사와라세나이데 쿠다사이 / 만지게 하지 마세요]는 사역형을 부정해서 아이가 만지지 못하게 해 달라는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 105, image: "assets/source/n3_speedgrammer-p105.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 6, image: "assets/source/n3_grammar-p006.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～させてください"],
        examples: [{
            japanese: "この薬は幼児に絶対に触らせないでください。",
            reading: "このくすりはようじにぜったいにさわらせないでください。",
            translation: "이 약은 어린아이가 절대로 만지지 못하게 해 주세요."
        }]
    },
    {
        id: "grammar-speed-102",
        level: "N3",
        pattern: "～(ら)れる",
        meaning: "~함을 당하다, ~되다",
        connection: "5단 동사는 끝 음을 あ단으로 바꾸고 れる를 붙임(う → われる) / 1단 동사는 끝 る를 빼고 られる / する → される, 来る → 来られる",
        explanation: "행동을 받는 사람이나 대상을 중심으로 말하는 수동형이에요. 예문에서는 곡이 발표되었다는 사실을 표현해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 106, image: "assets/source/n3_speedgrammer-p106.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "これまでに発表されてきた彼の曲と大きく違う。",
            reading: "これまでにはっぴょうされてきたかれのきょくとおおきくちがう。",
            translation: "지금까지 발표된 그의 곡들과 크게 다르다."
        }]
    },
    {
        id: "grammar-speed-103",
        level: "N3",
        pattern: "～(さ)せられる",
        meaning: "억지로 ~하다, 어쩔 수 없이 ~하다",
        connection: "동사의 사역형에서 마지막 る를 빼고 られる를 붙임",
        explanation: "다른 사람이 시켜서 어떤 행동을 하게 된 일을, 그 행동을 한 사람의 입장에서 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 107, image: "assets/source/n3_speedgrammer-p107.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "私は部長に歌を歌わせられました。",
            reading: "わたしはぶちょうにうたをうたわせられました。",
            translation: "저는 부장님이 시켜서 억지로 노래를 불렀습니다."
        }]
    },
    {
        id: "grammar-speed-104",
        level: "N3",
        pattern: "～たら",
        meaning: "~하면, ~하니까, ~하더니",
        connection: "동사·형용사·명사의 과거 보통형 + ら",
        explanation: "조건을 가정하거나, 어떤 행동 뒤에 알게 된 사실을 말할 때 써요. 대화의 行くんだったら [いくんだったら: 이쿤닷타라 / 갈 거라면]는 상대가 간다는 조건을 받아서 제안하는 표현이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 108, image: "assets/source/n3_speedgrammer-p108.jpg", kind: "文法・例文" },
            { file: "n3_speedgrammer.pdf", pdfPage: 109, image: "assets/source/n3_speedgrammer-p109.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 5, image: "assets/source/n3_grammar-p005.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～たら"],
        examples: [
            {
                japanese: "A「ねえ、明日のパーティー行く？ 会場のレストランが駅から遠くてちょっと不便だから、行こうか迷ってるんだけど。」",
                reading: "A「ねえ、あしたのぱーてぃーいく？ かいじょうのれすとらんがえきからとおくてちょっとふべんだから、いこうかまよってるんだけど。」",
                translation: "A “있잖아, 내일 파티에 가? 파티가 열리는 식당이 역에서 멀어서 좀 불편하니까 갈까 말까 고민 중이야.”"
            },
            {
                japanese: "B「私、車で行くつもりだからもし行くんだったら、乗せていってあげるよ。」",
                reading: "B「わたし、くるまでいくつもりだからもしいくんだったら、のせていってあげるよ。」",
                translation: "B “나는 차로 갈 생각이니까, 네가 간다면 태워다 줄게.”"
            }
        ]
    },
    {
        id: "grammar-speed-105",
        level: "N3",
        pattern: "～と",
        meaning: "~하면, ~하니까",
        connection: "동사 사전형·ない형 + と",
        explanation: "앞의 일이 일어나면 뒤의 결과가 자연스럽게 또는 반복해서 일어날 때 써요. 예문에서는 봄이 되면 정원에 꽃이 핀다고 말해요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 110, image: "assets/source/n3_speedgrammer-p110.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 5, image: "assets/source/n3_grammar-p005.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～と"],
        examples: [{
            japanese: "春になると、家の庭には花が咲き乱れる。",
            reading: "はるになると、いえのにわにははながさきみだれる。",
            translation: "봄이 되면 우리 집 정원에는 꽃이 만발한다."
        }]
    },
    {
        id: "grammar-speed-106",
        level: "N3",
        pattern: "～なら",
        meaning: "~하면, ~이라면",
        connection: "명사·な형용사 어간 + なら / 동사·い형용사 보통형 + なら",
        explanation: "앞에서 나온 화제나 상황을 전제로 의견이나 조언을 말할 때 써요. 예문은 산을 화제로 삼아 후지산을 으뜸으로 꼽아요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 111, image: "assets/source/n3_speedgrammer-p111.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 5, image: "assets/source/n3_grammar-p005.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～なら"],
        examples: [{
            japanese: "山なら富士山が一番です。",
            reading: "やまならふじさんがいちばんです。",
            translation: "산이라면 후지산이 제일입니다."
        }]
    },
    {
        id: "grammar-speed-107",
        level: "N3",
        pattern: "～ば",
        meaning: "~하면, ~라면",
        connection: "동사 ば형 / い형용사는 い를 빼고 ければ / 명사·な형용사 어간 + ならば",
        explanation: "어떤 결과가 성립하는 조건을 나타내요. 예문의 降れば [ふれば: 후레바 / 내리면]는 비가 온다는 조건이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 112, image: "assets/source/n3_speedgrammer-p112.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 5, image: "assets/source/n3_grammar-p005.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ば"],
        examples: [{
            japanese: "雨が降れば、行きません。",
            reading: "あめがふれば、いきません。",
            translation: "비가 오면 가지 않겠습니다."
        }]
    },
    {
        id: "grammar-speed-108",
        level: "N3",
        pattern: "～てやる/～てあげる",
        meaning: "~해 주다",
        connection: "동사 て형 + やる 또는 あげる",
        explanation: "행동하는 사람이 상대를 위해 무언가 해 준다는 뜻이에요. てやる는 친밀하거나 윗사람이 아랫사람에게 하는 말처럼 들릴 수 있어요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 113, image: "assets/source/n3_speedgrammer-p113.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 3, image: "assets/source/n3_grammar-p003.jpg", kind: "필수 문법·예문" },
            { file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～てあげる", "～てやる"],
        examples: [{
            japanese: "彼女は孫に毎晩本を読んでやるのが楽しみだった。",
            reading: "かのじょはまごにまいばんほんをよんでやるのがたのしみだった。",
            translation: "그녀는 손주에게 매일 밤 책을 읽어 주는 것이 낙이었다."
        }]
    },
    {
        id: "grammar-speed-109",
        level: "N3",
        pattern: "～てくれる",
        meaning: "~해 주다",
        connection: "동사 て형 + くれる",
        explanation: "다른 사람이 나나 나와 가까운 사람을 위해 무언가 해 줄 때 써요. 행동을 해 준 사람이 주어예요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 114, image: "assets/source/n3_speedgrammer-p114.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 3, image: "assets/source/n3_grammar-p003.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～てくれる"],
        examples: [{
            japanese: "彼女は私にカメラを買ってくれた。",
            reading: "かのじょはわたしにかめらをかってくれた。",
            translation: "그녀는 나에게 카메라를 사 주었다."
        }]
    },
    {
        id: "grammar-speed-110",
        level: "N3",
        pattern: "～てもらう",
        meaning: "~에게 도움을 받다, ~가 해 주다",
        connection: "행동을 해 주는 사람 + に + 동사 て형 + もらう",
        explanation: "다른 사람이 해 준 행동을 도움을 받은 쪽의 입장에서 말해요. 예문의 友達に [ともだちに: 토모다치니 / 친구에게]는 노트를 빌려 준 사람이 친구라는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 115, image: "assets/source/n3_speedgrammer-p115.jpg", kind: "文法・例文" },
            { file: "n3_grammar.pdf", pdfPage: 3, image: "assets/source/n3_grammar-p003.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～てもらう"],
        examples: [{
            japanese: "友達に講義のノートを貸してもらった。",
            reading: "ともだちにこうぎののーとをかしてもらった。",
            translation: "친구에게 강의 노트를 빌렸다."
        }]
    },
    {
        id: "grammar-speed-111",
        level: "N3",
        pattern: "～(さ)せてやる/～(さ)せてあげる",
        meaning: "~하게 해 주다",
        connection: "동사 사역형의 て형 + やる 또는 あげる",
        explanation: "상대가 어떤 행동을 할 수 있게 허락하거나 기회를 마련해 준다는 뜻이에요. 예문에서는 아들이 대학까지 다닐 수 있게 해 주고 싶다는 뜻이에요.",
        sources: [
            { file: "n3_speedgrammer.pdf", pdfPage: 116, image: "assets/source/n3_speedgrammer-p116.jpg", kind: "文法・例文" }
        ],
        examples: [{
            japanese: "息子は勉強ができるので大学まで行かせてやりたい。",
            reading: "むすこはべんきょうができるのでだいがくまでいかせてやりたい。",
            translation: "아들은 공부를 잘하니 대학까지 보내 주고 싶다."
        }]
    },{
        id: "grammar-native-002", level: "N3", pattern: "～続ける", meaning: "계속 ~하다",
        connection: "동사 ます형에서 ます를 뺀 형태 + 続ける",
        explanation: "한 행동이 중간에 끊기지 않고 계속된다는 뜻이에요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～続ける"],
        examples: [{ japanese: "彼女はその映画を見たあと、ずっと泣きつづけました。", reading: "かのじょはそのえいがをみたあと、ずっとなきつづけました。", translation: "그녀는 그 영화를 본 뒤 줄곧 울었습니다." }]
    },
    {
        id: "grammar-native-004", level: "N3", pattern: "～出す", meaning: "갑자기 ~하기 시작하다",
        connection: "동사 ます형에서 ます를 뺀 형태 + 出す",
        explanation: "행동이나 변화가 갑자기 시작될 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～出す"],
        examples: [{ japanese: "犬は主人を見ると、急に走り出した。", reading: "いぬはしゅじんをみると、きゅうにはしりだした。", translation: "개는 주인을 보자 갑자기 달리기 시작했다." }]
    },
    {
        id: "grammar-native-006", level: "N3", pattern: "～たがる", meaning: "~하고 싶어 하다",
        connection: "동사 ます형에서 ます를 뺀 형태 + たがる",
        explanation: "다른 사람이 어떤 행동을 하고 싶어 하는 모습을 표현해요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～たがる"],
        examples: [{ japanese: "だれもこの仕事をやりたがらないでしょう。", reading: "だれもこのしごとをやりたがらないでしょう。", translation: "아무도 이 일을 하고 싶어 하지 않겠지요." }]
    },
    {
        id: "grammar-native-007", level: "N3", pattern: "～きる/～きれる/～きれない", meaning: "다 ~하다, 다 ~할 수 있다, 다 ~할 수 없다",
        connection: "동사 ます형에서 ます를 뺀 형태 + きる / きれる / きれない",
        explanation: "행동을 끝까지 마치거나 끝까지 할 수 있는지를 나타내요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～きる/～きれる/～きれない"],
        examples: [{ japanese: "そんなにたくさん食べきれますか。", reading: "そんなにたくさんたべきれますか。", translation: "그렇게 많은 양을 다 먹을 수 있나요?" }]
    },
    {
        id: "grammar-native-010", level: "N3", pattern: "～たい", meaning: "~하고 싶다",
        connection: "동사 ます형에서 ます를 뺀 형태 + たい",
        explanation: "자신이 하고 싶은 행동을 말하거나 상대의 바람을 물을 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～たい"],
        examples: [{ japanese: "私は熱いコーヒーが飲みたいです。", reading: "わたしはあついこーひーがのみたいです。", translation: "저는 뜨거운 커피를 마시고 싶습니다." }]
    },
    {
        id: "grammar-native-013", level: "N3", pattern: "ます形の名詞化", meaning: "동사 ます형의 명사화",
        connection: "일부 동사의 ます형에서 ます를 뺀 형태를 명사로 사용",
        explanation: "예문의 走り [はしり: 하시리 / 달리기]처럼 동사의 어간 자체가 명사로 쓰이는 경우가 있어요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 1, image: "assets/source/n3_grammar-p001.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["ます形の名詞化"],
        examples: [{ japanese: "山田君は走りがとても速いです。", reading: "やまだくんははしりがとてもはやいです。", translation: "야마다 군은 달리기가 아주 빠릅니다." }]
    },
    {
        id: "grammar-native-021", level: "N3", pattern: "～ていく", meaning: "~하고 가다, 앞으로 ~해 가다",
        connection: "동사 て형 + いく",
        explanation: "이동을 나타내거나, 지금부터 앞으로 이어질 변화를 말해요. 예문은 앞으로 인구가 늘어나는 경우예요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～ていく"],
        examples: [{ japanese: "これからもこの国の人口は増えていくでしょう。", reading: "これからもこのくにのじんこうはふえていくでしょう。", translation: "앞으로도 이 나라의 인구는 계속 늘어날 것입니다." }]
    },
    {
        id: "grammar-native-022", level: "N3", pattern: "～てもらいたい", meaning: "~해 주었으면 한다",
        connection: "(행동을 해 줄 사람 + に) + 동사 て형 + もらいたい",
        explanation: "다른 사람에게 어떤 행동을 해 주길 바란다고 말할 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～てもらいたい"],
        examples: [{ japanese: "なぜ遅れたのか説明してもらいたい。", reading: "なぜおくれたのかせつめいしてもらいたい。", translation: "왜 늦었는지 설명해 주었으면 좋겠다." }]
    },
    {
        id: "grammar-native-025", level: "N3", pattern: "～てはいけない", meaning: "~해서는 안 된다",
        connection: "동사 て형 + はいけない",
        explanation: "규칙이나 상황상 어떤 행동이 금지되어 있음을 나타내요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～てはいけない"],
        examples: [{ japanese: "この部屋に入ってはいけません。", reading: "このへやにはいってはいけません。", translation: "이 방에 들어가서는 안 됩니다." }]
    },
    {
        id: "grammar-native-026", level: "N3", pattern: "～てはならない", meaning: "~해서는 안 된다",
        connection: "동사 て형 + はならない",
        explanation: "금지를 나타내며 규정이나 격식 있는 문장에서 자주 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～てはならない"],
        examples: [{ japanese: "お酒を飲んだら車を運転してはならない。", reading: "おさけをのんだらくるまをうんてんしてはならない。", translation: "술을 마셨으면 차를 운전해서는 안 된다." }]
    },
    {
        id: "grammar-native-030", level: "N3", pattern: "～なくて", meaning: "~하지 않아서",
        connection: "동사 ない형에서 마지막 い를 빼고 くて를 붙임",
        explanation: "예문에서는 앞의 행동을 하지 않은 것이 뒤 결과의 원인이에요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～なくて"],
        examples: [{ japanese: "宿題をしなくて、先生におこられた。", reading: "しゅくだいをしなくて、せんせいにおこられた。", translation: "숙제를 하지 않아서 선생님께 혼났다." }]
    },
    {
        id: "grammar-native-031", level: "N3", pattern: "～ないでください", meaning: "~하지 말아 주세요",
        connection: "동사 ない형 + でください",
        explanation: "상대에게 어떤 행동을 하지 말아 달라고 부탁할 때 써요.",
        sources: [
            { file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" },
            { file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }
        ],
        searchTerms: ["～ないでください"],
        examples: [{ japanese: "大きい声で話さないでください。", reading: "おおきいこえではなさないでください。", translation: "큰 소리로 말하지 말아 주세요." }]
    },
    {
        id: "grammar-native-033", level: "N3", pattern: "～ないほうがいい", meaning: "~하지 않는 편이 좋다",
        connection: "동사 ない형 + ほうがいい",
        explanation: "어떤 행동을 피하는 게 좋겠다고 조언할 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 2, image: "assets/source/n3_grammar-p002.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～ないほうがいい"],
        examples: [{ japanese: "あまりコーヒーは飲まないほうがいい。", reading: "あまりこーひーはのまないほうがいい。", translation: "커피는 너무 많이 마시지 않는 편이 좋다." }]
    },
    {
        id: "grammar-native-036", level: "N3", pattern: "～なくてはならない", meaning: "~해야 한다",
        connection: "동사 ない형에서 마지막 い를 빼고 くてはならない를 붙임",
        explanation: "반드시 해야 하는 행동이나 지켜야 하는 의무를 나타내요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 3, image: "assets/source/n3_grammar-p003.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～なくてはならない"],
        examples: [{ japanese: "今週のうちにこの本を返さなくてはならない。", reading: "こんしゅうのうちにこのほんをかえさなくてはならない。", translation: "이번 주 안에 이 책을 반납해야 한다." }]
    },
    {
        id: "grammar-native-038", level: "N3", pattern: "～なくてもいい", meaning: "~하지 않아도 된다",
        connection: "동사 ない형에서 마지막 い를 빼고 くてもいい를 붙임",
        explanation: "어떤 행동을 할 필요가 없거나 생략해도 괜찮다고 말할 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 3, image: "assets/source/n3_grammar-p003.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～なくてもいい"],
        examples: [{ japanese: "明日は休みだから、会社へ行かなくてもいいです。", reading: "あしたはやすみだから、かいしゃへいかなくてもいいです。", translation: "내일은 쉬는 날이니까 회사에 가지 않아도 됩니다." }]
    },
    {
        id: "grammar-native-039", level: "N3", pattern: "～なくてもかまわない", meaning: "~하지 않아도 상관없다",
        connection: "동사 ない형에서 마지막 い를 빼고 くてもかまわない를 붙임",
        explanation: "어떤 행동을 생략해도 문제가 없다고 알려 줄 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 3, image: "assets/source/n3_grammar-p003.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～なくてもかまわない"],
        examples: [{ japanese: "分からなければ書かなくてもかまいません。", reading: "わからなければかかなくてもかまいません。", translation: "모르면 쓰지 않아도 괜찮습니다." }]
    },
    {
        id: "grammar-native-040", level: "N3", pattern: "～ないではいられない", meaning: "~하지 않고는 못 배기다",
        connection: "동사 ない형 + ではいられない",
        explanation: "감정이나 충동을 억누르기 어려워 어떤 행동을 하게 된다는 뜻이에요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 3, image: "assets/source/n3_grammar-p003.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～ないではいられない"],
        examples: [{ japanese: "それを聞いて笑わないではいられなかった。", reading: "それをきいてわらわないではいられなかった。", translation: "그 말을 듣고 웃음을 참을 수 없었다." }]
    },
    {
        id: "grammar-native-041", level: "N3", pattern: "あげる", meaning: "주다",
        connection: "주는 사람 + が / 받는 사람 + に / 물건 + を + あげる",
        explanation: "내가 다른 사람에게 주거나, 제삼자 사이에서 물건이 주어지는 일을 말해요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 3, image: "assets/source/n3_grammar-p003.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["あげる"],
        examples: [{ japanese: "私は友だちにケーキをあげました。", reading: "わたしはともだちにけーきをあげました。", translation: "저는 친구에게 케이크를 주었습니다." }]
    },
    {
        id: "grammar-native-042", level: "N3", pattern: "くれる", meaning: "나 또는 내 쪽 사람에게 주다",
        connection: "주는 사람 + が / 받는 사람 + に / 물건 + を + くれる",
        explanation: "다른 사람이 나나 내 쪽 사람에게 무언가를 줄 때 써요. 주는 사람이 주어예요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 3, image: "assets/source/n3_grammar-p003.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["くれる"],
        examples: [{ japanese: "ジョンさんは私に英語の本をくれました。", reading: "じょんさんはわたしにえいごのほんをくれました。", translation: "존 씨가 저에게 영어 책을 주었습니다." }]
    },
    {
        id: "grammar-native-043", level: "N3", pattern: "もらう", meaning: "받다",
        connection: "받는 사람 + が / 주는 사람 + に 또는 から / 물건 + を + もらう",
        explanation: "무언가를 받은 사람의 입장에서 말해요. 받는 사람이 주어예요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 3, image: "assets/source/n3_grammar-p003.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["もらう"],
        examples: [{ japanese: "私は友だちにめずらしい切手をもらいました。", reading: "わたしはともだちにめずらしいきってをもらいました。", translation: "저는 친구에게서 희귀한 우표를 받았습니다." }]
    },
    {
        id: "grammar-native-048", level: "N3", pattern: "～てさしあげる", meaning: "~해 드리다",
        connection: "동사 て형 + さしあげる",
        explanation: "다른 사람을 위해 한 행동을 겸손하게 표현해요. 상대에게 직접 제안할 때는 생색내는 말처럼 들릴 수 있어요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～てさしあげる"],
        examples: [{ japanese: "私はおばあさんの荷物を持ってさしあげました。", reading: "わたしはおばあさんのにもつをもってさしあげました。", translation: "저는 할머니의 짐을 들어 드렸습니다." }]
    },
    {
        id: "grammar-native-049", level: "N3", pattern: "～てくださる", meaning: "~해 주시다",
        connection: "동사 て형 + くださる",
        explanation: "나나 내 쪽 사람을 위해 행동해 준 사람을 높이는 표현이에요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～てくださる"],
        examples: [{ japanese: "山田先生は、私の話をよく聞いてくださいました。", reading: "やまだせんせいは、わたしのはなしをよくきいてくださいました。", translation: "야마다 선생님은 제 이야기를 잘 들어 주셨습니다." }]
    },
    {
        id: "grammar-native-050", level: "N3", pattern: "～ていただく", meaning: "~해 주시는 도움을 받다",
        connection: "(행동을 해 준 사람 + に) + 동사 て형 + いただく",
        explanation: "도움을 받은 쪽에서 겸손하게 말하는 표현이에요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～ていただく"],
        examples: [{ japanese: "分からない言葉を先生に教えていただきました。", reading: "わからないことばをせんせいにおしえていただきました。", translation: "모르는 단어를 선생님께 배웠습니다." }]
    },
    {
        id: "grammar-native-051", level: "N3", pattern: "～てください", meaning: "~해 주세요",
        connection: "동사 て형 + ください",
        explanation: "상대에게 어떤 행동을 부탁하거나 방법을 안내할 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～てください"],
        examples: [{ japanese: "この漢字の読み方を教えてください。", reading: "このかんじのよみかたをおしえてください。", translation: "이 한자를 어떻게 읽는지 알려 주세요." }]
    },
    {
        id: "grammar-native-053", level: "N3", pattern: "～てくれますか", meaning: "~해 줄 수 있나요?",
        connection: "동사 て형 + くれますか",
        explanation: "상대가 나를 위해 어떤 행동을 해 줄 수 있는지 물어서 부탁해요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～てくれますか"],
        examples: [{ japanese: "すみませんが、この手紙も出してきてくれますか。", reading: "すみませんが、このてがみもだしてきてくれますか。", translation: "죄송하지만 이 편지도 부쳐 주실래요?" }]
    },
    {
        id: "grammar-native-054", level: "N3", pattern: "～てくださいますか", meaning: "~해 주시겠습니까?",
        connection: "동사 て형 + くださいますか",
        explanation: "상대를 높이면서 어떤 행동을 해 주실지 물어요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～てくださいますか"],
        examples: [{ japanese: "もう一度言ってくださいますか。", reading: "もういちどいってくださいますか。", translation: "한 번 더 말씀해 주시겠습니까?" }]
    },
    {
        id: "grammar-native-055", level: "N3", pattern: "～てもらえませんか", meaning: "~해 주실 수 있나요?",
        connection: "동사 て형 + もらえませんか",
        explanation: "도움을 받을 수 있는지 부정 의문형으로 물어서 부드럽게 부탁해요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～てもらえませんか"],
        examples: [{ japanese: "少し静かにしてもらえませんか。", reading: "すこししずかにしてもらえませんか。", translation: "조금 조용히 해 주실 수 있나요?" }]
    },
    {
        id: "grammar-native-056", level: "N3", pattern: "～ていただけませんか", meaning: "~해 주실 수 있으시겠습니까?",
        connection: "동사 て형 + いただけませんか",
        explanation: "도움을 받을 수 있을지 겸손한 표현으로 정중하게 부탁해요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～ていただけませんか"],
        examples: [{ japanese: "窓をしめていただけませんか。", reading: "まどをしめていただけませんか。", translation: "창문을 닫아 주시겠습니까?" }]
    },
    {
        id: "grammar-native-057", level: "N3", pattern: "～う/～よう", meaning: "~하자, ~해야겠다",
        connection: "5단 동사는 끝 음을 お단으로 바꾸고 う / 1단 동사는 끝 る를 빼고 よう / する → しよう, 来る → 来よう",
        explanation: "동사의 의지형이에요. 자신의 결심을 나타내거나 함께 행동하자고 제안할 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～う/～よう"],
        examples: [{ japanese: "天気予報をみて、出かけるかどうかを決めよう。", reading: "てんきよほうをみて、でかけるかどうかをきめよう。", translation: "일기예보를 보고 나갈지 말지 결정하자." }]
    },
    {
        id: "grammar-native-058", level: "N3", pattern: "～う/～ようと思う", meaning: "~하려고 생각하다",
        connection: "동사 의지형 + と思う",
        explanation: "앞으로 할 행동에 대한 자신의 의향을 말해요. 스피드 문법 005번과 같은 문형이고 여기에는 필수 문법 교재의 예문을 넣었어.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～う/～ようと思う"],
        examples: [{ japanese: "その本は図書館で借りようと思います。", reading: "そのほんはとしょかんでかりようとおもいます。", translation: "그 책은 도서관에서 빌릴 생각입니다." }]
    },{
        id: "grammar-native-059", level: "N3", pattern: "～う/～ようとする", meaning: "~하려고 하다",
        connection: "동사 의지형 + とする",
        explanation: "행동을 시도하거나 막 시작하려는 상황을 나타내요. 예문에서는 집을 나서려던 순간에 전화가 왔어요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 4, image: "assets/source/n3_grammar-p004.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～う/～ようとする"],
        examples: [{ japanese: "家を出ようとしたとき、電話がかかってきました。", reading: "いえをでようとしたとき、でんわがかかってきました。", translation: "집을 나서려던 때에 전화가 왔습니다." }]
    },
    {
        id: "grammar-native-064", level: "N3", pattern: "～なさい", meaning: "~해라, ~하렴",
        connection: "동사 ます형에서 ます를 뺀 형태 + なさい",
        explanation: "부모나 교사가 아이나 학생에게 지시할 때 자주 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 5, image: "assets/source/n3_grammar-p005.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～なさい"],
        examples: [{ japanese: "ここをよく読んでみなさい。", reading: "ここをよくよんでみなさい。", translation: "이 부분을 잘 읽어 보렴." }]
    },
    {
        id: "grammar-native-073", level: "N3", pattern: "～だろう/～でしょう", meaning: "~일 것이다, ~겠지요",
        connection: "보통형 + だろう 또는 でしょう / 명사·な형용사의 현재 긍정형은 だ 없이 붙임",
        explanation: "앞으로 일어날 일이나 확실하지 않은 상황을 예상해요. でしょう는 더 정중한 형태예요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 6, image: "assets/source/n3_grammar-p006.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～だろう/～でしょう"],
        examples: [{ japanese: "この薬を飲めば、すぐ治るだろう。", reading: "このくすりをのめば、すぐなおるだろう。", translation: "이 약을 먹으면 곧 나을 것이다." }]
    },
    {
        id: "grammar-native-080", level: "N3", pattern: "～に代わって", meaning: "~을 대신해서",
        connection: "명사 + に代わって",
        explanation: "다른 사람을 대신해 그 사람의 역할을 맡을 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 7, image: "assets/source/n3_grammar-p007.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～に代わって"],
        examples: [{ japanese: "社長にかわって田中部長があいさつをした。", reading: "しゃちょうにかわってたなかぶちょうがあいさつをした。", translation: "사장을 대신해 다나카 부장이 인사했다." }]
    },
    {
        id: "grammar-native-082", level: "N3", pattern: "～に加えて", meaning: "~에 더해",
        connection: "명사 + に加えて",
        explanation: "이미 언급한 것에 다른 것을 더할 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 7, image: "assets/source/n3_grammar-p007.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～に加えて"],
        examples: [{ japanese: "電車代にくわえて、バス代もあがってしまった。", reading: "でんしゃだいにくわえて、ばすだいもあがってしまった。", translation: "전철 요금에 더해 버스 요금도 올라 버렸다." }]
    },
    {
        id: "grammar-native-085", level: "N3", pattern: "～に関して", meaning: "~에 관해서",
        connection: "명사 + に関して / 명사를 꾸밀 때는 に関する + 명사",
        explanation: "말하거나 질문하는 주제를 나타내요. 발표나 안내처럼 격식 있는 상황에서도 자주 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 7, image: "assets/source/n3_grammar-p007.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～に関して"],
        examples: [{ japanese: "発表の内容に関して、何か質問はありませんか。", reading: "はっぴょうのないようにかんして、なにかしつもんはありませんか。", translation: "발표 내용에 관해 질문이 있으신가요?" }]
    },
    {
        id: "grammar-native-088", level: "N3", pattern: "～によると・～によれば", meaning: "~에 따르면",
        connection: "정보 출처를 나타내는 명사 + によると 또는 によれば",
        explanation: "뒤에 전할 정보를 어디서 얻었는지 밝혀요. 예문에서 정보의 출처는 일기예보예요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～によると・～によれば"],
        examples: [{ japanese: "天気予報によると、大雨が降るそうです。", reading: "てんきよほうによると、おおあめがふるそうです。", translation: "일기예보에 따르면 큰비가 온다고 합니다." }]
    },
    {
        id: "grammar-native-089", level: "N3", pattern: "～から～にかけて", meaning: "~부터 ~에 걸쳐",
        connection: "시간·장소 A + から + 시간·장소 B + にかけて",
        explanation: "시간이나 장소의 대략적인 범위를 나타내요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～から～にかけて"],
        examples: [{ japanese: "この辺は、春から夏にかけて、花がたくさん咲く。", reading: "このへんは、はるからなつにかけて、はながたくさんさく。", translation: "이 근처는 봄부터 여름에 걸쳐 꽃이 많이 핀다." }]
    },
    {
        id: "grammar-native-090", level: "N3", pattern: "～にわたって", meaning: "~에 걸쳐",
        connection: "기간이나 범위를 나타내는 명사 + にわたって",
        explanation: "어떤 일이 이어진 기간이나 영향을 미친 범위 전체를 나타내요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～にわたって"],
        examples: [{ japanese: "一週間にわたって試験が行われた。", reading: "いっしゅうかんにわたってしけんがおこなわれた。", translation: "일주일에 걸쳐 시험이 치러졌다." }]
    },
    {
        id: "grammar-native-091", level: "N3", pattern: "～に違いない", meaning: "틀림없이 ~이다",
        connection: "동사·い형용사 보통형 + に違いない / 명사·な형용사의 현재 긍정형은 だ 없이 붙임",
        explanation: "정황을 보고 거의 확실하다고 판단할 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～に違いない"],
        examples: [{ japanese: "電気が消えているから、もう寝ているに違いない。", reading: "でんきがきえているから、もうねているにちがいない。", translation: "불이 꺼져 있으니 틀림없이 벌써 자고 있을 것이다." }]
    },
    {
        id: "grammar-native-093", level: "N3", pattern: "～を込めて", meaning: "~을 담아서",
        connection: "마음·감정 등을 나타내는 명사 + を込めて",
        explanation: "어떤 행동에 마음이나 감정을 담는다는 뜻이에요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～を込めて"],
        examples: [{ japanese: "心を込めてプレゼントを選んだ。", reading: "こころをこめてぷれぜんとをえらんだ。", translation: "마음을 담아 선물을 골랐다." }]
    },
    {
        id: "grammar-native-094", level: "N3", pattern: "～を通じて・～を通して", meaning: "~을 통해, ~동안 내내",
        connection: "수단·매개 또는 기간을 나타내는 명사 + を通じて 또는 を通して",
        explanation: "어떤 과정이나 매개를 통해 이루어진 일을 말해요. 기간을 나타내는 말과 쓰면 그 기간 전체를 뜻할 수도 있어요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～を通じて・～を通して"],
        examples: [{ japanese: "読書を通じて知識を得る。", reading: "どくしょをつうじてちしきをえる。", translation: "독서를 통해 지식을 얻는다." }]
    },
    {
        id: "grammar-native-095", level: "N3", pattern: "～をめぐって", meaning: "~을 둘러싸고",
        connection: "쟁점이나 화제가 되는 명사 + をめぐって",
        explanation: "어떤 문제를 중심으로 논의나 갈등이 벌어질 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～をめぐって"],
        examples: [{ japanese: "親の遺産をめぐって兄弟が争っている。", reading: "おやのいさんをめぐってきょうだいがあらそっている。", translation: "부모의 유산을 둘러싸고 형제들이 다투고 있다." }]
    },
    {
        id: "grammar-native-098", level: "N3", pattern: "～ことがある", meaning: "때때로 ~할 때가 있다",
        connection: "동사 사전형·ない형 + ことがある",
        explanation: "어떤 행동이나 상황이 가끔 일어난다는 뜻이에요. 동사 た형에 붙이면 과거 경험을 나타내요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～ことがある"],
        examples: [{ japanese: "ときどき日本の歌を歌うことがあります。", reading: "ときどきにほんのうたをうたうことがあります。", translation: "가끔 일본 노래를 부를 때가 있습니다." }]
    },
    {
        id: "grammar-native-101", level: "N3", pattern: "～ことにしている", meaning: "~하기로 하고 있다",
        connection: "동사 사전형·ない형 + ことにしている",
        explanation: "자신이 정한 행동 원칙을 꾸준히 지키고 있다는 뜻이에요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～ことにしている"],
        examples: [{ japanese: "私は６時に起きることにしている。", reading: "わたしはろくじにおきることにしている。", translation: "나는 6시에 일어나기로 정해 두고 있다." }]
    },
    {
        id: "grammar-native-103", level: "N3", pattern: "～ということだ", meaning: "~라고 한다, ~라는 뜻이다",
        connection: "인용하거나 해석할 내용 + ということだ",
        explanation: "들은 내용을 전달하거나 어떤 사실이 뜻하는 바를 정리할 때 써요. 예문은 들은 소식을 전하는 경우예요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 8, image: "assets/source/n3_grammar-p008.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～ということだ"],
        examples: [{ japanese: "来月から電車代があがるということだ。", reading: "らいげつからでんしゃだいがあがるということだ。", translation: "다음 달부터 전철 요금이 오른다고 한다." }]
    },
    {
        id: "grammar-native-104", level: "N3", pattern: "ところ", meaning: "~하려는 참, ~하는 중, 막 ~한 참",
        connection: "동사 사전형·ている형·た형 + ところだ",
        explanation: "행동이 시작되기 직전인지, 진행 중인지, 막 끝났는지 나타내요. 아래는 학습용 예문이에요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["ところ"],
        examples: [
            { japanese: "これから駅に向かうところです。", reading: "これからえきにむかうところです。", translation: "이제 역으로 가려는 참입니다." },
            { japanese: "今、駅に向かっているところです。", reading: "いま、えきにむかっているところです。", translation: "지금 역으로 가는 중입니다." },
            { japanese: "今、駅に着いたところです。", reading: "いま、えきについたところです。", translation: "지금 막 역에 도착했습니다." }
        ]
    },
    {
        id: "grammar-native-108", level: "N3", pattern: "わけ", meaning: "이유, 사정, 결론",
        connection: "앞의 설명에서 결론을 이끌 때는 동사 보통형 + わけだ",
        explanation: "뒤늦게 이유를 이해하거나 앞의 사실로부터 결론을 이끌 때 わけだ를 써요. 아래는 학습용 예문이에요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["わけ"],
        examples: [{ japanese: "今日は祝日か。店が閉まっているわけだ。", reading: "きょうはしゅくじつか。みせがしまっているわけだ。", translation: "오늘이 공휴일이구나. 그래서 가게가 문을 닫았군." }]
    },
    {
        id: "grammar-native-109", level: "N3", pattern: "～わけがない", meaning: "~할 리가 없다",
        connection: "동사·い형용사 보통형 + わけがない",
        explanation: "상황이나 근거를 따져 볼 때 어떤 일이 가능할 리 없다고 강하게 판단해요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～わけがない"],
        examples: [{ japanese: "勉強もしないで試験に受かるわけがない。", reading: "べんきょうもしないでしけんにうかるわけがない。", translation: "공부도 하지 않고 시험에 붙을 리가 없다." }]
    },
    {
        id: "grammar-native-110", level: "N3", pattern: "～わけにはいかない", meaning: "사정상 ~할 수 없다",
        connection: "동사 사전형 + わけにはいかない",
        explanation: "책임이나 상황을 생각하면 어떤 행동을 하기 곤란하다는 뜻이에요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～わけにはいかない"],
        examples: [{ japanese: "明日試験があるので、遊ぶわけにはいかない。", reading: "あしたしけんがあるので、あそぶわけにはいかない。", translation: "내일 시험이 있어서 놀 수는 없다." }]
    },
    {
        id: "grammar-native-111", level: "N3", pattern: "もの", meaning: "것, 물건",
        connection: "동사 보통형 + もの / な형용사 어간 + な + もの",
        explanation: "앞에서 설명한 특징에 해당하는 물건이나 대상을 가리켜요. 아래는 학습용 예문이에요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["もの"],
        examples: [{ japanese: "旅行に必要なものをかばんに入れた。", reading: "りょこうにひつようなものをかばんにいれた。", translation: "여행에 필요한 물건을 가방에 넣었다." }]
    },
    {
        id: "grammar-native-112", level: "N3", pattern: "～ものだ", meaning: "~하는 법이다, ~해야 하는 법이다",
        connection: "동사 사전형·ない형 + ものだ",
        explanation: "일반적으로 그렇다고 여기는 사실이나 마땅히 지켜야 할 일을 말해요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～ものだ"],
        examples: [{ japanese: "約束は守るものだ。", reading: "やくそくはまもるものだ。", translation: "약속은 지키는 법이다." }]
    },
    {
        id: "grammar-native-113", level: "N3", pattern: "～たものだ", meaning: "예전에 곧잘 ~하곤 했다",
        connection: "동사 た형 + ものだ",
        explanation: "예전에 자주 했던 일을 회상할 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～たものだ"],
        examples: [{ japanese: "小さい頃、よく公園で遊んだものだ。", reading: "ちいさいころ、よくこうえんであそんだものだ。", translation: "어렸을 때는 공원에서 자주 놀곤 했다." }]
    },
    {
        id: "grammar-native-114", level: "N3", pattern: "～間", meaning: "~하는 동안",
        connection: "동사 ている형 + 間 / 기간을 나타내는 명사 + の間",
        explanation: "어떤 행동이나 상태가 이어지는 기간을 나타내요. 예문에서는 여름방학 동안 시골에서 지냈어요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～間"],
        examples: [{ japanese: "夏休みの間、田舎で過ごした。", reading: "なつやすみのあいだ、いなかですごした。", translation: "여름방학 동안 시골에서 지냈다." }]
    },
    {
        id: "grammar-native-117", level: "N3", pattern: "～かわり(に)", meaning: "~하는 대신에",
        connection: "동사 보통형 + かわりに / 명사 + のかわりに",
        explanation: "원래 하려던 행동이나 쓰려던 대상을 다른 것으로 바꿀 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～かわり(に)"],
        examples: [{ japanese: "手紙を出すかわりに電話をした。", reading: "てがみをだすかわりにでんわをした。", translation: "편지를 보내는 대신 전화했다." }]
    },
    {
        id: "grammar-native-118", level: "N3", pattern: "～とおり(に)", meaning: "~하는 대로, ~와 똑같이",
        connection: "동사 사전형·た형 + とおりに / 명사 + のとおりに 또는 명사 + どおりに",
        explanation: "지시나 예시와 같은 방식으로 행동할 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～とおり(に)"],
        examples: [{ japanese: "私の言うとおりにすれば大丈夫だよ。", reading: "わたしのいうとおりにすればだいじょうぶだよ。", translation: "내가 말하는 대로 하면 괜찮아." }]
    },
    {
        id: "grammar-native-119", level: "N3", pattern: "～最中(に)", meaning: "한창 ~하는 중에",
        connection: "동사 ている형 + 最中に / 명사 + の最中に",
        explanation: "어떤 행동이 한창 진행되는 도중에 다른 일이 생겼을 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 9, image: "assets/source/n3_grammar-p009.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～最中(に)"],
        examples: [{ japanese: "食事の最中に電話がかかってきた。", reading: "しょくじのさいちゅうにでんわがかかってきた。", translation: "한창 식사하는 중에 전화가 왔다." }]
    },
    {
        id: "grammar-native-123", level: "N3", pattern: "～くせに", meaning: "~하면서도, ~인 주제에",
        connection: "동사·い형용사 보통형 / な형용사 어간 + な / 명사 + の 뒤에 くせに",
        explanation: "앞의 사실을 알면서도 그에 어긋나는 행동을 한다고 비판할 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 10, image: "assets/source/n3_grammar-p010.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～くせに"],
        examples: [{ japanese: "あの子は自分が悪いくせに、いつも人のせいにする。", reading: "あのこはじぶんがわるいくせに、いつもひとのせいにする。", translation: "저 아이는 자기가 잘못했으면서도 늘 남 탓을 한다." }]
    },
    {
        id: "grammar-native-124", level: "N3", pattern: "～ついでに", meaning: "~하는 김에",
        connection: "동사 사전형·た형 + ついでに / 명사 + のついでに",
        explanation: "주된 일을 하는 기회에 다른 일도 함께 처리할 때 써요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 10, image: "assets/source/n3_grammar-p010.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～ついでに"],
        examples: [{ japanese: "買い物のついでに、本屋に寄ってみた。", reading: "かいもののついでに、ほんやによってみた。", translation: "장 보러 간 김에 서점에 들러 봤다." }]
    },
    {
        id: "grammar-native-125", level: "N3", pattern: "～上に", meaning: "~한 데다, ~할 뿐만 아니라",
        connection: "동사·い형용사 보통형 / な형용사 어간 + な / 명사 + の 또는 である 뒤에 上に",
        explanation: "앞에 말한 상황이나 특징에 다른 사실을 더해요. 예문에서는 비가 오는 데다 바람도 불어요.",
        sources: [{ file: "n3_grammar.pdf", pdfPage: 10, image: "assets/source/n3_grammar-p010.jpg", kind: "필수 문법·예문" }],
        searchTerms: ["～上に"],
        examples: [{ japanese: "雨が降っている上に、風も吹いている。", reading: "あめがふっているうえに、かぜもふいている。", translation: "비가 오는 데다 바람도 불고 있다." }]
    },{"id":"grammar-native-126","level":"N3","pattern":"～おそれがある","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～おそれがある"]},{"id":"grammar-native-129","level":"N3","pattern":"～一方だ","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～一方だ"]},{"id":"grammar-native-130","level":"N3","pattern":"～がち","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～がち"]},{"id":"grammar-native-131","level":"N3","pattern":"～がる","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～がる"]},{"id":"grammar-native-132","level":"N3","pattern":"～ごとに","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～ごとに"]},{"id":"grammar-native-133","level":"N3","pattern":"～さ","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～さ"]},{"id":"grammar-native-134","level":"N3","pattern":"～中","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～中"]},{"id":"grammar-native-135","level":"N3","pattern":"～だらけ","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～だらけ"]},{"id":"grammar-native-137","level":"N3","pattern":"～というと・～といえば","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～というと・～といえば"]},{"id":"grammar-native-138","level":"N3","pattern":"～とすれば・～としたら","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～とすれば・～としたら"]},{"id":"grammar-native-140","level":"N3","pattern":"～にかぎり","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～にかぎり"]},{"id":"grammar-native-142","level":"N3","pattern":"～はもちろん","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":10,"image":"assets/source/n3_grammar-p010.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～はもちろん"]},{"id":"grammar-native-143","level":"N3","pattern":"～たとたん(に)","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～たとたん(に)"]},{"id":"grammar-native-144","level":"N3","pattern":"～まい","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～まい"]},{"id":"grammar-native-145","level":"N3","pattern":"～で","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～で"]},{"id":"grammar-native-146","level":"N3","pattern":"～に","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～に"]},{"id":"grammar-native-147","level":"N3","pattern":"～から","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～から"]},{"id":"grammar-native-149","level":"N3","pattern":"～かどうか","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～かどうか"]},{"id":"grammar-native-150","level":"N3","pattern":"～ので","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～ので"]},{"id":"grammar-native-151","level":"N3","pattern":"～のに","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":11,"image":"assets/source/n3_grammar-p011.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～のに"]},{"id":"grammar-native-152","level":"N3","pattern":"～でも","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～でも"]},{"id":"grammar-native-153","level":"N3","pattern":"～まで","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～まで"]},{"id":"grammar-native-154","level":"N3","pattern":"～までに","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～までに"]},{"id":"grammar-native-155","level":"N3","pattern":"～くらい・～ぐらい","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～くらい・～ぐらい"]},{"id":"grammar-native-156","level":"N3","pattern":"～とか","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～とか"]},{"id":"grammar-native-157","level":"N3","pattern":"～こそ","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～こそ"]},{"id":"grammar-native-158","level":"N3","pattern":"～ずつ","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～ずつ"]},{"id":"grammar-native-160","level":"N3","pattern":"～ほど","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～ほど"]},{"id":"grammar-native-163","level":"N3","pattern":"～だけ","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～だけ"]},{"id":"grammar-native-165","level":"N3","pattern":"～しか","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～しか"]},{"id":"grammar-native-166","level":"N3","pattern":"～など","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～など"]},{"id":"grammar-native-167","level":"N3","pattern":"～ばかり","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～ばかり"]},{"id":"grammar-native-168","level":"N3","pattern":"～ばかりだ","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":12,"image":"assets/source/n3_grammar-p012.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～ばかりだ"]},{"id":"grammar-native-169","level":"N3","pattern":"～てばかり","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～てばかり"]},{"id":"grammar-native-170","level":"N3","pattern":"～ばかりでなく","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～ばかりでなく"]},{"id":"grammar-native-171","level":"N3","pattern":"～さえ","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～さえ"]},{"id":"grammar-native-172","level":"N3","pattern":"～さえ～ば","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["～さえ～ば"]},{"id":"grammar-native-174","level":"N3","pattern":"もし","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["もし"]},{"id":"grammar-native-175","level":"N3","pattern":"どんなに","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["どんなに"]},{"id":"grammar-native-176","level":"N3","pattern":"いくら","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["いくら"]},{"id":"grammar-native-177","level":"N3","pattern":"たとえ","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["たとえ"]},{"id":"grammar-native-178","level":"N3","pattern":"いまにも","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["いまにも"]},{"id":"grammar-native-179","level":"N3","pattern":"たぶん","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["たぶん"]},{"id":"grammar-native-180","level":"N3","pattern":"まるで","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["まるで"]},{"id":"grammar-native-181","level":"N3","pattern":"もしかすると・もしかしたら","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["もしかすると・もしかしたら"]},{"id":"grammar-native-182","level":"N3","pattern":"きっと","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["きっと"]},{"id":"grammar-native-183","level":"N3","pattern":"ぜひ","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":13,"image":"assets/source/n3_grammar-p013.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["ぜひ"]},{"id":"grammar-native-184","level":"N3","pattern":"あまり","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["あまり"]},{"id":"grammar-native-185","level":"N3","pattern":"まったく","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["まったく"]},{"id":"grammar-native-186","level":"N3","pattern":"ほとんど","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["ほとんど"]},{"id":"grammar-native-187","level":"N3","pattern":"なかなか","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["なかなか"]},{"id":"grammar-native-188","level":"N3","pattern":"決して","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["決して"]},{"id":"grammar-native-189","level":"N3","pattern":"めったに","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["めったに"]},{"id":"grammar-native-190","level":"N3","pattern":"必ずしも","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["必ずしも"]},{"id":"grammar-native-191","level":"N3","pattern":"だから","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["だから"]},{"id":"grammar-native-192","level":"N3","pattern":"したがって","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["したがって"]},{"id":"grammar-native-193","level":"N3","pattern":"それで","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["それで"]},{"id":"grammar-native-194","level":"N3","pattern":"すると","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["すると"]},{"id":"grammar-native-195","level":"N3","pattern":"しかし","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["しかし"]},{"id":"grammar-native-196","level":"N3","pattern":"けれども","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["けれども"]},{"id":"grammar-native-197","level":"N3","pattern":"だが","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["だが"]},{"id":"grammar-native-198","level":"N3","pattern":"ところが","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["ところが"]},{"id":"grammar-native-199","level":"N3","pattern":"それなのに","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":14,"image":"assets/source/n3_grammar-p014.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["それなのに"]},{"id":"grammar-native-200","level":"N3","pattern":"それでも・でも","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["それでも・でも"]},{"id":"grammar-native-201","level":"N3","pattern":"それに","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["それに"]},{"id":"grammar-native-202","level":"N3","pattern":"そのうえ","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["そのうえ"]},{"id":"grammar-native-203","level":"N3","pattern":"なぜなら","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["なぜなら"]},{"id":"grammar-native-204","level":"N3","pattern":"ところで","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["ところで"]},{"id":"grammar-native-205","level":"N3","pattern":"それでは・では","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["それでは・では"]},{"id":"grammar-native-206","level":"N3","pattern":"または","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["または"]},{"id":"grammar-native-207","level":"N3","pattern":"それとも","meaning":"","sources":[{"file":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","kind":"필수 문법·예문"}],"examples":[{"format":"source-page","sourceFile":"n3_grammar.pdf","pdfPage":15,"image":"assets/source/n3_grammar-p015.jpg","text":null,"translation":null}],"reviewStatus":"필수 문법 원본 표시","searchTerms":["それとも"]}];
