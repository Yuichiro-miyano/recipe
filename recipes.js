/**
 * レシピデータベース
 * 各レシピは以下のプロパティを持つ:
 *   name: 料理名
 *   icon: 絵文字アイコン
 *   mood: 対応する気分の配列
 *   time: 調理時間(分)
 *   servings: 基本人数
 *   ingredients: [{name, amount, unit}] の配列 (amountは基本人数分)
 *   steps: 手順の配列
 */
const RECIPES = [
    // === がっつり ===
    {
        name: "鶏の照り焼き",
        icon: "🍗",
        mood: ["がっつり"],
        time: 25,
        servings: 2,
        ingredients: [
            { name: "鶏肉", amount: 300, unit: "g" },
            { name: "しょうが", amount: 1, unit: "かけ" },
            { name: "にんにく", amount: 1, unit: "かけ" },
            { name: "ねぎ", amount: 1, unit: "本" },
            { name: "醤油", amount: 3, unit: "大さじ" },
            { name: "みりん", amount: 2, unit: "大さじ" },
            { name: "砂糖", amount: 1, unit: "大さじ" },
            { name: "サラダ油", amount: 1, unit: "大さじ" }
        ],
        steps: [
            "鶏肉の厚い部分を開いて均一にし、フォークで数か所穴を開ける。",
            "醤油・みりん・砂糖を混ぜてタレを作る。",
            "フライパンに油を熱し、鶏肉を皮目から中火で焼く（約5分）。",
            "裏返してさらに3分焼き、余分な油をキッチンペーパーで拭く。",
            "タレを回し入れ、煮詰めながら鶏肉に絡める。",
            "照りが出たら取り出し、食べやすい大きさに切って盛り付ける。薄切りのねぎを添える。"
        ]
    },
    {
        name: "豚のしょうが焼き",
        icon: "🥩",
        mood: ["がっつり"],
        time: 20,
        servings: 2,
        ingredients: [
            { name: "豚肉", amount: 250, unit: "g" },
            { name: "玉ねぎ", amount: 1, unit: "個" },
            { name: "しょうが", amount: 1, unit: "かけ" },
            { name: "キャベツ", amount: 3, unit: "枚" },
            { name: "醤油", amount: 2, unit: "大さじ" },
            { name: "みりん", amount: 2, unit: "大さじ" },
            { name: "酒", amount: 1, unit: "大さじ" },
            { name: "サラダ油", amount: 1, unit: "大さじ" }
        ],
        steps: [
            "しょうがをすりおろす。玉ねぎは薄切り、キャベツは千切りにする。",
            "醤油・みりん・酒・おろししょうがを混ぜてタレを作る。",
            "フライパンに油を熱し、豚肉を広げて中火で焼く。",
            "肉の色が変わったら玉ねぎを加え、しんなりするまで炒める。",
            "タレを加え、強火で絡めながら炒める。",
            "千切りキャベツと一緒に皿に盛り付ける。"
        ]
    },
    {
        name: "ハンバーグ",
        icon: "🍔",
        mood: ["がっつり"],
        time: 40,
        servings: 2,
        ingredients: [
            { name: "ひき肉", amount: 300, unit: "g" },
            { name: "玉ねぎ", amount: 0.5, unit: "個" },
            { name: "卵", amount: 1, unit: "個" },
            { name: "パン", amount: 1, unit: "枚" },
            { name: "牛乳", amount: 3, unit: "大さじ" },
            { name: "バター", amount: 10, unit: "g" },
            { name: "ケチャップ", amount: 3, unit: "大さじ" },
            { name: "ウスターソース", amount: 2, unit: "大さじ" },
            { name: "塩コショウ", amount: null, unit: "少々" }
        ],
        steps: [
            "玉ねぎをみじん切りにし、バターで透明になるまで炒め、冷ます。",
            "パンを細かくちぎり、牛乳に浸す。",
            "ボウルにひき肉・炒めた玉ねぎ・パン粥・卵・塩コショウを入れ、粘りが出るまでよく練る。",
            "2等分にし、空気を抜きながら小判型に成形する。中央をくぼませる。",
            "フライパンに油を熱し、中火で両面にしっかり焼き色をつける。",
            "蓋をして弱火で約8分蒸し焼きにする。竹串を刺して透明な肉汁が出ればOK。",
            "ケチャップとウスターソースを煮詰めてソースを作り、ハンバーグにかける。"
        ]
    },
    {
        name: "牛丼",
        icon: "🥘",
        mood: ["がっつり", "手軽"],
        time: 20,
        servings: 2,
        ingredients: [
            { name: "牛肉", amount: 250, unit: "g" },
            { name: "玉ねぎ", amount: 1, unit: "個" },
            { name: "しょうが", amount: 1, unit: "かけ" },
            { name: "ご飯", amount: 2, unit: "杯分" },
            { name: "醤油", amount: 3, unit: "大さじ" },
            { name: "みりん", amount: 2, unit: "大さじ" },
            { name: "酒", amount: 2, unit: "大さじ" },
            { name: "砂糖", amount: 1, unit: "大さじ" },
            { name: "水", amount: 100, unit: "ml" }
        ],
        steps: [
            "玉ねぎを薄切りにする。しょうがは千切りにする。",
            "鍋に水・醤油・みりん・酒・砂糖を入れて煮立てる。",
            "玉ねぎとしょうがを加え、中火で3分煮る。",
            "牛肉を広げながら加え、アクを取りながら5分ほど煮る。",
            "どんぶりにご飯を盛り、具材をのせて完成。お好みで紅しょうがを添える。"
        ]
    },
    // === さっぱり ===
    {
        name: "豆腐サラダ",
        icon: "🥗",
        mood: ["さっぱり", "手軽"],
        time: 10,
        servings: 2,
        ingredients: [
            { name: "豆腐", amount: 1, unit: "丁" },
            { name: "トマト", amount: 1, unit: "個" },
            { name: "キャベツ", amount: 3, unit: "枚" },
            { name: "ねぎ", amount: 0.5, unit: "本" },
            { name: "ごま油", amount: 1, unit: "大さじ" },
            { name: "醤油", amount: 1, unit: "大さじ" },
            { name: "酢", amount: 1, unit: "大さじ" }
        ],
        steps: [
            "豆腐を水切りし、食べやすい大きさに手でちぎる。",
            "トマトはくし切り、キャベツは一口大にちぎる。",
            "ねぎを小口切りにする。",
            "ごま油・醤油・酢を混ぜてドレッシングを作る。",
            "皿に野菜と豆腐を盛り、ドレッシングをかけてねぎを散らす。"
        ]
    },
    {
        name: "鮭のホイル焼き",
        icon: "🐟",
        mood: ["さっぱり", "おしゃれ"],
        time: 25,
        servings: 2,
        ingredients: [
            { name: "鮭", amount: 2, unit: "切れ" },
            { name: "玉ねぎ", amount: 0.5, unit: "個" },
            { name: "きのこ類", amount: 100, unit: "g" },
            { name: "バター", amount: 20, unit: "g" },
            { name: "レモン汁", amount: 1, unit: "大さじ" },
            { name: "塩コショウ", amount: null, unit: "少々" }
        ],
        steps: [
            "鮭に塩コショウをふる。玉ねぎは薄切り、きのこはほぐす。",
            "アルミホイルの上に玉ねぎを敷き、鮭をのせ、きのこを添える。",
            "バターをのせ、レモン汁をかける。",
            "ホイルをしっかり閉じ、フライパンに並べて蓋をする。",
            "中火で15分ほど蒸し焼きにして完成。"
        ]
    },
    {
        name: "冷やしうどん",
        icon: "🍜",
        mood: ["さっぱり", "手軽"],
        time: 15,
        servings: 2,
        ingredients: [
            { name: "うどん", amount: 2, unit: "玉" },
            { name: "卵", amount: 2, unit: "個" },
            { name: "ねぎ", amount: 0.5, unit: "本" },
            { name: "しょうが", amount: 1, unit: "かけ" },
            { name: "めんつゆ", amount: 200, unit: "ml" },
            { name: "氷", amount: null, unit: "適量" }
        ],
        steps: [
            "うどんを表示時間通りに茹で、冷水でしっかり締める。",
            "卵で温泉卵を作る（沸騰した湯に卵を入れ蓋をして12分放置）。",
            "ねぎを小口切り、しょうがをすりおろす。",
            "器にうどんを盛り、めんつゆをかける。",
            "温泉卵・ねぎ・おろししょうがをのせて完成。"
        ]
    },
    // === あったかい ===
    {
        name: "肉じゃが",
        icon: "🥘",
        mood: ["あったかい"],
        time: 35,
        servings: 2,
        ingredients: [
            { name: "豚肉", amount: 150, unit: "g" },
            { name: "じゃがいも", amount: 3, unit: "個" },
            { name: "にんじん", amount: 1, unit: "本" },
            { name: "玉ねぎ", amount: 1, unit: "個" },
            { name: "醤油", amount: 3, unit: "大さじ" },
            { name: "みりん", amount: 2, unit: "大さじ" },
            { name: "砂糖", amount: 1, unit: "大さじ" },
            { name: "だし汁", amount: 300, unit: "ml" },
            { name: "サラダ油", amount: 1, unit: "大さじ" }
        ],
        steps: [
            "じゃがいもは皮をむき一口大に切り水にさらす。にんじんは乱切り、玉ねぎはくし切り。",
            "鍋に油を熱し、豚肉を炒める。色が変わったら野菜を加えて炒める。",
            "だし汁を加えて煮立て、アクを取る。",
            "醤油・みりん・砂糖を加え、落し蓋をして中火で20分煮る。",
            "じゃがいもに竹串がすっと通ればOK。5分ほど置いて味を染み込ませる。"
        ]
    },
    {
        name: "白菜と豚バラのミルフィーユ鍋",
        icon: "🍲",
        mood: ["あったかい"],
        time: 25,
        servings: 2,
        ingredients: [
            { name: "豚肉", amount: 200, unit: "g" },
            { name: "白菜", amount: 0.25, unit: "株" },
            { name: "しょうが", amount: 1, unit: "かけ" },
            { name: "だし汁", amount: 400, unit: "ml" },
            { name: "醤油", amount: 1, unit: "大さじ" },
            { name: "酒", amount: 2, unit: "大さじ" },
            { name: "ポン酢", amount: null, unit: "適量" }
        ],
        steps: [
            "白菜の葉と豚肉を交互に重ね、5cm幅に切る。",
            "鍋に切った面を上にして隙間なく並べる。",
            "だし汁・醤油・酒・千切りのしょうがを加える。",
            "蓋をして中火で15〜20分、白菜がくたっとするまで煮る。",
            "ポン酢をつけていただく。"
        ]
    },
    {
        name: "クリームシチュー",
        icon: "🍛",
        mood: ["あったかい", "おしゃれ"],
        time: 40,
        servings: 2,
        ingredients: [
            { name: "鶏肉", amount: 200, unit: "g" },
            { name: "じゃがいも", amount: 2, unit: "個" },
            { name: "にんじん", amount: 1, unit: "本" },
            { name: "玉ねぎ", amount: 1, unit: "個" },
            { name: "牛乳", amount: 300, unit: "ml" },
            { name: "バター", amount: 20, unit: "g" },
            { name: "小麦粉", amount: 2, unit: "大さじ" },
            { name: "コンソメ", amount: 1, unit: "個" },
            { name: "水", amount: 200, unit: "ml" },
            { name: "塩コショウ", amount: null, unit: "少々" }
        ],
        steps: [
            "鶏肉は一口大、じゃがいも・にんじんは乱切り、玉ねぎはくし切りにする。",
            "鍋にバターを溶かし、鶏肉を炒める。色が変わったら野菜も加えて炒める。",
            "小麦粉をふり入れ、粉っぽさがなくなるまで炒める。",
            "水とコンソメを加え、煮立ったらアクを取り、蓋をして中火で15分煮る。",
            "牛乳を加えて弱火で5分煮込み、塩コショウで味を調える。"
        ]
    },
    // === ピリ辛 ===
    {
        name: "麻婆豆腐",
        icon: "🌶️",
        mood: ["ピリ辛", "がっつり"],
        time: 20,
        servings: 2,
        ingredients: [
            { name: "豆腐", amount: 1, unit: "丁" },
            { name: "ひき肉", amount: 150, unit: "g" },
            { name: "ねぎ", amount: 0.5, unit: "本" },
            { name: "にんにく", amount: 1, unit: "かけ" },
            { name: "しょうが", amount: 1, unit: "かけ" },
            { name: "豆板醤", amount: 1, unit: "大さじ" },
            { name: "醤油", amount: 1, unit: "大さじ" },
            { name: "鶏ガラスープ", amount: 150, unit: "ml" },
            { name: "片栗粉", amount: 1, unit: "大さじ" },
            { name: "ごま油", amount: 1, unit: "大さじ" }
        ],
        steps: [
            "豆腐をさいの目に切り、熱湯で2分茹でて水気を切る。",
            "にんにく・しょうが・ねぎをみじん切りにする。",
            "フライパンにごま油を熱し、にんにく・しょうが・豆板醤を弱火で炒める。",
            "ひき肉を加え、パラパラになるまで炒める。",
            "鶏ガラスープ・醤油を加えて煮立て、豆腐を入れて3分煮る。",
            "水溶き片栗粉でとろみをつけ、ねぎを散らして完成。"
        ]
    },
    {
        name: "キムチチゲ風スープ",
        icon: "🥘",
        mood: ["ピリ辛", "あったかい"],
        time: 20,
        servings: 2,
        ingredients: [
            { name: "豚肉", amount: 100, unit: "g" },
            { name: "豆腐", amount: 0.5, unit: "丁" },
            { name: "白菜", amount: 3, unit: "枚" },
            { name: "ねぎ", amount: 0.5, unit: "本" },
            { name: "卵", amount: 1, unit: "個" },
            { name: "にんにく", amount: 1, unit: "かけ" },
            { name: "キムチ", amount: 100, unit: "g" },
            { name: "味噌", amount: 1, unit: "大さじ" },
            { name: "ごま油", amount: 1, unit: "大さじ" },
            { name: "水", amount: 400, unit: "ml" }
        ],
        steps: [
            "豚肉は一口大、豆腐はさいの目、白菜はざく切り、ねぎは斜め切りにする。",
            "鍋にごま油を熱し、にんにくのみじん切りと豚肉を炒める。",
            "キムチを加えてさっと炒め、水を加えて煮立てる。",
            "白菜・豆腐を加え、味噌を溶き入れて5分煮る。",
            "卵を割り入れ、ねぎを散らして蓋をし、卵が半熟になったら完成。"
        ]
    },
    {
        name: "エビチリ",
        icon: "🦐",
        mood: ["ピリ辛", "おしゃれ"],
        time: 25,
        servings: 2,
        ingredients: [
            { name: "エビ", amount: 200, unit: "g" },
            { name: "ねぎ", amount: 0.5, unit: "本" },
            { name: "にんにく", amount: 1, unit: "かけ" },
            { name: "しょうが", amount: 1, unit: "かけ" },
            { name: "卵", amount: 1, unit: "個" },
            { name: "豆板醤", amount: 1, unit: "小さじ" },
            { name: "ケチャップ", amount: 3, unit: "大さじ" },
            { name: "鶏ガラスープ", amount: 100, unit: "ml" },
            { name: "片栗粉", amount: 1, unit: "大さじ" },
            { name: "ごま油", amount: 1, unit: "大さじ" }
        ],
        steps: [
            "エビの殻をむき、背わたを取り、片栗粉をまぶす。",
            "にんにく・しょうが・ねぎをみじん切りにする。",
            "フライパンにごま油を熱し、にんにく・しょうが・豆板醤を弱火で炒める。",
            "エビを加えて中火で炒め、色が変わったらケチャップ・鶏ガラスープを加える。",
            "煮立ったら水溶き片栗粉でとろみをつける。",
            "溶き卵をまわし入れ、ふんわり混ぜてねぎを散らす。"
        ]
    },
    // === おしゃれ ===
    {
        name: "カルボナーラ",
        icon: "🍝",
        mood: ["おしゃれ"],
        time: 20,
        servings: 2,
        ingredients: [
            { name: "パスタ", amount: 200, unit: "g" },
            { name: "ベーコン", amount: 80, unit: "g" },
            { name: "卵", amount: 2, unit: "個" },
            { name: "チーズ", amount: 40, unit: "g" },
            { name: "にんにく", amount: 1, unit: "かけ" },
            { name: "牛乳", amount: 50, unit: "ml" },
            { name: "塩コショウ", amount: null, unit: "少々" },
            { name: "オリーブオイル", amount: 1, unit: "大さじ" }
        ],
        steps: [
            "パスタをたっぷりの湯で表示時間通りに茹でる。",
            "ボウルに卵・すりおろしたチーズ・牛乳・塩コショウを混ぜてソースを作る。",
            "フライパンにオリーブオイルとにんにくスライスを弱火で炒め、香りが出たらベーコンを加える。",
            "茹で上がったパスタをフライパンに加え、火を止める。",
            "卵液を一気に加え、手早く混ぜる（余熱で火を通す）。",
            "器に盛り、黒こしょうをたっぷりかけて完成。"
        ]
    },
    {
        name: "トマトとチーズのカプレーゼ風",
        icon: "🍅",
        mood: ["おしゃれ", "さっぱり"],
        time: 10,
        servings: 2,
        ingredients: [
            { name: "トマト", amount: 2, unit: "個" },
            { name: "チーズ", amount: 100, unit: "g" },
            { name: "オリーブオイル", amount: 2, unit: "大さじ" },
            { name: "塩コショウ", amount: null, unit: "少々" }
        ],
        steps: [
            "トマトを5mm厚にスライスする。",
            "チーズも同じくらいの厚さにスライスする。",
            "トマトとチーズを交互に並べる。",
            "オリーブオイルをまわしかけ、塩コショウをふる。お好みで乾燥バジルを散らす。"
        ]
    },
    {
        name: "ほうれん草とベーコンのクリームパスタ",
        icon: "🍝",
        mood: ["おしゃれ", "あったかい"],
        time: 25,
        servings: 2,
        ingredients: [
            { name: "パスタ", amount: 200, unit: "g" },
            { name: "ベーコン", amount: 60, unit: "g" },
            { name: "ほうれん草", amount: 1, unit: "束" },
            { name: "にんにく", amount: 1, unit: "かけ" },
            { name: "牛乳", amount: 200, unit: "ml" },
            { name: "バター", amount: 15, unit: "g" },
            { name: "小麦粉", amount: 1, unit: "大さじ" },
            { name: "コンソメ", amount: 0.5, unit: "個" },
            { name: "塩コショウ", amount: null, unit: "少々" }
        ],
        steps: [
            "パスタを茹で始める。ほうれん草はざく切り、ベーコンは1cm幅に切る。",
            "フライパンにバターを溶かし、にんにくスライスとベーコンを炒める。",
            "ほうれん草を加えてさっと炒め、小麦粉をふり入れて絡める。",
            "牛乳を少しずつ加え、コンソメを溶かしてとろみがつくまで煮る。",
            "茹で上がったパスタを加えてよく和え、塩コショウで味を調える。"
        ]
    },
    // === 手軽 ===
    {
        name: "卵かけご飯（TKG）",
        icon: "🍚",
        mood: ["手軽"],
        time: 3,
        servings: 1,
        ingredients: [
            { name: "ご飯", amount: 1, unit: "杯分" },
            { name: "卵", amount: 1, unit: "個" },
            { name: "醤油", amount: 1, unit: "小さじ" }
        ],
        steps: [
            "あつあつのご飯を茶碗に盛る。",
            "卵を割り落とし、醤油をかける。",
            "よく混ぜていただく。お好みでねぎやごまをトッピング。"
        ]
    },
    {
        name: "ツナマヨトースト",
        icon: "🍞",
        mood: ["手軽"],
        time: 10,
        servings: 1,
        ingredients: [
            { name: "パン", amount: 1, unit: "枚" },
            { name: "ツナ缶", amount: 0.5, unit: "缶" },
            { name: "チーズ", amount: 1, unit: "枚" },
            { name: "マヨネーズ", amount: 1, unit: "大さじ" },
            { name: "塩コショウ", amount: null, unit: "少々" }
        ],
        steps: [
            "ツナの油を軽く切り、マヨネーズと塩コショウで和える。",
            "パンにツナマヨを塗り、チーズをのせる。",
            "トースターで3〜4分、チーズがとろけるまで焼く。"
        ]
    },
    {
        name: "チャーハン",
        icon: "🍳",
        mood: ["手軽", "がっつり"],
        time: 15,
        servings: 2,
        ingredients: [
            { name: "ご飯", amount: 2, unit: "杯分" },
            { name: "卵", amount: 2, unit: "個" },
            { name: "ねぎ", amount: 0.5, unit: "本" },
            { name: "ウインナー", amount: 3, unit: "本" },
            { name: "醤油", amount: 1, unit: "大さじ" },
            { name: "塩コショウ", amount: null, unit: "少々" },
            { name: "サラダ油", amount: 2, unit: "大さじ" }
        ],
        steps: [
            "ウインナーを小口切り、ねぎをみじん切りにする。",
            "フライパンに油を熱し、溶き卵を入れて手早く炒める。",
            "半熟のうちにご飯を加え、切るように炒める。",
            "ウインナーを加え、パラパラになるまで強火で炒める。",
            "醤油を鍋肌から回し入れ、ねぎ・塩コショウを加えてさっと混ぜる。"
        ]
    },
    {
        name: "もやしと卵の中華炒め",
        icon: "🥚",
        mood: ["手軽", "さっぱり"],
        time: 10,
        servings: 2,
        ingredients: [
            { name: "もやし", amount: 1, unit: "袋" },
            { name: "卵", amount: 2, unit: "個" },
            { name: "にんにく", amount: 1, unit: "かけ" },
            { name: "ごま油", amount: 1, unit: "大さじ" },
            { name: "鶏ガラスープの素", amount: 1, unit: "小さじ" },
            { name: "醤油", amount: 1, unit: "小さじ" },
            { name: "塩コショウ", amount: null, unit: "少々" }
        ],
        steps: [
            "卵を溶きほぐす。にんにくはみじん切りにする。",
            "フライパンにごま油を熱し、溶き卵をふんわり炒めて取り出す。",
            "同じフライパンでにんにくを炒め、もやしを強火でさっと炒める。",
            "鶏ガラスープの素・醤油・塩コショウで味付けする。",
            "卵を戻し入れてさっと混ぜ合わせて完成。"
        ]
    },
    {
        name: "なすの味噌炒め",
        icon: "🍆",
        mood: ["手軽", "がっつり"],
        time: 15,
        servings: 2,
        ingredients: [
            { name: "なす", amount: 3, unit: "本" },
            { name: "豚肉", amount: 100, unit: "g" },
            { name: "ピーマン", amount: 2, unit: "個" },
            { name: "にんにく", amount: 1, unit: "かけ" },
            { name: "味噌", amount: 2, unit: "大さじ" },
            { name: "砂糖", amount: 1, unit: "大さじ" },
            { name: "酒", amount: 1, unit: "大さじ" },
            { name: "ごま油", amount: 2, unit: "大さじ" }
        ],
        steps: [
            "なすは乱切りにして水にさらす。ピーマンは一口大に切る。",
            "味噌・砂糖・酒を混ぜ合わせておく。",
            "フライパンにごま油を熱し、にんにくのみじん切りと豚肉を炒める。",
            "なすを加えて油が回るまで炒め、蓋をして2分蒸し焼きにする。",
            "ピーマンを加え、合わせ味噌を入れて全体に絡める。"
        ]
    },
    // 追加レシピ
    {
        name: "大根と鶏肉の煮物",
        icon: "🥘",
        mood: ["あったかい"],
        time: 35,
        servings: 2,
        ingredients: [
            { name: "鶏肉", amount: 200, unit: "g" },
            { name: "大根", amount: 0.3, unit: "本" },
            { name: "にんじん", amount: 0.5, unit: "本" },
            { name: "しょうが", amount: 1, unit: "かけ" },
            { name: "醤油", amount: 3, unit: "大さじ" },
            { name: "みりん", amount: 2, unit: "大さじ" },
            { name: "だし汁", amount: 300, unit: "ml" },
            { name: "砂糖", amount: 1, unit: "大さじ" }
        ],
        steps: [
            "大根は2cm厚のいちょう切り、にんじんは乱切り、鶏肉は一口大に切る。",
            "鍋に油を熱し、鶏肉を炒める。色が変わったら大根・にんじんを加える。",
            "だし汁を加えて煮立て、アクを取る。",
            "醤油・みりん・砂糖・スライスしたしょうがを加え、落し蓋をして25分煮る。",
            "大根が透き通って柔らかくなったら完成。"
        ]
    },
    {
        name: "ペペロンチーノ",
        icon: "🍝",
        mood: ["ピリ辛", "おしゃれ", "手軽"],
        time: 15,
        servings: 2,
        ingredients: [
            { name: "パスタ", amount: 200, unit: "g" },
            { name: "にんにく", amount: 2, unit: "かけ" },
            { name: "ベーコン", amount: 60, unit: "g" },
            { name: "唐辛子", amount: 2, unit: "本" },
            { name: "オリーブオイル", amount: 3, unit: "大さじ" },
            { name: "塩", amount: null, unit: "適量" }
        ],
        steps: [
            "パスタを茹で始める。にんにくは薄切り、ベーコンは1cm幅に切る。",
            "フライパンにオリーブオイル・にんにく・唐辛子を入れ、弱火でじっくり炒める。",
            "にんにくがきつね色になったらベーコンを加えて炒める。",
            "茹で汁をお玉1杯分加え、乳化するように混ぜる。",
            "茹で上がったパスタを加え、塩で味を調えてよく和える。"
        ]
    },
    {
        name: "きのこの和風パスタ",
        icon: "🍄",
        mood: ["さっぱり", "おしゃれ"],
        time: 20,
        servings: 2,
        ingredients: [
            { name: "パスタ", amount: 200, unit: "g" },
            { name: "きのこ類", amount: 200, unit: "g" },
            { name: "ベーコン", amount: 40, unit: "g" },
            { name: "にんにく", amount: 1, unit: "かけ" },
            { name: "バター", amount: 15, unit: "g" },
            { name: "醤油", amount: 2, unit: "大さじ" },
            { name: "ねぎ", amount: 0.3, unit: "本" }
        ],
        steps: [
            "パスタを茹で始める。きのこは石づきを取ってほぐす。",
            "フライパンにバターを溶かし、にんにくスライスとベーコンを炒める。",
            "きのこを加え、しんなりするまで炒める。",
            "茹で上がったパスタと茹で汁少々を加える。",
            "醤油を回し入れてよく和え、刻みねぎを散らす。"
        ]
    }
];
