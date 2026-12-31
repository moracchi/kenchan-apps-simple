/**
 * けんちゃんアプリ一覧（シンプル版）— アプリデータ
 *
 * 【新しいアプリを追加する方法】
 * 1. スクリーンショット画像（16:10 推奨）を images/ フォルダに入れる
 * 2. 下の KENCHAN_APPS 配列に 1 ブロック追加して保存・push する
 *
 * {
 *   title: "アプリ名",
 *   subtitle: "バージョンや補足（不要なら ""）",
 *   url: "https://moracchi.github.io/your-app/",
 *   image: "images/your-app.webp",
 *   category: "school", // "birthday" | "school" | "sanpo" | "medal" | "action" | "music" | "train" | "drive" | "math" | "calc" | "tool"
 *   device: "ipad",     // 任意: "ipad" | "laptop"（未指定で自動選択）
 *   description: "簡単な説明（1〜2行）",
 *   hidden: false
 * },
 */

window.SITE_CONFIG = {
  title: "けんちゃんアプリ一覧",
  // true: 新しいタブで開く（iPad Safari で一覧に戻りやすいため推奨）
  openInNewTab: true,
  // 元のゲーム版ページへのリンク（不要なら空文字 ""）
  originalUrl: "https://moracchi.github.io/kenchan-apps/",
  // 画像差し替え時に iPad Safari のキャッシュを更新するためのバージョン
  assetVersion: "20261231-8"
};

window.APP_CATEGORIES = [
  { id: "all", label: "ぜんぶ" },
  { id: "birthday", label: "たんじょうび" },
  { id: "school", label: "がっこう" },
  { id: "sanpo", label: "おさんぽ" },
  { id: "medal", label: "メダル" },
  { id: "action", label: "アクション" },
  { id: "music", label: "おんがく" },
  { id: "train", label: "でんしゃ" },
  { id: "drive", label: "ドライブ" },
  { id: "math", label: "そすう・かず" },
  { id: "calc", label: "でんたく" },
  { id: "tool", label: "ツール" }
];

window.KENCHAN_APPS = [
  {
    id: "house2078",
    title: "けんちゃんハウス2078",
    subtitle: "けんちゃんが かいた 絵の 中に はいれるよ",
    url: "https://moracchi.github.io/ken-calculator/house2078/",
    image: "images/house2078.webp",
    category: "sanpo",
    device: "ipad",
    description: "けんちゃんが かいた 家の絵が、歩ける 3Dの おうちに なったよ。レバー、電卓、TNT、ひきだし、トイレ、スカイツリーの 夜景。さわると ぜんぶ うごく！ かくれた ひみつを さがそう。",
    hidden: false
  },
  {
    id: "zundamon-magic",
    title: "ずんだもんの 読心マジックショー",
    subtitle: "マジシャン ずんだもんが、7枚の 魔法カードで 心を 見ぬくよ",
    url: "https://moracchi.github.io/zundamon-magic/",
    image: "images/zundamon-magic.webp",
    category: "math",
    device: "ipad",
    description: "1から100までの 数字を ひとつ 思いうかべてね。ずんだもんの 7スタイルの 声と 7枚の ふしぎな カード、ドキドキの ぎゃくてん演出で ピタリと 当てちゃうよ！",
    hidden: false
  },
  {
    id: "yogen",
    title: "よげんの ふうとう",
    subtitle: "とうめいな 手品師が、心の中の 数字を 当てるよ",
    url: "https://moracchi.github.io/ken-calculator/yogen/",
    image: "images/yogen.webp",
    category: "math",
    device: "ipad",
    description: "1から100までの 数字を、ひとつ 思いうかべてね。ずんだもんの 声の しつもんに 答えていくと……さいしょから つるしてあった ふうとうの 中に、その 数字が！ かぞくの 前で やってみよう。",
    hidden: false
  },
  {
    id: "mind-magic",
    title: "白猫ルナの数字マジック",
    subtitle: "きみの心の中の数を、ずんだもんの声で当てるよ",
    url: "https://moracchi.github.io/ken-calculator/mind-magic/",
    image: "images/mind-magic.webp",
    category: "math",
    device: "ipad",
    description: "1から100までの数を、ひとつだけ思いうかべてね。本やカギ、星座をえらぶと、白猫ルナの水晶玉にふしぎなことが起こるよ！",
    hidden: false
  },
  {
    id: "shokudo",
    title: "けんちゃんの しょくどう",
    subtitle: "ずんだもんと いっしょに 12品の りょうりを つくろう",
    url: "https://moracchi.github.io/ken-calculator/shokudo/",
    image: "images/shokudo.webp",
    category: "action",
    device: "ipad",
    description: "お客さんの ちゅうもんを うけて、切る・こねる・やく・もりつけるまで ぜんぶ つくる しょくどうゲーム。しっぱいしても おもしろい りょうりになって、ずかんに のこるよ。リズムあそびと ごほうびトッピングつき。",
    hidden: false
  },
  {
    id: "mogumogu-kitchen",
    title: "もぐもぐキッチン！",
    subtitle: "音と手ざわりで楽しむ わくわく料理ゲーム",
    url: "https://moracchi.github.io/mogumogu-kitchen/",
    image: "images/mogumogu-kitchen.webp",
    category: "action",
    device: "ipad",
    description: "ざるそば・たこやき・カレーライスを、切る・まぜる・くるくる焼くなどのタッチ操作とリアルな調理音＆キャラボイスで楽しく作ろう！動物のお客さん・ごほうびショップ・図鑑つき。",
    hidden: false
  },
  {
    id: "kenchan-kitchen",
    title: "けんちゃんのキッチン",
    subtitle: "切って、まぜて、くるっと返そう！ 5品の料理にチャレンジ",
    url: "https://moracchi.github.io/ken-calculator/kitchen/",
    image: "images/kenchan-kitchen.webp",
    category: "action",
    device: "ipad",
    description: "ざるそば、たこ焼き、カレーライス、オムライス、パンケーキを作ろう。料理の音と声のガイドつき。じっくり遊んだら、タイムアタックで自己ベストをめざそう！",
    hidden: false
  },
  {
    id: "kenchan-mahojin-tower",
    title: "けんちゃんの まほうじんタワー",
    subtitle: "3Dブロックの とうで つくる まほうじん",
    url: "https://moracchi.github.io/kenchan-mahojin-tower/",
    image: "images/kenchan-mahojin-tower.webp",
    category: "math",
    device: "ipad",
    description: "10のかたまりと 1のブロックを つんで まほうじんをつくろう。水位ゲージと 虹のかけはし、4たくヒント、たかさチャレンジつき。",
    hidden: false
  },
  {
    id: "mahojin",
    title: "けんちゃんの まほうじん",
    subtitle: "3×3・4×4・5×5 どこを たしても おなじ数！",
    url: "https://moracchi.github.io/ken-calculator/mahojin/",
    image: "images/mahojin.webp",
    category: "math",
    device: "ipad",
    description: "0〜99のすきな数や、れんぞくの数で魔方陣をつくろう。合計やこうほの数を教えてくれるフクロウ、穴あきもんだい、ずかん＆しょうごうつき。",
    hidden: false
  },
  {
    id: "takoyaki",
    title: "けんちゃんの たこやきやさん",
    subtitle: "2ふんで いくら うれるかな？ ランキングつき",
    url: "https://moracchi.github.io/ken-calculator/takoyaki/",
    image: "images/takoyaki.webp",
    category: "action",
    device: "ipad",
    description: "きじを流して、たこを入れて、指でくるっと返す屋台ゲーム。ふねに入れてソースやマヨネーズをかけよう。ジューッと焼ける音とおまつりばやしつき。",
    hidden: false
  },
  {
    id: "omikuji",
    title: "まいにち おみくじ",
    subtitle: "なまえを入れて1日1回！ 全100しゅるい",
    url: "https://moracchi.github.io/omikuji/",
    image: "images/omikuji.webp",
    category: "tool",
    device: "ipad",
    description: "なまえごとに1日1回ひける和モダンなおみくじ。シャカシャカ和楽器サウンド＆豪華な演出、ラッキーアイテムのひとこと、過去りれき＆100しゅるい図鑑つき。",
    hidden: false
  },
  {
    id: "wani-splash",
    title: "ワニスプラッシュ！",
    subtitle: "45秒のワニたたき！ さいごの10秒は得点2倍",
    url: "https://moracchi.github.io/wani-splash/",
    image: "images/wani-splash.webp",
    category: "action",
    device: "ipad",
    description: "うきわから飛び出すワニをタップ！ 金のワニは50点。ヘルメットのワニは2回たたこう。コンボをつなげて1位をめざそう！",
    hidden: false
  },
  {
    id: "kenchan-mato-3d",
    title: "けんちゃんの的当て3D",
    subtitle: "1〜3人でダーツ対決！ 1人10投",
    url: "https://moracchi.github.io/kenchan-apps-simple/kenchan-mato-3d/",
    image: "images/kenchan-mato-3d.webp",
    category: "action",
    device: "ipad",
    description: "固定の的に向かってフリック！ 角度とタイミングでトリプルをねらおう。1投ずつ交代、最後は全員5倍で大逆転のチャンス！",
    hidden: false
  },
  {
    id: "kenchan-line-go",
    title: "けんちゃん線でGO",
    subtitle: "3路線・ぴったり停車スコアアタック",
    url: "https://moracchi.github.io/kenchan-line-go/",
    image: "images/kenchan-line-go.webp",
    category: "train",
    description: "海・紅葉・夕焼け都市の3路線を走り、制動距離ゲージで駅にぴったり停車する運転ゲーム。速度ゲート・踏切警笛・ランキングつき。",
    hidden: false
  },
  {
    id: "kenchan-densha-de-go",
    title: "けんちゃん電車でGO",
    subtitle: "プラレール風 3D線路づくり＆本格マスコン",
    url: "https://moracchi.github.io/kenchan-densha-de-go/",
    image: "images/kenchan-densha-de-go.webp",
    category: "train",
    description: "青いプラレール風線路を3階建て・分岐つきで組んで運転。新幹線やSLなど4車両、8段マスコン・4視点・車内アナウンスつき。",
    hidden: false
  },
  {
    id: "kenchan-train",
    title: "けんちゃん電車でいこう",
    subtitle: "うみの島ジオラマ・3ボタンかんたん運転",
    url: "https://moracchi.github.io/kenchan-train/",
    image: "images/kenchan-train.webp",
    category: "train",
    description: "灯台やヨットがある3つの島に線路を引いて走らせる3D鉄道ゲーム。4色の3両電車を加速・定速・ブレーキの3ボタンで楽しく運転。",
    hidden: false
  },
  {
    id: "block-music",
    title: "けんちゃんのブロックミュージック",
    subtitle: "あるくと なる 3Dクリスマスソング",
    url: "https://moracchi.github.io/ken-calculator/music/",
    image: "images/block-music.webp",
    category: "music",
    description: "雪の道にならんだドレミのブロックを、歩いたり走ったりすると曲になる3Dゲーム。クリスマスソング5曲と、ピアノでつくるモードつき。",
    hidden: false
  },
  {
    id: "janken-chan-deluxe",
    title: "じゃんけんちゃん",
    subtitle: "レトロ筐体・メダル＆数字ルーレット",
    url: "https://moracchi.github.io/janken-chan-deluxe/",
    image: "images/janken-chan-deluxe.webp",
    category: "medal",
    description: "メダルを賭けてグー・チョキ・パーで勝負するレトロ筐体ゲーム。数字ルーレット・777スロット・連勝フィーバーや確率実験つき。",
    hidden: false
  },
  {
    id: "kento-hoshi",
    title: "けんと星",
    subtitle: "〜3Dぷらぷら星さんぽ〜 総武線＆防音ガラス高速",
    url: "https://moracchi.github.io/kento-hoshi/",
    image: "images/kento-hoshi.webp",
    category: "sanpo",
    description: "黄色い総武線や防音ガラス高速道路がまわる丸い星を自由に3Dさんぽ。電車にのったり、ひる・ゆう・よるも切替OK。",
    hidden: false
  },
  {
    id: "dotchikana-medal-game",
    title: "どっちかな？",
    subtitle: "1987 昭和レトロメダルゲーム再現",
    url: "https://moracchi.github.io/dotchikana-medal-game/",
    image: "images/dotchikana-medal-game.webp",
    category: "medal",
    description: "メダルや10円を入れて「ひだり」「みぎ」を当てる昭和レトロなメダルゲーム。3連勝フィーバーや激アツ予告つき。",
    hidden: false
  },
  {
    id: "kenchan-pinball",
    title: "けんちゃんピンボール",
    subtitle: "あかるい2D見おろし・シンプル操作版",
    url: "https://moracchi.github.io/kenchan-pinball/",
    image: "images/kenchan-pinball.webp",
    category: "action",
    description: "青空＆イラストの2D見おろし版。自動発射と大きな左右ボタンで遊びやすく、1〜3バンパー・2倍FEVER・総武線ボーナスつき。",
    hidden: false
  },
  {
    id: "kenchan-number-island",
    title: "けんちゃんのナンバークラフト",
    subtitle: "いきものブロック・3Dうきしま版",
    url: "https://moracchi.github.io/kenchan-number-island/",
    image: "images/kenchan-number-island.webp",
    category: "math",
    description: "イッカク・ウサギ・タコなど1〜9のいきものブロックを、3Dのしまに自由につんだりこわしたりして遊べるよ。",
    hidden: false
  },
  {
    id: "kenchan-number-craft",
    title: "けんちゃんのナンバークラフト",
    subtitle: "マイクラ風 3Dブロックつみあげ",
    url: "https://moracchi.github.io/kenchan-number-craft/",
    image: "images/kenchan-number-craft.webp",
    category: "math",
    description: "ナンバーブロックス1〜9のブロックを30×30の3D世界で自由に積み上げよう。かお付き・すうじ入り切替や飛行モードつき。",
    hidden: false
  },
  {
    id: "kenchan-rhythm",
    title: "けんちゃんミュージック LUMINOUS",
    subtitle: "プリズム演出・同時押し＆長押し対応版",
    url: "https://moracchi.github.io/kenchan-rhythm/",
    image: "images/kenchan-rhythm.webp",
    category: "music",
    description: "光の粒がまっすぐ降りそそぐリズムゲーム。同時押し・長押しやPRISM FEVER、光のライブを楽しめるAUTO観賞つき。",
    hidden: false
  },
  {
    id: "kenchan-music",
    title: "けんちゃんミュージック",
    subtitle: "ネオン宇宙・3D奥行きレーン版",
    url: "https://moracchi.github.io/kenchan-music/",
    image: "images/kenchan-music.webp",
    category: "music",
    description: "奥から手前へ流れる3Dネオンレーンで星のノーツをタップする音ゲー。黒猫DJのタイトル画面や3難易度＆オートプレイつき。",
    hidden: false
  },
  {
    id: "ken-8th-birthday",
    title: "けんちゃん 8さい おめでとう！",
    subtitle: "ワクワクメーター・ブロックつみあげ＆ピアノ",
    url: "https://moracchi.github.io/ken-8th-birthday/",
    image: "images/ken-8th-birthday.webp",
    category: "birthday",
    description: "あと何回ねたら8さいか分かるカウントダウン。クレーンで8をつくるブロックつみあげとハッピーバースデーのピアノつき。",
    hidden: false
  },
  {
    id: "kenchan-8th-birthday",
    title: "けんちゃん 8さい おたんじょうび大作戦！",
    subtitle: "カウントダウン・3つのミニゲーム＆バッジ",
    url: "https://moracchi.github.io/kenchan-8th-birthday/",
    image: "images/kenchan-8th-birthday.webp",
    category: "birthday",
    description: "8さいまでのカウントダウンと、8をつくるたし算・ふうせんタッチ・ひかるピアノの3つのミニゲームでバッジを集めよう。",
    hidden: false
  },
  {
    id: "suugaku-daibouken",
    title: "けんちゃんとうんち博士の すうがく大冒険",
    subtitle: "全7テーマ・おはなし＆ミニゲーム",
    url: "https://moracchi.github.io/suugaku-daibouken/",
    image: "images/suugaku-daibouken.webp",
    category: "math",
    description: "そすう・むげん・フィボナッチなど7つのふしぎを、おしゃべりとミニゲームで体験できるアドベンチャー。音声よみあげつき。",
    hidden: false
  },
  {
    id: "cornsoup-runner",
    title: "けんちゃんランナー",
    subtitle: "〜コーンスープ大冒険〜 ドット絵ランゲーム",
    url: "https://moracchi.github.io/cornsoup-runner/",
    image: "images/cornsoup-runner.webp",
    category: "action",
    description: "2段ジャンプやしゃがみで障害物・おとしあなをかわし、コーンスープやアイテムを集めて走るランゲーム。",
    hidden: false
  },
  {
    id: "keiyo-road-drive",
    title: "E14 京葉道路 3D DRIVE",
    subtitle: "篠崎IC → 蘇我IC 運転席3Dドライブ",
    url: "https://moracchi.github.io/keiyo-road-drive/",
    image: "images/keiyo-road-drive.webp",
    category: "drive",
    description: "右ハンドル運転席からE14京葉道路の下り14kmを走る3Dドライブゲーム。昼・夕方・夜に切替OK。",
    hidden: false
  },
  {
    id: "kenchan-school-survival",
    title: "けんちゃんの学校サバイバル",
    subtitle: "ボールとたてで戦う 3D学校FPS",
    url: "https://moracchi.github.io/kenchan-school-survival/",
    image: "images/kenchan-school-survival.webp",
    category: "school",
    description: "3Dの校舎でモンスターにけんちゃんボールを投げて戦うサバイバルゲーム。たてガードやスープつき。",
    hidden: false
  },
  {
    id: "tegami3d-sugoroku",
    title: "てがみがかり 3D すごろく",
    subtitle: "みんなで だいぼうけん版",
    url: "https://moracchi.github.io/tegami3d-sugoroku/",
    image: "images/tegami3d-sugoroku.webp",
    category: "school",
    description: "2ねん1くみからポストを往復する3Dすごろく。みんなでイベントやハイタッチで遊ぼう。",
    hidden: false
  },
  {
    id: "sugoroku",
    title: "てがみがかり すごろく 3D",
    subtitle: "見おろし校舎・15しゅるいのマス",
    url: "https://moracchi.github.io/ken-calculator/sugoroku/",
    image: "images/sugoroku.webp",
    category: "school",
    description: "校舎を見おろす3Dすごろく。15しゅるいのマスやほしでサイコロ2こ、ゾロめボーナスつき。",
    hidden: false
  },
  {
    id: "sansu",
    title: "けんちゃんのさんすう学校",
    subtitle: "2ねん1くみから スタート！",
    url: "https://moracchi.github.io/ken-calculator/sansu/",
    image: "images/sansu.webp",
    category: "school",
    description: "ほうそうのもんだいに合わせ、学校のしかけからすうじを集めて答えるゲーム。全10もん。",
    hidden: false
  },
  {
    id: "kenchan-prime-game",
    title: "けんちゃんの素数集めゲーム",
    subtitle: "1〜1000 素数タッチ・FEVERつき",
    url: "https://moracchi.github.io/kenchan-prime-game/",
    image: "images/kenchan-prime-game.webp",
    category: "math",
    description: "ならんだ数字からそすうだけをタッチして集めるゲーム。10コンボのFEVERや素数ずかん（全168種）つき。",
    hidden: false
  },
  {
    id: "prime-catcher",
    title: "素数をつかまえろ！Another",
    subtitle: "3D ナンバーロード版",
    url: "https://moracchi.github.io/prime-catcher/",
    image: "images/prime-catcher.webp",
    category: "math",
    description: "手前からおくへ流れる3Dロードで、そすうだけをキャッチするゲーム。ランキングつき。",
    hidden: false
  },
  {
    id: "sosu",
    title: "けんちゃんの そすうを つかまえろ！",
    subtitle: "オリジナル版",
    url: "https://moracchi.github.io/ken-calculator/sosu/",
    image: "images/sosu.webp",
    category: "math",
    description: "そすうをタッチ、ごうせいすうはみおくるゲーム。そすうずかん（全46こ）つき。",
    hidden: false
  },
  {
    id: "8kumi-another",
    title: "8組出口 Another",
    subtitle: "もうひとつの 学校のろうか",
    url: "https://moracchi.github.io/ken-calculator/8kumi-another/",
    image: "images/8kumi-another.webp",
    category: "school",
    description: "全34しゅるいの「いへん」をさがす3Dろうか。すいそうのさかなを8ぴきあつめよう。",
    hidden: false
  },
  {
    id: "8kumi",
    title: "8くみ でぐち",
    subtitle: "ほんけ 3D版",
    url: "https://moracchi.github.io/ken-calculator/8kumi/",
    image: "images/8kumi.webp",
    category: "school",
    description: "いへんがあればひきかえし、なければすすむ。夕やけの3Dろうかで出口をめざすゲーム。",
    hidden: false
  },
  {
    id: "tegami3d",
    title: "てがみがかり 3D",
    subtitle: "3D ろうか大ぼうけん",
    url: "https://moracchi.github.io/ken-calculator/tegami3d/",
    image: "images/tegami3d.webp",
    category: "school",
    description: "3Dのろうかを歩いてしょくいんしつのポストへ。スタンプカード・シールちょうつき。",
    hidden: false
  },
  {
    id: "tegami",
    title: "てがみがかり けんちゃん",
    subtitle: "2D イラスト版",
    url: "https://moracchi.github.io/ken-calculator/tegami/",
    image: "images/tegami.webp",
    category: "school",
    description: "2Dイラストのろうかを歩いてポストをみにいくゲーム。きせかえもたのしめるよ。",
    hidden: false
  },
  {
    id: "ken-calculator",
    title: "けんちゃん専用計算機",
    subtitle: "45桁・多機能ポップ版",
    url: "https://moracchi.github.io/ken-calculator/",
    image: "images/ken-calculator.webp",
    category: "calc",
    description: "45けたまで計算できる多機能でんたく。そすう判定・そいんすう・よみあげ対応。",
    hidden: false
  },
  {
    id: "kenchan-calculator",
    title: "けんちゃん専用計算機",
    subtitle: "けんちゃんの数ラボ版",
    url: "https://moracchi.github.io/kenchan-calculator/",
    image: "images/kenchan-calculator.webp",
    category: "calc",
    description: "きいろいデザインの別バージョンでんたく。発展キー・計算ツール・メモリーつき。",
    hidden: false
  },
  {
    id: "battery",
    title: "かぞくのバッテリー",
    subtitle: "げんき度チェック",
    url: "https://moracchi.github.io/ken-calculator/battery/",
    image: "images/battery.webp",
    category: "tool",
    description: "パパ・ママ・けんちゃんのげんき度をでんちの％とグラフでみえる化するツール。",
    hidden: false
  },
  {
    id: "dice",
    title: "すごろく サイコロ",
    subtitle: "タップ＆ふってころがす",
    url: "https://moracchi.github.io/dice/",
    image: "images/dice.webp",
    category: "tool",
    description: "タップやふってころがす3D風サイコロ。長おしチャージでにじいろサイコロも出るよ。",
    hidden: false
  },
  {
    id: "nunberblocks_calc_m",
    title: "ナンバーブロックス計算機",
    subtitle: "√（ルート）・±つき拡張版",
    url: "https://moracchi.github.io/nunberblocks_calc_m/",
    image: "images/nunberblocks_calc_m.webp",
    category: "calc",
    description: "キャラの数字キーでんたく。四則計算にくわえて「±」と「√（ルート）」も使えるよ。",
    hidden: false
  },
  {
    id: "nunberblocks_calc",
    title: "ナンバーブロックス計算機",
    subtitle: "四則演算シンプル版",
    url: "https://moracchi.github.io/nunberblocks_calc/",
    image: "images/nunberblocks_calc.webp",
    category: "calc",
    description: "大きな「＝」と「0」キーで押しやすい、＋・−・×・÷ のシンプルなキャラでんたく。",
    hidden: false
  },
  {
    id: "kakezan",
    title: "究極掛け算BATTLE",
    subtitle: "Super Multiplication Challenge",
    url: "https://moracchi.github.io/kakezan/",
    image: "images/kakezan.webp",
    category: "math",
    description: "答えが3けた・4けたのかけざんクイズ。れんぞくせいかいでハイスコアをめざそう。",
    hidden: false
  },
  {
    id: "Saikoro_Roulette_gemini",
    title: "サイコロルーレット",
    subtitle: "BGM・出た目ログつき",
    url: "https://moracchi.github.io/Saikoro_Roulette_gemini/",
    image: "images/Saikoro_Roulette_gemini.webp",
    category: "tool",
    description: "1〜6の目をルーレットのようにストップ。出た目のかい数とログをじどう記録。",
    hidden: false
  }
];
