# src/modules/

كل وحدة في ملف واحد: `src/modules/<name>.js`.

```js
import { register, EV, emit, AD } from '../shared.js';

register('name', {
  init(ctx) { /* ctx = {game, scene, camera, renderer, P, W, keys, boxes, worldMeshes, bots, loot, audio} */ },
  update(dt, now) { /* كل فريم */ },
});
```

قواعد:
- ممنوع تعديل أي ملف خارج ملفك (ولا `main.js` ولا `shared.js` ولا وحدة تانية).
- اللي محتاجه مشترك: اطلبه من `shared.js`، ومتعدلوش بنفسك.
- لو `ctx` ناقص حاجة، اشتغل من غيرها بدل ما تكسر اللعبة.
- مفيش `fetch` لموقع خارجي. الأصول كلها محلية تحت `www/assets/`.
- النصوص العربية من `t()` في `src/strings.js` بس.
