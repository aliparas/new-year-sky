// The Instagram reel of this site. Made with tools/reel/render.mjs
export default {
  url: 'index.html?film', hook: 'My resolutions,\nas fireworks', hookTop: 20, bg: '#05071a', split: .66, ready: w => !!w.site,
  music: { root: 60, scale: 'major', chords: [0, 4, 5, 3], bpm: 104, lead: 'pluck', seed: 27, pad: .6, bass: .7, drums: .5 }, siteSound: .8,
  async play(r) {
    const s = r.win.site; s.again();
    r.code('evening.js', `// the last evening of 2026\nsun.set();\nfor (const house of town) await house.rise();\nwindows.forEach(w => w.lightUp());\nsky.letGo("2026");`, 3.4); await r.wait(3); r.hideHook(); await r.wait(4.2); await r.tap(r.W * .5, r.H * .32);
    r.code('sky.js', `// a wish needs 900 sparks\nsky.onTap = (x, y) => {\n  const rocket = new Rocket(x, y);\n  rocket.onTop = () =>\n    rocket.burst(wishes.next());\n};`, 4); await r.wait(2.6);
    const at = [[.7, .3], [.5, .28], [.3, .36], [.55, .3], [.75, .4], [.5, .26], [.3, .36], [.5, .32], [.72, .4], [.5, .3]]; for (let i = 0; i < (r.short ? 6 : 10); i++) { await r.tap(r.W * at[i][0], r.H * at[i][1]); await r.wait(i % 2 ? (r.short ? 1.5 : 1.9) : .5); if (i === 3) r.code('spark.js', `spark.x += spark.vx * drag;\nspark.y += gravity * age ** 2;\nspark.glow = Math.sin(age * 22);`, 2.2); }
    r.code('midnight.js', `for (let i = 5; i > 0; i--)\n  await sky.count(i);\n\nsky.write("2027");`, 2.2); s.countdown(); await r.wait(3.4);
    r.mark('finale'); r.full(1.4); await r.wait(r.short ? 6.4 : 8.6);
    await r.note('Noor,', 'I only kept one of them.<br>It was you.', 'Yours, Sam', r.short ? 2.8 : 3.8, 86); await r.fade(.5);
  }
};
