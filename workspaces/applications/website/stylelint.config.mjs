/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard", "stylelint-config-alphabetical-order"],
  ignoreFiles: [
    "**/reset.css",
    // 生成物(build-storybook・vitest の coverage の出力。.gitignore 済みで、stylelint は .gitignore を読まない)
    "coverage/**",
    "storybook-static/**",
  ],
  plugins: ["stylelint-order"],
  rules: {
    // px と rem の使い分け(global.css で 1rem = 10px)。区分ごとに、基準と逆の単位を禁止する(色の % などは対象にしない)。
    // 次は対象にしない
    // - width・height などの大きさ: レイアウトの幅(px)とアイコンの大きさ(rem)の両方があり、プロパティ名で区別できない
    // - --contents-max-width 以外のカスタムプロパティ: 名前から用途が決まらない
    // - ブレークポイント(presets.css の @custom-media。px): stylelint の単位のルールは @custom-media の条件を検査しない
    "declaration-property-unit-disallowed-list": {
      // 余白は、文字サイズに合わせて広がるよう rem にする
      "--contents-max-width": ["px"],
      "/^((row|column)-)?gap$/": ["px"],
      "/^(margin|padding)(-(top|right|bottom|left|block|inline)(-(start|end))?)?$/": ["px"],
      // 角丸・線の太さ・影は、文字サイズに合わせない px にする
      "/^border(-(top|bottom)-(left|right)|-(start|end)-(start|end))?-radius$/": ["rem"],
      "/^border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-width)?$/": ["rem"],
      "/^outline(-offset|-width)?$/": ["rem"],
      "box-shadow": ["rem"],
    },
    "selector-class-pattern": [
      "^[a-z][a-zA-Z0-9]*$",
      { message: (selector) => `Expected class selector "${selector}" to be camelCase` },
    ],
  },
}
