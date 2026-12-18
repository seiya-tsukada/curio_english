# Curio

**Read a little. Learn a lot.**

英語に慣れるための読み物アプリです。宇宙・テクノロジー・歴史・スポーツ・漫画・アニメ・偉人の名言などの雑学が、1文ずつの短い英語でフィードに届きます。

## 機能

- フォロー中のトピックの記事が新しい順に届くフィード（日付ごとの区切り、未読・既読の表示。登録・初期設定なしですぐ読める）
- 単語タップでの意味表示、和訳・補足情報の表示
- Web Speech API による読み上げ
- 記事・単語の保存
- フォローするトピックと英文の難しさの設定
- ご意見・記事の誤りの報告（Slack に通知）

保存データはブラウザの `localStorage` に保存され、サーバーには送りません。外部に送るのは、利用者が送信したご意見だけです（下記「ご意見の通知」）。フォントも npm パッケージ（Fontsource）から同梱しているため、実行時に外部サービスへアクセスしません。

## 開発

Node.js 22.12 以上が必要です。記事生成スクリプトを手元で動かす場合は [uv](https://docs.astral.sh/uv/) も必要です（Python 本体と依存ライブラリは uv が自動で用意します）。

```bash
npm install
npm run dev
```

| コマンド            | 内容                         |
| ------------------- | ---------------------------- |
| `npm run dev`       | 開発サーバーを起動           |
| `npm run build`     | 型チェックと本番ビルド       |
| `npm run preview`   | ビルド結果をプレビュー       |
| `npm run typecheck` | 型チェックのみ               |
| `npm test`          | ユニットテスト（Vitest）     |

## コンテンツの追加・更新

記事は `content/topics/` に **1トピック = 1 JSON ファイル** で置いています。追加はファイルを1つ増やすだけです。

```jsonc
// content/topics/topic-<slug>.json（ファイル名は id と一致させる）
{
  "id": "topic-<slug>",
  "categoryId": "space-science",   // space-science | technology | history | world-culture | business-economy | human-psychology | sports | manga | anime | famous-quotes
  "titleEn": "...",
  "titleJa": "...",
  "subtitleJa": "...",
  "difficulty": "beginner",        // beginner | elementary | intermediate
  "estimatedMinutes": 2,
  "publishedAt": "2026-12-01",     // この日付以降に表示（未来日付で予約公開）
  "image": "/images/variants/history-3.svg", // 任意。記事の絵を指定（src/data/categories.ts の image / variants のいずれか）。省略時は記事IDから自動で選ぶ
  "sentences": [                   // ちょうど 5 文
    {
      "id": "sent-<slug>-1",       // 全ファイルで一意
      "english": "...",
      "japanese": "...",
      "additionalInfoEn": "...",
      "additionalInfoJa": "...",
      "difficulty": "beginner",
      "estimatedSeconds": 20,
      "vocabulary": [{ "word": "...", "pos": "名詞", "meaningJa": "..." }],
      "usefulPhrase": { "en": "...", "ja": "..." },
      "explanationJa": "..."
    }
  ]
}
```

- スキーマは [`src/content/schema.ts`](src/content/schema.ts)（Zod）で定義しています。
- `npm run dev` / `npm run build` / `npm test` の実行時に全ファイルを検証し、不正な内容があればビルドが失敗します。
- 既存の `id` は利用者の既読・保存データと紐づくため、変更しないでください。

## 記事の自動生成と運用

GitHub Actions（[`.github/workflows/generate-topic.yml`](.github/workflows/generate-topic.yml)）が毎日 06:00 JST に**入門・初級・中級の記事を1本ずつ（計3本）**生成し、1本ずつ **PR として提出**します。どの難易度設定の利用者にも毎日新着が届くようにするためです。各記事は LLM がウェブ検索で事実確認し、**問題がなければ自動でマージ**します。怪しい点がある記事だけが `needs-review` ラベル付きで PR に残り、人が確認します。

```
毎日 06:00 JST  GitHub Actions
  → scripts/daily_topics.sh が難易度ごとに以下を繰り返す（入門・初級・中級の3本）
  → scripts/generate_topic.py が LLM でトピックを1件生成（既定は OpenRouter の DeepSeek 最新版）
  → スキーマ検証（不正ならその記事だけ捨てる）。3本そろったらビルド（失敗したら何も公開しない）
  → scripts/verify_topic.py が事実確認（ウェブ検索あり。結果と出典を PR に記載）
  → ブランチ content/topic-<slug> を作成して PR を提出
  → 確認が通れば自動マージ → Vercel が本番へ自動デプロイ
     通らなければ needs-review ラベルを付けて PR に残す → 人が確認してマージ／クローズ
```

### 初回セットアップ

1. **API キー:** GitHub リポジトリの Settings → Secrets and variables → Actions → *Secrets* に `OPENROUTER_API_KEY`（[OpenRouter](https://openrouter.ai/keys) で発行）を登録する。
   - 事実確認には常に OpenRouter を使うため、このキーは必須です。未登録の間はワークフローが「スキップ」と表示して何もしません。
   - 既定では生成も OpenRouter の `~deepseek/deepseek-flash-latest` で行います。変えるときは下記「LLM プロバイダ」を参照。
2. **PR 作成の許可:** Settings → Actions → General → *Workflow permissions* で「Allow GitHub Actions to create and approve pull requests」にチェックを入れる。
3. **動作確認:** Actions タブ → *Generate topic* → *Run workflow* で手動実行し、PR が作られ、事実確認の結果が PR に載ることを確認する（最初は *auto_merge* のチェックを外して試すと安心です）。

`main` にブランチ保護（レビュー必須など）を設定すると自動マージができず、すべての PR が残ります。

### 日々の運用（レビュー）

確認が必要なのは `needs-review` ラベルの付いた PR だけです（[一覧](https://github.com/seiya-tsukada/curio_english/pulls?q=is%3Aopen+label%3Aneeds-review)）。PR の「自動の事実確認」に、指摘された文と理由、出典が載っています。以下を確認し、問題なければマージ、不要なら PR をクローズします。

- 指摘された文の事実関係（出典を開いて裏取りする）
- 英文が自然で、レベル（beginner / elementary / intermediate）に合っているか
- 和訳・解説・単語の意味が正しいか
- Vercel のプレビューで表示が崩れていないか

軽微な誤りは PR 上で JSON を直接編集してからマージして構いません（編集後の Vercel プレビュービルドで再度検証されます）。

### 生成ルール

- **本数と難易度:** 1日3本、入門・初級・中級を1本ずつ。手動実行では *difficulty* で1本だけ作ることもできます（試すときに便利です）。1本が失敗しても残りは公開され、実行は最後に「失敗」になって通知が届きます。
- **カテゴリ:** 記事数が最も少ないカテゴリを1本ごとに選ぶため、同じ日の3本は別々のカテゴリになります（手動実行時は指定可）
- **難易度（スクリプト単体で使う場合）:** `--difficulty` を省くと、そのカテゴリで最も少ない難易度を選びます
- **重複回避:** 既存の全トピックのタイトルをプロンプトに渡して重複を避ける
- **ID・公開日:** スクリプトが `topic-<slug>` / `sent-<slug>-N` と、実行日（JST）の `publishedAt` を付与
- **事実確認:** [`scripts/verify_topic.py`](scripts/verify_topic.py) が、単語リストの単語が英文に含まれるかを機械的に確かめたうえで、LLM にウェブ検索つきで各文（英文・補足・和訳）を確認させます。5文すべてが「OK」のときだけ自動マージします。「要確認」になるのは、確認できない具体的な主張（数値・日付・人名・記録・「世界初」などの表現・名言の発言者）、よく知られた俗説、議論のある・古くなった内容です。教科書レベルの一般常識は、検索結果に明記がなくても OK とします。出典が1件もない場合は、ウェブ検索が効いていないとみなして人の確認に回します。確認自体が失敗した場合も、人の確認に回します。
- **検証:** 記事の正式なスキーマは [`src/content/schema.ts`](src/content/schema.ts)（Zod）だけです。Python 側は LLM への出力形式（Pydantic）と ID・文数・重複のチェックのみを持ち、生成後にワークフローが `npm test` / `npm run build` でスキーマ検証します。スキーマに項目を足すときは Python の `GeneratedTopic` も合わせて更新してください。
- **LLM の切り替え:** AI を呼ぶ部分は [`scripts/llm/`](scripts/llm/) に分離しています（下記「LLM プロバイダ」）。
- **依存関係:** スクリプト先頭の `# /// script` ブロック（PEP 723）に記載しています。`uv run` が自動でインストールするため、`requirements.txt` などは不要です。

### よくある調整

| やりたいこと | 変更箇所 |
| --- | --- |
| 生成頻度・時刻を変える | ワークフローの `cron`（UTC 表記。例: `0 21 * * 1` で毎週月曜 06:00 JST） |
| 一時停止する | Actions タブで *Generate topic* を *Disable workflow* |
| 予約公開する | PR 上で `publishedAt` を未来日付に変えてマージ（その日から表示） |
| 記事を取り下げる | 該当 JSON を削除してコミット（ID は再利用しない） |
| LLM を切り替える | リポジトリ変数 `LLM_PROVIDER` / `LLM_MODEL` を変更し、対応する Secret を登録（手動実行時は画面で一時的に指定も可） |
| 事実確認のモデルを変える | リポジトリ変数 `VERIFY_MODEL` に OpenRouter のモデル名を登録（生成と別のモデルにすると、思い込みの一致を減らせます） |
| 自動マージをやめる | 手動実行では *auto_merge* のチェックを外す。定期実行も止めるなら、リポジトリ変数 `AUTO_MERGE` に `false` を登録する |
| 事実確認だけ試す | `uv run scripts/verify_topic.py content/topics/<ファイル>.json`（`OPENROUTER_API_KEY` が必要） |
| 文体・方針を変える | [`scripts/generate_topic.py`](scripts/generate_topic.py) の `build_prompt` |
| ローカルで試す | `uv run scripts/generate_topic.py --dry-run`（ファイルを書かずに出力のみ。`--provider openai --model <name>` で切り替え可） |
| 本数・難易度を変える | ワークフローの `DIFFICULTIES`（例: `beginner elementary` で1日2本） |
| カテゴリ・日付を指定して生成 | `uv run scripts/generate_topic.py --category history --difficulty beginner --date 2026-12-24` → `npm test` で検証 |

### 注意点

- GitHub の定期実行は数分〜数十分遅れることがあります。また、公開リポジトリは 60 日間アクティビティがないと自動で無効化されます（Actions タブから再有効化できます）。
- `needs-review` の PR が溜まると、同じ題材が重複して生成される可能性があります（重複チェックはマージ済みの記事だけが対象）。こまめにマージ／クローズしてください。
- 自動の事実確認は、人の裏取りの代わりにはなりません。LLM が見落とすこともあるため、「この文の誤りを報告」で届いた指摘は早めに直してください。
- API 利用料は 1 本あたり数円、1日十数円程度が目安です（既定の DeepSeek Flash の場合。生成と確認のトークン代に、OpenRouter のウェブ検索料金が加わります）。

### LLM プロバイダ

記事生成のロジック（カテゴリ選択・プロンプト・ID 付与・重複チェック）は特定の AI サービスに依存せず、[`scripts/llm/`](scripts/llm/) の共通インターフェースだけを使います。

```python
from llm import get_provider

llm = get_provider()                      # LLM_PROVIDER / LLM_MODEL から決定
topic = llm.generate(prompt, GeneratedTopic)  # Pydantic モデルで受け取る
```

| プロバイダ | `LLM_PROVIDER` | API キー | `LLM_MODEL` |
| --- | --- | --- | --- |
| OpenRouter | `openrouter`（既定） | `OPENROUTER_API_KEY` | 省略時 `~deepseek/deepseek-flash-latest` |
| Anthropic Claude | `claude` | `ANTHROPIC_API_KEY` | 省略時 `claude-opus-5-5` |
| OpenAI | `openai` | `OPENAI_API_KEY` | 必須 |
| Google Gemini | `gemini` | `GEMINI_API_KEY` | 必須 |

OpenRouter の既定モデル `~deepseek/deepseek-flash-latest` は、OpenRouter が DeepSeek Flash の最新版を指すように更新する別名です。新しい版が出ると、設定を変えずに自動で切り替わります。版を固定したいときは、`LLM_MODEL` に `deepseek/deepseek-v4.1-flash-1214` のような日付付きの名前を指定してください。ウェブ検索（`generate(..., web_search=True)`）に対応しているのは OpenRouter だけで、事実確認はこれを使います。

いずれも各社の公式 SDK（OpenRouter は OpenAI SDK）の「構造化出力（JSON スキーマ指定）」機能を使い、結果を同じ Pydantic モデルで受け取ります。拒否・パース失敗・API エラーはすべて `GenerationError` に統一されます。

**プロバイダを追加するには:**

1. `scripts/llm/<name>.py` に `Provider` クラスを作る（`name` / `model` 属性と `generate(prompt, schema)` メソッド）
2. [`scripts/llm/__init__.py`](scripts/llm/__init__.py) の `PROVIDERS` に登録する
3. `scripts/generate_topic.py` 先頭の依存関係に SDK を追加し、ワークフローの `check` ジョブと環境変数に API キーを追加する
4. 事実確認にも使うなら、ウェブ検索を実装して `supports_web_search = True` にし、`scripts/verify_topic.py` の依存関係にも SDK を追加する

## デプロイ（Vercel）

静的サイトと、ご意見を受け取る関数（[`api/feedback.js`](api/feedback.js)）1つで動きます。

1. Vercel で GitHub リポジトリをインポート
2. 環境変数 `SLACK_WEBHOOK_URL` を登録（下記「ご意見の通知」）
3. Deploy

ビルド設定・キャッシュ・セキュリティヘッダーは [`vercel.json`](vercel.json) で管理しています（ダッシュボード側の設定より優先されます）。

本番ドメインは `https://www.curio-english.net` です（`curio-english.net` は www 付きへ転送）。SNS 共有用の画像 URL などで使うため、[`src/content/siteFiles.ts`](src/content/siteFiles.ts) の `SITE_URL` に固定しています。ドメインを変えるときはここを直してください。

### 検索エンジン・AI エージェント向けのファイル

アプリの画面は JavaScript で描画されるため、JavaScript を動かさないクローラーや AI エージェントでも内容を読めるよう、`npm run build` 時に記事データから次のファイルを生成しています（[`src/content/siteFiles.ts`](src/content/siteFiles.ts)）。

| URL | 内容 |
| --- | --- |
| `/robots.txt` | すべてのクローラー（AI を含む）に `/api/` 以外の閲覧を許可し、sitemap の場所を示す |
| `/sitemap.xml` | トップ・記事一覧・公開中の各記事ページの URL と公開日 |
| `/llms.txt` | AI エージェント向けのサイト概要と、カテゴリ別の記事一覧（[llms.txt の形式](https://llmstxt.org)） |
| `/topics/<記事ID>.md` | 各記事の Markdown 版（英文・和訳・補足・単語・フレーズ・解説） |

- 対象は、ビルドした日（日本時間）までに公開日を迎えた記事です。`publishedAt` を未来日付にした記事は、その日以降の最初のデプロイで載ります。

### ご意見の通知（Slack）

アプリ内の「ご意見を送る」（設定画面）と「この文の誤りを報告」（記事の画面）から送られた内容は、`POST /api/feedback` を経由して Slack に投稿されます。記事の画面から送られた場合は、記事へのリンクと対象の文も付きます。

1. Slack で Incoming Webhook を作成し、投稿先のチャンネルを選ぶ（[Slack のドキュメント](https://api.slack.com/messaging/webhooks)）
2. Vercel の Settings → Environment Variables に `SLACK_WEBHOOK_URL` として登録（Production。プレビューでも試すなら Preview にも）
3. 再デプロイ

- Webhook URL を知っていれば誰でもそのチャンネルに投稿できるため、リポジトリやチャットには貼らないでください。
- 未設定の間は、「ご意見を送る」「この文の誤りを報告」がグレーの「準備中」表示になり、押すとフォームの代わりに「ただいま準備中です」のお知らせが出ます。設定は `GET /api/feedback` で確認しており（Webhook URL 自体は返しません）、登録して再デプロイすれば自動で使えるようになります。
- いたずら対策として、ボット向けの隠し入力欄、文字数上限（2,000 文字）、同じ送信元からの連続送信の制限（10 分に 5 件）を入れています。
- `npm run dev` では `/api` が動かないため、送信は失敗表示になります。関数のテストは `npm test` に含まれています。

CLI を使う場合:

```bash
npx vercel --prod
```

## ディレクトリ構成

```
.github/workflows/    記事の定期生成ワークフロー
api/                  Vercel Functions（ご意見の Slack 通知）
content/topics/       記事データ（1トピック = 1 JSON）
public/images/        カテゴリ画像
scripts/              記事生成・事実確認スクリプト（Python / uv）
  llm/                LLM プロバイダの共通インターフェースと実装
src/
  components/         UI コンポーネント
  content/            記事のスキーマと検証
  data/               カテゴリ定義と記事の読み込み
  types/              型定義
  utils/              おすすめ・保存・読み上げなどのロジック
```
