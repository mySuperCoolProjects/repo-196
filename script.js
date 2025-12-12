console.clear();

const volume = 0;

(async () => {
  const settings = {
    maxFireworks: Number(50), // {maxFireworks}
    minExplosionSize: Number(250), // {maxImageSize}
    maxExplosionSize: Number(500), // {maxImageSize}
    spawnWidth: Number(2000), // {spawnWidth}
    delayTime: Number(10), // {alertDelay}
    volume: Number(volume) * 0.01, // {audioVolume}
    popVolume: Number(volume) * 0.01, // {popVolume}
    fireworkType: 'emotePopper', // "{fireworkType}" emotePopper, classic, none
    fireworkOrder: 'ordered', // "{fireworkOrder}" random, ordered
    fireworkDelay: Number(0.3), // {fireworkDelay} time to wait before launching a new firework
    maskFirework: false, // {maskFirework} mask emote to a circle
    particleType: 'orb', // "{explosionType}" polygon, orb
    explosionSpeed: Number(0) * 0.01, // {explosionSpeed} range from 0 to 100
    shellSize: Number(100), // {shellSize} only affects explosionType particle
    particleSize: Number(6), // {particleSize}
    particleSpacing: Number(10), // {particleSpacing} smaller number will generate more particles
    displayGif: true, // {displayGif}
    colors: [
      '#F05189', // red
      '#00CCFF', // blue
      '#A800FF', // purple
      '#FFE300', // yellow
      '#51F058' // green
    ],

    // app settings, probably shouldn't be changed by the user
    mainExplodeY: 330,
    explodeTime: 1.55, // timestamp when firework explodes in video
    minParticles: 300, // the minimum number of particles to generate for an explosion
    minPixelAlpha: 0.9, // min alpha level of pixel to be candidate for particle

    // only for development
    debug: {
      enabled: true, // 🛑 make sure this is false before releasing
      stats: true,
      particles: false,
      emitters: false,
      shapes: false
    }
  };

  // Velocity range for image explosion to be controlled by settings.explosionSpeed
  const minVelocity = 200;
  const maxVelocity = 800;

  // Multiplier to control how big an image explosion is
  const minRadius = 0.15;
  const maxRadius = 0.5;

  const resources = await NerdLoader.load([
    { name: 'emoteSlot1', url: 'https://assets.codepen.io/106114/img-09_3.png' }, // {emoteSlot1}
    { name: 'emoteSlot2', url: 'https://assets.codepen.io/106114/inky.png' }, // {emoteSlot2}
    { name: 'emoteSlot3', url: 'https://assets.codepen.io/106114/pikachu.png' }, // {emoteSlot3}
    {
      name: 'emoteSlot4',
      url: 'https://assets.codepen.io/106114/gsap-hero_1.svg'
    }, // {emoteSlot4}
    { name: 'emoteSlot5', url: 'https://assets.codepen.io/106114/moby_1.png' }, // {emoteSlot5}

    {
      name: 'launchSound1',
      url: 'https://assets.codepen.io/106114/firework_launch_01.wav'
    }, // {launchSound1}
    {
      name: 'launchSound2',
      url: 'https://assets.codepen.io/106114/firework_launch_01.wav'
    }, // {launchSound2}
    {
      name: 'launchSound3',
      url: 'https://assets.codepen.io/106114/firework_launch_01.wav'
    }, // {launchSound3}
    {
      name: 'launchSound4',
      url: 'https://assets.codepen.io/106114/firework_launch_01.wav'
    }, // {launchSound4}
    {
      name: 'launchSound5',
      url: 'https://assets.codepen.io/106114/firework_launch_01.wav'
    }, // {launchSound5}

    {
      name: 'popSound1',
      url: 'https://assets.codepen.io/106114/firework_explode_03.wav'
    }, // {popSound1}
    {
      name: 'popSound2',
      url: 'https://assets.codepen.io/106114/firework_explode_03.wav'
    }, // {popSound2}
    {
      name: 'popSound3',
      url: 'https://assets.codepen.io/106114/firework_explode_03.wav'
    }, // {popSound3}
    {
      name: 'popSound4',
      url: 'https://assets.codepen.io/106114/firework_explode_03.wav'
    }, // {popSound4}
    {
      name: 'popSound5',
      url: 'https://assets.codepen.io/106114/firework_explode_03.wav'
    }, // {popSound5}

    {
      name: 'launchSound',
      url: 'https://assets.codepen.io/106114/firework_launch_01.wav'
    }, // {launchSound} for classic video?
    {
      name: 'popSound',
      url: 'https://assets.codepen.io/106114/firework_explode_03.wav'
    }, // {popSound} for classic video?

    // https://uploads.twitchalerts.com/000/070/135/721/fireworks-{backgroundVideo}.webm
    {
      name: 'backgroundVideo',
      target: '#vid',
      url: 'https://assets.codepen.io/106114/fireworks-red.webm'
    },

    'https://cdnjs.cloudflare.com/ajax/libs/howler/2.2.1/howler.min.js',

    // 🛑 uncomment these files
    'https://cdnjs.cloudflare.com/ajax/libs/pixi.js/6.0.4/browser/pixi.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.7.0/gsap.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.7.0/EasePack.min.js'
  ]);

  gsap.registerPlugin(RoughEase);

  animate();

  function animate() {
    const launchSound =
      resources.launchSound &&
      resources.launchSound.mute(false).volume(settings.volume);
    const popSound =
      resources.popSound &&
      resources.popSound.mute(false).volume(settings.popVolume);

    const launchSound1 =
      resources.launchSound1 &&
      resources.launchSound1.mute(false).volume(settings.volume);
    const launchSound2 =
      resources.launchSound2 &&
      resources.launchSound2.mute(false).volume(settings.volume);
    const launchSound3 =
      resources.launchSound3 &&
      resources.launchSound3.mute(false).volume(settings.volume);
    const launchSound4 =
      resources.launchSound4 &&
      resources.launchSound4.mute(false).volume(settings.volume);
    const launchSound5 =
      resources.launchSound5 &&
      resources.launchSound5.mute(false).volume(settings.volume);

    const popSound1 =
      resources.popSound1 &&
      resources.popSound1.mute(false).volume(settings.popVolume);
    const popSound2 =
      resources.popSound2 &&
      resources.popSound2.mute(false).volume(settings.popVolume);
    const popSound3 =
      resources.popSound3 &&
      resources.popSound3.mute(false).volume(settings.popVolume);
    const popSound4 =
      resources.popSound4 &&
      resources.popSound4.mute(false).volume(settings.popVolume);
    const popSound5 =
      resources.popSound5 &&
      resources.popSound5.mute(false).volume(settings.popVolume);

    const backgroundVideo = resources.backgroundVideo;
    backgroundVideo.volume = settings.volume;

    const tl = gsap
      .timeline({ paused: true })
      .set('#alertHolder', { opacity: 1 })
      .from('#bit', { duration: 0.2, opacity: 0, scale: 0, delay: 1.6 })
      .from('#name', {
        duration: 0.6,
        ease: 'back.out(1.7)',
        scaleX: 0,
        delay: 0.0
      })
      .from('#name span', { duration: 0.2, opacity: 0 })
      .from('#amount', { duration: 0.4, opacity: 0, y: '+=10' }, '-=.4')
      .from(
        '#alert-user-message',
        { duration: 0.4, opacity: 0, y: '-=10' },
        '-=.4'
      )
      .to('#alertHolder', { duration: 0, delay: settings.delayTime })
      .to(
        '#alert-user-message',
        { duration: 0.4, opacity: 0, delay: 4, y: '-=10' },
        '-=.4'
      )
      .to('#amount', { duration: 0.4, opacity: 0, y: '+=10' }, '-=.4')
      .to('#name span', { duration: 0.2, opacity: 0 })
      .to('#name', {
        duration: 0.4,
        ease: 'back.out(1.7)',
        scaleX: 0,
        delay: 0.2
      })
      .to('#bit', { duration: 0.2, opacity: 0, scale: 0, delay: 0.5 }, '-=.6');

    if (settings.displayGif) {
      tl.set('#bit', { display: 'block' }, 0);
    }

    if (settings.fireworkType === 'classic') {
      tl.add(() => {
        gsap.set(backgroundVideo, { display: 'block' });
        backgroundVideo.play();
        launchSound && launchSound.play();
      }, 0)
        .add(() => popSound && popSound.play(), 1.55)
        .add(() => popSound && popSound.play(), 1.75)
        .add(() => popSound && popSound.play(), 1.83)
        .play();
    } else if (settings.fireworkType === 'emotePopper') {
      settings.colors = settings.colors.map(color => {
        let [r, g, b] = gsap.utils.splitColor(color);
        return PIXI.utils.rgb2hex([r / 255, g / 255, b / 255]);
      });

      settings.randomRadius = gsap.utils.random(minRadius, maxRadius, true);
      settings.velocity = gsap.utils.interpolate(
        minVelocity,
        maxVelocity,
        settings.explosionSpeed
      );
      settings.timeScale = gsap.utils.interpolate(
        1,
        minVelocity / maxVelocity,
        settings.explosionSpeed
      );

      settings.particleSize = gsap.utils.clamp(1, 40, settings.particleSize);
      settings.particleSpacing = Math.max(1, settings.particleSpacing);
      settings.maxClusters = 300;
      settings.isPolygonType = settings.particleType === 'polygon';
      settings.isOrbType = settings.particleType === 'orb';
      settings.canvas = document.querySelector('#canvas');
      settings.dpr = 1;

      let shellSize = Math.max(settings.shellSize, 1);
      let minSize = Math.min(
        settings.minExplosionSize,
        settings.maxExplosionSize
      );
      let maxSize = Math.max(
        settings.minExplosionSize,
        settings.maxExplosionSize
      );

      minSize = Math.max(minSize, settings.particleSize, shellSize);
      maxSize = Math.max(maxSize, minSize * 2);

      if (shellSize > minSize) {
        shellSize = minSize / 10;
      }

      settings.minExplosionSize = minSize;
      settings.maxExplosionSize = maxSize;
      settings.shellSize = shellSize;

      settings.randomSize = gsap.utils.random(minSize, maxSize, true);

      if (!settings.debug.enabled) {
        for (let key in settings.debug) {
          settings.debug[key] = false;
        }
      }

      const allEmotes = [
        {
          image: resources.emoteSlot1,
          launchSound: launchSound1,
          popSound: popSound1
        },
        {
          image: resources.emoteSlot2,
          launchSound: launchSound2,
          popSound: popSound2
        },
        {
          image: resources.emoteSlot3,
          launchSound: launchSound3,
          popSound: popSound3
        },
        {
          image: resources.emoteSlot4,
          launchSound: launchSound4,
          popSound: popSound4
        },
        {
          image: resources.emoteSlot5,
          launchSound: launchSound5,
          popSound: popSound5
        }
      ].filter(
        emote =>
          !!emote.image &&
          (emote.image.naturalWidth ||
            emote.image.videoWidth ||
            emote.image.width)
      );

      const emotes = [];
      const randomEmote = gsap.utils.random(allEmotes, true);
      const wrapEmote = gsap.utils.wrap(allEmotes);

      for (let i = 0; i < settings.maxFireworks; i++) {
        const image =
          settings.fireworkOrder === 'random' ? randomEmote() : wrapEmote(i);
        emotes.push(image);
      }

      console.time('STARTUP TIME');

      const fireworks = createFireworks({
        ...settings,
        popSound,
        emotes,
        onReady() {
          fireworks.play(tl);
          console.timeEnd('STARTUP TIME');
        }
      });
    } else {
      tl.play();
    }
  }

  function createFireworks(settings) {
    // START nerd-widget.min.js

    !(function (t, e) {
      'object' == typeof exports && 'undefined' != typeof module
        ? e(exports)
        : 'function' == typeof define && define.amd
        ? define(['exports'], e)
        : e(
            ((t =
              'undefined' != typeof globalThis
                ? globalThis
                : t || self).NerdWidget = {})
          );
    })(this, function (t) {
      'use strict';
      'undefined' != typeof globalThis
        ? globalThis
        : 'undefined' != typeof window
        ? window
        : 'undefined' != typeof global
        ? global
        : 'undefined' != typeof self && self;
      var e = { exports: {} };
      !(function (t, e) {
        var i;
        t.exports =
          (((i = function () {
            function t(t) {
              return s.appendChild(t.dom), t;
            }
            function e(t) {
              for (var e = 0; e < s.children.length; e++)
                s.children[e].style.display = e === t ? 'block' : 'none';
              a = t;
            }
            var a = 0,
              s = document.createElement('div');
            (s.style.cssText =
              'position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000'),
              s.addEventListener(
                'click',
                function (t) {
                  t.preventDefault(), e(++a % s.children.length);
                },
                !1
              );
            var r = (performance || Date).now(),
              o = r,
              n = 0,
              h = t(new i.Panel('FPS', '#0ff', '#002')),
              l = t(new i.Panel('MS', '#0f0', '#020'));
            if (self.performance && self.performance.memory)
              var c = t(new i.Panel('MB', '#f08', '#201'));
            return (
              e(0),
              {
                REVISION: 16,
                dom: s,
                addPanel: t,
                showPanel: e,
                begin: function () {
                  r = (performance || Date).now();
                },
                end: function () {
                  n++;
                  var t = (performance || Date).now();
                  if (
                    (l.update(t - r, 200),
                    t > o + 1e3 &&
                      (h.update((1e3 * n) / (t - o), 100), (o = t), (n = 0), c))
                  ) {
                    var e = performance.memory;
                    c.update(
                      e.usedJSHeapSize / 1048576,
                      e.jsHeapSizeLimit / 1048576
                    );
                  }
                  return t;
                },
                update: function () {
                  r = this.end();
                },
                domElement: s,
                setMode: e
              }
            );
          }).Panel = function (t, e, i) {
            var a = 1 / 0,
              s = 0,
              r = Math.round,
              o = r(window.devicePixelRatio || 1),
              n = 80 * o,
              h = 48 * o,
              l = 3 * o,
              c = 2 * o,
              d = 3 * o,
              p = 15 * o,
              m = 74 * o,
              u = 30 * o,
              g = document.createElement('canvas');
            (g.width = n),
              (g.height = h),
              (g.style.cssText = 'width:80px;height:48px');
            var f = g.getContext('2d');
            return (
              (f.font = 'bold ' + 9 * o + 'px Helvetica,Arial,sans-serif'),
              (f.textBaseline = 'top'),
              (f.fillStyle = i),
              f.fillRect(0, 0, n, h),
              (f.fillStyle = e),
              f.fillText(t, l, c),
              f.fillRect(d, p, m, u),
              (f.fillStyle = i),
              (f.globalAlpha = 0.9),
              f.fillRect(d, p, m, u),
              {
                dom: g,
                update: function (h, x) {
                  (a = Math.min(a, h)),
                    (s = Math.max(s, h)),
                    (f.fillStyle = i),
                    (f.globalAlpha = 1),
                    f.fillRect(0, 0, n, p),
                    (f.fillStyle = e),
                    f.fillText(
                      r(h) + ' ' + t + ' (' + r(a) + '-' + r(s) + ')',
                      l,
                      c
                    ),
                    f.drawImage(g, d + o, p, m - o, u, d, p, m - o, u),
                    f.fillRect(d + m - o, p, o, u),
                    (f.fillStyle = i),
                    (f.globalAlpha = 0.9),
                    f.fillRect(d + m - o, p, o, r((1 - h / x) * u));
                }
              }
            );
          }),
          i);
      })(e);
      var i = e.exports;
      const a = {
        debugEnabled: !0,
        RAD: Math.PI / 180,
        DEG: 180 / Math.PI,
        randomChoice: (t, e, i = 0.5) => (Math.random() < i ? t : e),
        randomSign: (t = 0.5) => (Math.random() < t ? 1 : -1),
        nextPow2: t => Math.pow(2, Math.ceil(Math.log(t) / Math.log(2))),
        getScale: (t, e, i) => Math.min(i / t, i / e),
        createStats() {
          const t = new i();
          return (
            t.showPanel(0),
            document.body.appendChild(t.dom),
            (t.dom.style.left = 'unset'),
            (t.dom.style.right = '0px'),
            t
          );
        },
        log(...t) {
          this.debugEnabled && console.log(...t);
        },
        time(t) {
          this.debugEnabled && console.time(t);
        },
        timeEnd(t) {
          this.debugEnabled && console.timeEnd(t);
        },
        logShade(t, e) {
          var i,
            a = parseInt,
            s = Math.round,
            [r, o, t, n] = t.split(','),
            h = (i = e < 0) ? 0 : 65025 * e;
          return (
            'rgb' +
            (n ? 'a(' : '(') +
            s(
              ((i = i ? 1 + e : 1 - e) *
                a('a' == r[3] ? r.slice(5) : r.slice(4)) ** 2 +
                h) **
                0.5
            ) +
            ',' +
            s((i * a(o) ** 2 + h) ** 0.5) +
            ',' +
            s((i * a(t) ** 2 + h) ** 0.5) +
            (n ? ',' + n : ')')
          );
        }
      };
      class s {
        constructor(t) {
          (this.fireworks = t),
            (this.particleSize = a.nextPow2(Math.max(32, t.particleSize))),
            (this.shapes = {}),
            (this.numShapes = 0),
            (this.canvas = document.createElement('canvas')),
            (this.ctx = this.canvas.getContext('2d')),
            (this.pad = 4);
          const e = this.particleSize,
            i = (this.size = e + this.pad);
          (this.width = a.nextPow2(Math.max(1024, e))),
            (this.width = a.nextPow2(Math.max(2048, e))),
            (this.cols = Math.floor(this.width / i)),
            (this.rows = 1);
          const s = e / 2,
            r = (this.glowGradient = this.ctx.createRadialGradient(
              s,
              s,
              0,
              s,
              s,
              0.25 * s
            ));
          r.addColorStop(0, 'rgba(255,255,255,0.5)'),
            r.addColorStop(1, 'rgba(255,255,255,0)'),
            this.createShapes(e),
            this.addShape(16777215, 'rect'),
            this.addShape(16777215, 'triangle'),
            this.addShape(16777215, 'polygon'),
            this.addShape(16777215, 'circle');
        }
        createShapes(t) {
          const e = t / 2;
          (this.rectPath = new Path2D()).rect(0, 0, t, t);
          const i = (this.trianglePath = new Path2D());
          i.moveTo(e, 0), i.lineTo(t, t), i.lineTo(0, t), i.closePath();
          const a = (this.polygonPath = new Path2D());
          a.moveTo(0, e),
            a.lineTo(e, 0.3 * t),
            a.lineTo(t, e),
            a.lineTo(e, 0.7 * t),
            a.closePath();
          (this.circlePath = new Path2D()).arc(e, e, 0.5 * e, 0, 2 * Math.PI);
        }
        addShape(t, e) {
          const i = t + '-' + e;
          if (this.shapes[i]) return this.shapes[i];
          const a = 'circle' === e;
          return (this.shapes[i] = this.createFrame(t, this[e + 'Path'], a));
        }
        getGradient(t) {
          const e = this.particleSize / 2,
            i = PIXI.utils.hex2rgb(t),
            s = `rgba(${(255 * i[0]) | 0},${(255 * i[1]) | 0},${
              (255 * i[2]) | 0
            }, 1)`,
            r = a.logShade(s, 0.01),
            o = this.ctx.createRadialGradient(e, e, 0.5 * e, e, e, 0 * e);
          return (
            o.addColorStop(0, r),
            o.addColorStop(1, s),
            { gradient: s, shadowColor: a.logShade(s, 0) }
          );
        }
        getTexture(t, e) {
          return this.shapes[`${t}-${e}`].texture;
        }
        createFrame(t, e, i) {
          const a = this.fireworks.dpr,
            s = this.size,
            r = Math.floor(this.numShapes / this.cols);
          let o = (this.numShapes * s) % (this.cols * s),
            n = r * s;
          this.rows = r + 1;
          const h = PIXI.utils.hex2string(t),
            l = {
              x: o,
              y: n,
              path: e,
              sSize: this.particleSize * a,
              dSize: this.particleSize,
              sx: o * a,
              sy: n * a,
              fillStyle: h,
              color: t
            };
          if (((l.rect = new PIXI.Rectangle(l.sx, l.sy, l.sSize, l.sSize)), i)) {
            const { shadowColor: e, gradient: i } = this.getGradient(t);
            (l.shadowColor = e), (l.gradient = i);
          }
          return this.numShapes++, l;
        }
        generate() {
          const t = this.fireworks.dpr,
            e = this.fireworks.useGlow;
          (this.canvas.width = this.width * t),
            (this.height = this.rows * this.size),
            (this.canvas.height = a.nextPow2(this.height * t));
          const i = this.particleSize / 2,
            s = this.ctx;
          for (const [a, r] of Object.entries(this.shapes))
            s.setTransform(t, 0, 0, t, r.x * t, r.y * t),
              r.gradient
                ? ((s.fillStyle = r.gradient),
                  e &&
                    ((s.shadowBlur = 0.5 * i), (s.shadowColor = r.shadowColor)),
                  s.fill(r.path),
                  (s.shadowColor = 'rgba(0,0,0,0)'))
                : ((s.fillStyle = r.fillStyle), s.fill(r.path));
          this.baseTexture = new PIXI.BaseTexture(this.canvas, { resolution: t });
          for (const [t, e] of Object.entries(this.shapes))
            e.texture = new PIXI.Texture(this.baseTexture, e.rect);
        }
      }
      class r {
        constructor(t, e) {
          (this.image = e),
            (this.fireworks = t),
            (this.maskFirework = t.maskFirework),
            (this.imageData = [0, 0, 0, 0]),
            (this.isValid = !1),
            (this.isVideo = e instanceof HTMLMediaElement),
            (this.baseWidth = e.naturalWidth || e.videoWidth || e.width),
            (this.baseHeight = e.naturalHeight || e.videoHeight || e.height);
          let i = this.fireworks.maxExplosionSize,
            s = this.fireworks.shellSize;
          (this.scaleMin = a.getScale(this.baseWidth, this.baseHeight, s)),
            (this.scaleMax = a.getScale(this.baseWidth, this.baseHeight, i)),
            (this.scaleMax = Math.max(2 * this.scaleMin, this.scaleMax)),
            (this.startWidth = Math.floor(this.baseWidth * this.scaleMin)),
            (this.startHeight = Math.floor(this.baseHeight * this.scaleMin)),
            (this.endWidth = Math.floor(this.baseWidth * this.scaleMax)),
            (this.endHeight = Math.floor(this.baseHeight * this.scaleMax)),
            (this.colorCache = []),
            (this.validColors = []),
            (this.isValid = !1),
            (this.minAlpha = t.minPixelAlpha);
        }
        async init() {
          const t = this.image;
          return new Promise(e => {
            if (!t) return console.log('*** FIREWORKS: Invalid Texture'), e();
            if (this.isVideo) {
              const i = () => {
                t.removeEventListener('timeupdate', i),
                  this.createImageData(),
                  e();
              };
              t.addEventListener('timeupdate', i),
                (t.currentTime = 0.5 * t.duration);
            } else this.createImageData(), e();
          });
        }
        resizeImage() {
          const t = new PIXI.Rectangle(0, 0, this.baseWidth, this.baseHeight);
          let e;
          if (this.isVideo) (e = this.image), (e.loop = !0);
          else {
            const t = document.createElement('canvas'),
              i = t.getContext('2d');
            (t.width = a.nextPow2(this.baseWidth)),
              (t.height = a.nextPow2(this.baseHeight)),
              i.drawImage(this.image, 0, 0),
              (e = t);
          }
          (this.baseTexture = new PIXI.BaseTexture(e)),
            (this.texture = new PIXI.Texture(this.baseTexture, t));
        }
        createImageData() {
          const t = this.image,
            e = document.createElement('canvas'),
            i = e.getContext('2d');
          (e.width = this.endWidth),
            (e.height = this.endHeight),
            (i.imageSmoothingEnabled = !1),
            i.drawImage(
              t,
              0,
              0,
              this.baseWidth,
              this.baseHeight,
              0,
              0,
              e.width,
              e.height
            ),
            (this.imageData = i.getImageData(0, 0, e.width, e.height).data);
          const a = Math.min(e.width, e.height) / 2;
          (this.circle = new PIXI.Circle(e.width / 2, e.height / 2, a)),
            this.maskFirework && this.createMask(),
            this.createColors(),
            this.resizeImage();
        }
        createMask() {
          const t = document.createElement('canvas'),
            e = t.getContext('2d');
          (t.width = this.startWidth), (t.height = this.startHeight);
          const i = Math.min(t.width, t.height) / 2;
          (e.fillStyle = 'rgba(255,255,255,1)'),
            e.beginPath(),
            e.arc(t.width / 2, t.height / 2, i, 0, 2 * Math.PI),
            e.fill(),
            (this.maskTexture = PIXI.Texture.from(t));
        }
        createColors() {
          const t = this.endWidth,
            e = this.endHeight;
          let i = 0,
            a = 0,
            s = 0;
          const r = [],
            o = [],
            n = this.minAlpha,
            h = this.imageData,
            l = this.circle,
            c = this.maskFirework;
          for (let d = 0; d < e; d++)
            for (let e = 0; e < t; e++) {
              const p = 4 * (d * t + e);
              if (c && !l.contains(e, d)) {
                o.push(-1);
                continue;
              }
              const m = h[p],
                u = h[p + 1],
                g = h[p + 2];
              if (h[p + 3] / 255 >= n) {
                const t = (m << 16) + (u << 8) + (0 | g);
                (i += m), (a += u), (s += g), r.push(t), o.push(t);
              } else o.push(-1);
            }
          const d = r.length,
            p = i / d,
            m = a / d,
            u = s / d;
          (this.avgColor = (p << 16) + (m << 8) + (0 | u)),
            (this.validColors = r),
            (this.colorCache = o),
            (this.isValid = !!d),
            (this.randomColor = gsap.utils.random(this.validColors, !0));
        }
        getColor(t = 0, e = 0) {
          t = Math.round(t);
          const i = (e = Math.round(e)) * this.endWidth + t,
            a = this.colorCache[i];
          return null != a ? a : -1;
        }
      }
      class o extends PIXI.Sprite {
        constructor(t, e) {
          super(e.data.texture), (this.fireworks = t), (this.emote = e);
          const i = e.data;
          (this.width = i.startWidth),
            (this.height = i.startHeight),
            this.anchor.set(0.5),
            e.data.maskTexture &&
              ((this.maskSprite = new PIXI.Sprite(e.data.maskTexture)),
              this.maskSprite.anchor.set(0.5),
              (this.mask = this.maskSprite));
        }
        update(t = 0, e = 0, i = 0) {
          (this.x = t),
            (this.y = e),
            (this.rotation = i),
            this.maskSprite &&
              ((this.maskSprite.x = t),
              (this.maskSprite.y = e),
              (this.maskSprite.rotation = i));
        }
        play() {
          this.isVideo;
        }
        pause() {
          this.isVideo;
        }
      }
      class n {
        constructor(t = 0, e = 0) {
          (this.x = t), (this.y = e);
        }
        static fromBezier(t, e) {
          var i = t[0],
            a = t[1],
            s = t[2],
            r = t[3],
            o = n.lerp(i, a, e),
            h = n.lerp(a, s, e),
            l = n.lerp(s, r, e);
          return o.lerp(h, e), h.lerp(l, e), o.lerp(h, e);
        }
        static centroid(t) {
          var e = new n(),
            i = t.length;
          if (1 === i) return e.copy(t[0]);
          for (var a = 0; a < i; a++) n.add(e, t[a]);
          return e;
        }
        static lerp(t, e, i) {
          var a = t.x + (e.x - t.x) * i,
            s = t.y + (e.y - t.y) * i;
          return new n(a, s);
        }
        static copy(t) {
          return new n(t.x, t.y);
        }
        static equals(t, e) {
          return t.x === e.x && t.y === e.y;
        }
        static fuzzyEquals(t, e, i = 1e-6) {
          var a = t.x,
            s = t.y,
            r = e.x,
            o = e.y;
          return (
            Math.abs(a - r) <= i * Math.max(1, Math.abs(a), Math.abs(r)) &&
            Math.abs(s - o) <= i * Math.max(1, Math.abs(s), Math.abs(o))
          );
        }
        static add(t, e) {
          return new n(t.x + e.x, t.y + e.y);
        }
        static subtract(t, e) {
          return new n(e.x - t.x, e.y - t.y);
        }
        static multiply(t, e) {
          return new n(t.x * e, t.y * e);
        }
        static divide(t, e) {
          return new n(t.x / e, t.y / e);
        }
        static fromPoints(t, e) {
          return new n(e.x - t.x, e.y - t.y);
        }
        static negate(t) {
          return new n(-t.x, -t.y);
        }
        static normalize(t) {
          var e = t.x,
            i = t.y,
            a = e * e + i * i;
          return (
            a > 0 && ((a = 1 / Math.sqrt(a)), (t.x = t.x * a), (t.y = t.y * a)), t
          );
        }
        static parse(t, e = 'x', i = 'y') {
          var a = new n();
          return (
            t[e] && (a.x = parseInt(t[e], 10)),
            t[i] && (a.y = parseInt(t[i], 10)),
            a
          );
        }
        static mid(t, e) {
          var i = (t.x + e.x) / 2,
            a = (t.y + e.y) / 2;
          return new n(i, a);
        }
        add(t) {
          return (this.x += t.x), (this.y += t.y), this;
        }
        angle() {
          var t = Math.atan2(this.y, this.x);
          return t < 0 && (t += 2 * Math.PI), t;
        }
        ceil() {
          return (this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this;
        }
        clone() {
          return new n(this.x, this.y);
        }
        copy(t) {
          return this.set(t.x, t.y);
        }
        copyTo(t) {
          return (t.x = this.x), (t.y = this.y), t;
        }
        floor() {
          return (
            (this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this
          );
        }
        subtract(t) {
          return (this.x -= t.x), (this.y -= t.y), this;
        }
        multiply(t) {
          return (this.x *= t), (this.y *= t), this;
        }
        divide(t) {
          return (this.x /= t), (this.y /= t), this;
        }
        cross(t) {
          return this.x * t.y - this.y * t.x;
        }
        dot(t) {
          return this.x * t.x + this.y * t.y;
        }
        distance(t) {
          var e = this.x - t.x,
            i = this.y - t.y;
          return Math.sqrt(e * e + i * i);
        }
        distanceSq(t) {
          var e = this.x - t.x,
            i = this.y - t.y;
          return e * e + i * i;
        }
        inverse() {
          return (this.x = 1 / this.x), (this.y = 1 / this.y), this;
        }
        invert() {
          return this.set(this.y, this.x);
        }
        isZero() {
          return 0 === this.x && 0 === this.y;
        }
        length() {
          return Math.sqrt(this.x * this.x + this.y * this.y);
        }
        lengthSq() {
          return this.x * this.x + this.y * this.y;
        }
        lerp(t, e) {
          return (
            (this.x += (t.x - this.x) * e), (this.y += (t.y - this.y) * e), this
          );
        }
        min(t) {
          return (
            (this.x = Math.min(this.x, t.x)),
            (this.y = Math.min(this.y, t.y)),
            this
          );
        }
        max(t) {
          return (
            (this.x = Math.max(this.x, t.x)),
            (this.y = Math.max(this.y, t.y)),
            this
          );
        }
        negate() {
          return (this.x = -this.x), (this.y = -this.y), this;
        }
        normalize() {
          var t = this.x,
            e = this.y,
            i = t * t + e * e;
          return (
            i > 0 &&
              ((i = 1 / Math.sqrt(i)),
              (this.x = this.x * i),
              (this.y = this.y * i)),
            this
          );
        }
        normalRightHand() {
          return this.set(-1 * this.y, this.x);
        }
        perp() {
          return this.set(-this.y, this.x);
        }
        rperp() {
          return this.set(this.y, -this.x);
        }
        random(t = 1) {
          var e = 2 * Math.random() * Math.PI;
          return (this.x = Math.cos(e) * t), (this.y = Math.sin(e) * t), this;
        }
        resize(t) {
          return this.normalize().scale(t);
        }
        round() {
          return (
            (this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this
          );
        }
        rotate(t, e, i) {
          var a = this.x - t.x,
            s = this.y - t.y;
          if (null == i) {
            var r = Math.sin(e),
              o = Math.cos(e);
            (this.x = a * o - s * r + t.x), (this.y = a * r + s * o + t.y);
          } else {
            var n = e + Math.atan2(s, a);
            (this.x = t.x + i * Math.cos(n)), (this.y = t.y + i * Math.sin(n));
          }
          return this;
        }
        scale(t) {
          return (this.x *= t), (this.y *= t), this;
        }
        scaleAndAdd(t, e) {
          return (this.x += t.x * e), (this.y += t.y * e), this;
        }
        set(t, e) {
          return (this.x = t || 0), (this.y = e || (0 !== e ? t : 0)), this;
        }
        transformMatrix(t) {
          var e = this.x,
            i = this.y;
          return (
            (this.x = t.a * e + t.c * i + t.tx),
            (this.y = t.b * e + t.d * i + t.ty),
            this
          );
        }
        verticalAngle() {
          return Math.atan2(this.x, this.y);
        }
        zero() {
          return (this.x = this.y = 0), this;
        }
      }
      class h {
        constructor(t = []) {
          (this.particleData = t),
            (this.numParticles = t.length),
            (this.wrapData = gsap.utils.wrap(t)),
            (this.container = new PIXI.Container()),
            (this.container.visible = !1),
            (this.totalDuration = 0),
            (this.alive = !0);
        }
        update(t, e) {
          (this.shader.uniforms.center[0] = t),
            (this.shader.uniforms.center[1] = e);
        }
        play() {
          (this.container.visible = !0),
            (this.animation = gsap.to(this.shader.uniforms, {
              paused: this.fireworks.debug.particles,
              time: this.totalDuration,
              duration: this.totalDuration,
              ease: 'none',
              onComplete: () => (this.alive = !1)
            }));
        }
        createMesh({ positions: t, index: e, uvs: i }, a) {
          const s = (this.geometry = new PIXI.Geometry()
            .addAttribute('aVertexPosition', t, 2)
            .addAttribute('aUvs', i, 2)
            .addIndex(e));
          (s.instanced = !0),
            (s.instanceCount = a),
            this.createBuffer(a),
            this.addAttributes();
          const r = new PIXI.State(),
            o = new PIXI.Mesh(s, this.shader, r);
          return (r.blend = !0), (r.blendMode = PIXI.BLEND_MODES.NORMAL_NPM), o;
        }
        addAttributes() {
          const { geometry: t, stride: e, attrs: i, buffer: a } = this;
          i.forEach(({ key: i, size: s, offset: r }) => {
            t.addAttribute(i, a, s, !1, PIXI.TYPES.FLOAT, 4 * e, r, !0);
          });
        }
        createAttributes(t = []) {
          let e = 0;
          t.forEach(t => {
            (t.offset = 4 * e), (e += t.size);
          }),
            (this.stride = e),
            (this.attrs = t);
        }
        boxVertices(t) {
          return {
            positions: [-t, -t, t, -t, t, t, -t, t],
            index: [0, 1, 2, 0, 2, 3],
            uvs: [0, 0, 1, 0, 1, 1, 0, 1]
          };
        }
        triangleVertices(t) {
          const e = (2 * Math.PI) / 3,
            i = [];
          for (let a = 0; a < 3; a++)
            i.push(t * Math.sin(a * e)), i.push(-t * Math.cos(a * e));
          return { positions: i, index: [0, 1, 2], uvs: [0, 0, 1, 0, 1, 1] };
        }
      }
      const l = gsap.utils.random(0.5, 1, !0),
        c = gsap.utils.random(0.25, 1, !0);
      gsap.utils.random(0, 0.2, !0);
      const d = gsap.utils.random(45 * a.RAD, 90 * a.RAD, !0),
        p = a.randomSign,
        m = 15 * a.RAD,
        u = gsap.utils.random(-m, m, !0),
        g = gsap.utils.random(-0.5, 0.5, !0),
        f = gsap.utils.random(0.1, 0.3, !0);
      class x extends h {
        constructor(t, e) {
          super(e.particleData),
            (this.shellSize = e.shellSize),
            (this.emitterRotation = e.rotation),
            (this.fireworks = t),
            (this.randomDrop = gsap.utils.random(50, 60, !0)),
            (this.randomDrop = gsap.utils.random(50, 100, !0)),
            this.createAttributes([
              { key: 'color', size: 3 },
              { key: 'positionStart', size: 2 },
              { key: 'positionEnd', size: 2 },
              { key: 'positionTime', size: 2 },
              { key: 'rotationRange', size: 2 },
              { key: 'rotationTime', size: 2 },
              { key: 'scaleRange', size: 2 },
              { key: 'scaleTime', size: 2 },
              { key: 'alphaRange', size: 2 },
              { key: 'alphaTime', size: 2 },
              { key: 'dropRange', size: 2 },
              { key: 'dropTime', size: 2 }
            ]);
          this.shader = PIXI.Shader.from(
            'precision mediump float;attribute vec2 aVertexPosition;attribute vec2 aUvs;attribute vec3 color;attribute vec2 positionStart;attribute vec2 positionEnd;attribute vec2 positionTime;attribute vec2 rotationRange;attribute vec2 rotationTime;attribute vec2 scaleRange;attribute vec2 scaleTime;attribute vec2 alphaRange;attribute vec2 alphaTime;attribute vec2 dropRange;attribute vec2 dropTime;uniform mat3 translationMatrix;uniform mat3 projectionMatrix;uniform float time;uniform vec2 center;varying float vAlpha;varying vec3 vColor;varying vec2 vUvs;float sineIn(float t){return-cos(t*1.57079632679)+1.0;}float power2Out(float t){float f=t-1.0;return f*f*f+1.0;}float power1Out(float t){return t*(2.0-t);}vec2 rotate(vec2 v,float a){float s=sin(a);float c=cos(a);mat2 m=mat2(c,s,-s,c);return m*v;}void main(){float positionProgress=clamp(time-positionTime.x,0.0,positionTime.y)/positionTime.y;float rotationProgress=clamp(time-rotationTime.x,0.0,rotationTime.y)/rotationTime.y;float scaleProgress=clamp(time-scaleTime.x,0.0,scaleTime.y)/scaleTime.y;float alphaProgress=clamp(time-alphaTime.x,0.0,alphaTime.y)/alphaTime.y;float dropProgress=clamp(time-dropTime.x,0.0,dropTime.y)/dropTime.y;float positionRatio=power2Out(positionProgress);float rotationRatio=power1Out(rotationProgress);float scaleRatio=power1Out(scaleProgress);float alphaRatio=power1Out(alphaProgress);float dropRatio=sineIn(dropProgress);vec2 position=mix(positionStart,positionEnd,positionRatio)+center;float scale=mix(scaleRange.x,scaleRange.y,scaleRatio);float rotation=mix(rotationRange.x,rotationRange.y,rotationRatio);float alpha=mix(alphaRange.x,alphaRange.y,alphaRatio);float drop=mix(dropRange.x,dropRange.y,dropRatio);vec2 pos=rotate(aVertexPosition*scale,rotation)+position;pos.y+=drop;vAlpha=alpha;vColor=color;vUvs=aUvs;gl_Position=vec4((projectionMatrix*translationMatrix*vec3(pos,1.0)).xy,0.0,1.0);}',
            'precision mediump float;varying float vAlpha;varying vec3 vColor;varying vec2 vUvs;void main(){gl_FragColor=vec4(vColor,vAlpha);}',
            { center: [0, 0], time: 0 }
          );
          let i = t.particleSize,
            a = Math.round(this.numParticles / 2),
            s = this.createMesh(this.boxVertices(i), a),
            r = this.createMesh(this.triangleVertices(1.4 * i), a);
          this.container.addChild(s, r);
        }
        createBuffer(t) {
          let {
              stride: e,
              wrapData: i,
              fireworks: a,
              emitterRotation: s,
              shellSize: r
            } = this,
            { maxExplosionSize: o, randomSize: h } = a,
            m = 0,
            x = (this.buffer = new PIXI.Buffer(new Float32Array(t * e))),
            y = x.data;
          for (let x = 0; x < t; x++) {
            let t = i(x),
              { tint: v, dx: w, dy: P, centered: b } = t,
              S = x * e,
              M = l(),
              z = 0,
              T = c(),
              I = 0,
              C = Math.random() * Math.PI,
              k = d() * p();
            a.debug.particles &&
              ((C = s), (k = s), (M = 1), (z = 1), (T = 1), (I = 1));
            let R = new n(),
              D = new n(w, P),
              E = D.clone();
            D.rotate(R, s);
            let A = r / o,
              X = h() / o;
            (X = gsap.utils.random(0.8 * X, 1.2 * X)), D.scale(A);
            let V = E.length();
            if (Math.random() < 0.5) V += V * g();
            else {
              let t = D.length();
              V = t + t * g();
            }
            E.rotate(R, s + u(), V), a.debug.particles;
            let H = E.distance(D),
              W = this.fireworks.velocity,
              F = 0.9 * W,
              O = 0.3 * W;
            W = gsap.utils.random(W - F, W + O);
            let U = H / W,
              Y = 0 + U;
            Y > m && (m = Y);
            let L = f();
            (y[S++] = v[0]),
              (y[S++] = v[1]),
              (y[S++] = v[2]),
              (y[S++] = D.x),
              (y[S++] = D.y),
              (y[S++] = E.x),
              (y[S++] = E.y),
              (y[S++] = 0),
              (y[S++] = U),
              (y[S++] = C),
              (y[S++] = k),
              (y[S++] = 0),
              (y[S++] = U * L),
              (y[S++] = T),
              (y[S++] = I),
              (y[S++] = 0),
              (y[S++] = U * L),
              (y[S++] = M),
              (y[S++] = z),
              (y[S++] = 0),
              (y[S++] = U * L),
              (y[S++] = 0),
              (y[S++] = 0.25 * E.distance(D)),
              (y[S++] = 0),
              (y[S++] = U * L);
          }
          return (this.totalDuration = m), x;
        }
      }
      const y = PIXI.Texture.from(
          (function (t = 20) {
            const e = document.createElement('canvas'),
              i = e.getContext('2d');
            (e.width = 100), (e.height = t);
            const a = gsap.utils.random(['out', 'both', 'none'], !0),
              s = [];
            for (let e = 0; e < t; e++) {
              const t = RoughEase.config({
                template: 'power3.out',
                strength: 2,
                points: 100,
                taper: a(),
                randomize: !0,
                clamp: !0
              });
              s.push(t);
            }
            return (
              s.forEach((t, e) => {
                for (let a = 0; a < 100; a++) {
                  const s = 255 * t(a / 99);
                  (i.fillStyle = `rgb(${s}, ${s}, ${s})`), i.fillRect(a, e, 1, 1);
                }
              }),
              e
            );
          })(20)
        ),
        v = gsap.utils.random(0.5, 1, !0),
        w = gsap.utils.random(0.75, 1, !0),
        P = gsap.utils.random(1.4, 1.6, !0),
        b = gsap.utils.random(-10, 10, !0),
        S = gsap.utils.random(50, 60, !0),
        M = gsap.utils.random(0, 20, 1, !0);
      class z extends h {
        constructor(t, e) {
          super(e.particleData),
            (this.shellSize = e.shellSize),
            (this.emitterRotation = e.rotation),
            (this.fireworks = t),
            (this.randomDuration = t.randomDuration),
            this.createAttributes([
              { key: 'color', size: 3 },
              { key: 'positionStart', size: 2 },
              { key: 'positionEnd', size: 2 },
              { key: 'positionTime', size: 2 },
              { key: 'scaleRange', size: 2 },
              { key: 'scaleTime', size: 2 },
              { key: 'alphaRange', size: 2 },
              { key: 'alphaTime', size: 2 },
              { key: 'dropRange', size: 2 },
              { key: 'dropTime', size: 2 },
              { key: 'fizzleVars', size: 3 }
            ]);
          let i = { center: [0, 0], time: 0, uSampler2: y };
          this.shader = PIXI.Shader.from(
            'precision mediump float;attribute vec2 aVertexPosition;attribute vec2 aUvs;attribute vec3 color;attribute vec2 positionStart;attribute vec2 positionEnd;attribute vec2 positionTime;attribute vec2 scaleRange;attribute vec2 scaleTime;attribute vec2 alphaRange;attribute vec2 alphaTime;attribute vec2 dropRange;attribute vec2 dropTime;attribute vec3 fizzleVars;uniform mat3 translationMatrix;uniform mat3 projectionMatrix;uniform float time;uniform vec2 center;varying float vAlpha;varying vec3 vColor;varying vec2 vUvs;varying float vFizzleProgress;varying float vFizzleY;float sineIn(float t){return-cos(t*1.57079632679)+1.0;}float power2Out(float t){float f=t-1.0;return f*f*f+1.0;}float power1Out(float t){return t*(2.0-t);}vec2 rotate(vec2 v,float a){float s=sin(a);float c=cos(a);mat2 m=mat2(c,s,-s,c);return m*v;}void main(){float positionProgress=clamp(time-positionTime.x,0.0,positionTime.y)/positionTime.y;float scaleProgress=clamp(time-scaleTime.x,0.0,scaleTime.y)/scaleTime.y;float alphaProgress=clamp(time-alphaTime.x,0.0,alphaTime.y)/alphaTime.y;float dropProgress=clamp(time-dropTime.x,0.0,dropTime.y)/dropTime.y;float fizzleProgress=clamp(time-fizzleVars.x,0.0,fizzleVars.y)/fizzleVars.y;float positionRatio=power2Out(positionProgress);float scaleRatio=power1Out(scaleProgress);float alphaRatio=power1Out(alphaProgress);float dropRatio=sineIn(dropProgress);vec2 position=mix(positionStart,positionEnd,positionRatio)+center;float scale=mix(scaleRange.x,scaleRange.y,scaleRatio);float alpha=mix(alphaRange.x,alphaRange.y,alphaRatio);float drop=mix(dropRange.x,dropRange.y,dropRatio);vec2 pos=rotate(aVertexPosition*scale,0.0)+position;pos.y+=drop;vAlpha=alpha;vColor=color;vUvs=aUvs;vFizzleProgress=fizzleProgress;vFizzleY=fizzleVars.z;gl_Position=vec4((projectionMatrix*translationMatrix*vec3(pos,1.0)).xy,0.0,1.0);}',
            'precision mediump float;varying float vAlpha;varying vec3 vColor;varying vec2 vUvs;varying float vFizzleProgress;varying float vFizzleY;uniform float time;uniform sampler2D uSampler2;float circle(vec2 uvs,float r){vec2 dist=uvs-vec2(0.5);return 1.0-smoothstep(r-(r*0.01),r+(r*0.01),dot(dist,dist)*4.0);}float light(vec2 uv,float size){size*=size;return size/dot(uv,uv);}void main(){vec2 pos=vUvs-vec2(0.5);float easeProgress=texture2D(uSampler2,vec2(vFizzleProgress,vFizzleY)).r;float size=0.25*(1.0-easeProgress);vec3 color=vColor*light(pos,size);float a=circle(vUvs,size);gl_FragColor=vec4(color,a);}',
            i
          );
          let a = t.particleSize,
            s = this.createMesh(this.boxVertices(a), this.numParticles);
          this.container.addChild(s);
        }
        createBuffer(t) {
          let {
              stride: e,
              wrapData: i,
              emitterRotation: a,
              fireworks: s,
              shellSize: r
            } = this,
            { maxExplosionSize: o, randomSize: h, timeScale: l } = s,
            c = 0,
            d = (this.buffer = new PIXI.Buffer(new Float32Array(t * e))),
            p = d.data,
            m = h();
          for (let s = 0; s < t; s++) {
            let t = i(s),
              { tint: h, dx: d, dy: u } = t,
              g = s * e,
              f = v(),
              x = 0,
              y = w(),
              z = 0.6 * y,
              T = new n(),
              I = new n(d, u),
              C = I.clone();
            (C.x += b()), (C.y += b()), I.rotate(T, a);
            let k = r / o,
              R = m / o;
            I.scale(k), C.rotate(T, a).scale(R);
            let D = 0,
              E = P() * l,
              A = gsap.utils.random(0.83 * E, 1.6 * E),
              X = gsap.utils.random(0.33 * E, 0.66 * E),
              V = A + X,
              H = Math.max(D + E, A + X);
            H > c && (c = H),
              (p[g++] = h[0]),
              (p[g++] = h[1]),
              (p[g++] = h[2]),
              (p[g++] = I.x),
              (p[g++] = I.y),
              (p[g++] = C.x),
              (p[g++] = C.y),
              (p[g++] = 0),
              (p[g++] = E),
              (p[g++] = y),
              (p[g++] = z),
              (p[g++] = 0),
              (p[g++] = H),
              (p[g++] = f),
              (p[g++] = x),
              (p[g++] = 0),
              (p[g++] = V),
              (p[g++] = 0),
              (p[g++] = S()),
              (p[g++] = 0),
              (p[g++] = H),
              (p[g++] = A),
              (p[g++] = X),
              (p[g++] = M() / 20);
          }
          return (this.totalDuration = c), d;
        }
      }
      class T {
        constructor(t, e) {
          (this.emote = e), (this.fireworks = t), (this.image = new o(t, e));
          let i = t.shellSize;
          i += i * gsap.utils.random(-0.2, 0.2);
          let s = a.getScale(
            this.emote.data.startWidth,
            this.emote.data.startHeight,
            i
          );
          (this.image.width = Math.floor(this.emote.data.startWidth * s)),
            (this.image.height = Math.floor(this.emote.data.startHeight * s)),
            (this.shellSize = i),
            (this.imageData = e.data),
            (this.exploded = !1),
            (this.launched = !1),
            (this.x = 0),
            (this.y = 0),
            (this.rotation = 0),
            (this.rotationSign = 1),
            (this.particleData = []),
            (this.aliveCount = 1),
            (this.isValid = !1),
            (this.alive = !0),
            (this.container = new PIXI.Container()),
            (this.imageContainer = new PIXI.Container()),
            (this.particleContainer = new PIXI.Container()),
            this.container.addChild(this.imageContainer, this.particleContainer),
            this.imageContainer.addChild(this.image),
            this.image.maskSprite &&
              this.imageContainer.addChild(this.image.maskSprite),
            t.emitterContainer.addChild(this.container);
        }
        prepare() {
          this.createParticles();
        }
        play() {
          this.image.play();
        }
        launch() {
          this.emote.launchSound && this.emote.launchSound.play(),
            (this.launched = !0);
        }
        explode() {
          const t = this.fireworks.debug;
          this.particles.play(),
            this.emote.popSound && this.emote.popSound.play(),
            t.emitters
              ? (this.image.alpha = 0.5)
              : ((this.image.alpha = 0),
                this.container.removeChild(this.imageContainer)),
            (this.exploded = !0);
        }
        init() {
          this.fireworks.isOrbType
            ? (this.particles = new z(this.fireworks, this))
            : (this.particles = new x(this.fireworks, this)),
            this.particleContainer.addChild(this.particles.container);
        }
        filterCulsters() {
          let t = this.fireworks.maxClusters,
            e = 0;
          this.particleData = this.particleData.filter(
            i => !i.centered || (e++, e < t)
          );
        }
        createParticles() {
          const t = this.fireworks,
            { minParticles: e } = this.fireworks;
          if (t.isOrbType)
            return (
              this.addParticles(),
              console.log('NUM PARTICLES', this.particleData.length),
              void (this.isValid = this.particleData.length > -1)
            );
          this.addParticles();
          let i = this.particleData.length;
          if (
            (i > -1 && i < e && this.addParticles(),
            (i = this.particleData.length),
            console.log('LEN 1', i),
            this.addParticles(),
            (i = this.particleData.length),
            console.log('LEN 2', i),
            i)
          ) {
            for (; i < e; ) this.addParticles(), (i = this.particleData.length);
            console.log('NUM PARTICLES', this.particleData.length),
              (this.isValid = !0);
          } else console.log("EMITTER COULDN'T ADD ANY PARTICLES");
        }
        createCoords() {
          const { fireworks: t, imageData: e } = this,
            i = e.endWidth,
            a = e.endHeight,
            s = t.particleSpacing;
          let r = [],
            o = [];
          for (let t = 0; t < a; t += s) {
            o.push(t);
            for (let t = 0; t < i; t += s) r.push();
          }
          (this.randomX = gsap.utils.random(r, !0)),
            (this.randomY = gsap.utils.random(o, !0));
        }
        addRandomParticles(t = 0) {
          const { fireworks: e, imageData: i } = this,
            a = i.endWidth,
            s = i.endHeight;
          e.particleSpacing,
            gsap.utils.random(0, a, 1, !0),
            gsap.utils.random(0, s, 1, !0);
          for (let e = 0; e < t; e++)
            console.log('RANDOM', this.randomX(), this.randomY());
        }
        addParticles(t = !1, e = !1) {
          const { fireworks: i, imageData: a } = this,
            s = a.endWidth,
            r = a.endHeight,
            o = i.particleSpacing;
          for (let t = 0; t < r; t += o)
            for (let e = 0; e < s; e += o) this.addParticle(e, t);
        }
        addParticle(t, e) {
          const { fireworks: i, imageData: a } = this,
            s = a.endWidth / 2,
            r = a.endHeight / 2,
            o = i.particleSpacing / 2;
          let n = t + o,
            h = e + o,
            l = a.getColor(n, h);
          if (l < 0) return;
          const c = {
            centered: !1,
            tint: PIXI.utils.hex2rgb(l),
            dx: n - s,
            dy: h - r
          };
          this.particleData.push(c);
        }
        update() {
          const {
            exploded: t,
            fireworks: e,
            image: i,
            x: a,
            y: s,
            rotation: r
          } = this;
          !this.launched && s < 0 && this.launch(),
            t || (i.update(a, s, r), this.particles.update(a, s)),
            this.particles.alive ||
              ((this.alive = !1), e.emitterContainer.removeChild(this.container));
        }
      }
      class I extends PIXI.Application {
        constructor(t) {
          super({
            resolution: t.dpr,
            view: t.canvas,
            autoStart: !1,
            resizeTo: window,
            backgroundAlpha: 0,
            powerPreference: 'high-performance'
          }),
            Object.assign(this, t),
            t.debug.stats && (this.stats = a.createStats()),
            (this.canPlay = !1),
            (this.update = this.update.bind(this)),
            (this.fireworksTimeline = gsap.timeline({ paused: !0 })),
            (this.trailParticles = []),
            (this.shapeTextures = new s(this)),
            this.colors.forEach(t => {
              this.shapeTextures.addShape(t, 'rect'),
                this.shapeTextures.addShape(t, 'triangle');
            }),
            (this.randomColor = gsap.utils.random(this.colors, !0)),
            (this.randomShape = gsap.utils.random(
              ['triangle', 'rect', 'polygon'],
              !0
            )),
            (this.stage.filterArea = this.screen),
            (this.emitterContainer = new PIXI.Container()),
            (this.particleContainer = new PIXI.Container()),
            (this.trailContainer = new PIXI.Container()),
            (this.mainContainer = new PIXI.Container()),
            this.mainContainer.addChild(
              this.trailContainer,
              this.emitterContainer,
              this.particleContainer
            ),
            this.emotes.length ? this.prepare() : this.fireReady();
        }
        async prepare() {
          this.emoteData = new Map();
          const t = this.emotes.map(t =>
            this.emoteData.has(t)
              ? t
              : (this.emoteData.set(t),
                (t.data = new r(this, t.image)),
                t.data.init())
          );
          await Promise.all(t),
            (this.emitters = this.emotes
              .filter(t => t.data.isValid)
              .map(t => new T(this, t))),
            this.onResize(),
            (this.mainExplodeY = -(this.height - this.mainExplodeY)),
            this.emitters.forEach(t => t.prepare()),
            console.time('INIT TIME'),
            this.init(),
            console.timeEnd('INIT TIME'),
            window.addEventListener('resize', t => this.onResize()),
            this.fireReady();
        }
        init() {
          this.shapeTextures.generate(),
            (this.shapesBaseTexture = this.shapeTextures.baseTexture),
            (this.shapesSprite = new PIXI.Sprite(
              new PIXI.Texture(this.shapesBaseTexture)
            )),
            this.debug.shapes && this.stage.addChild(this.shapesSprite),
            this.stage.addChild(this.mainContainer),
            (this.canPlay = !0);
          const { cx: t, mainExplodeY: e } = this,
            i = Math.min(this.spawnWidth, this.width - 200) / 2;
          let s = 1;
          const r = gsap.utils.random(100, i, !0),
            o = gsap.utils.random(e - 200, e + 200, !0),
            n = gsap.utils.random(30 * a.RAD, 75 * a.RAD, !0),
            h = gsap.utils.random(0.1, 0.5, !0),
            l = gsap.utils.random(50, 80, !0);
          this.emitters.forEach((i, c) => {
            const d = !c,
              p = a.randomChoice(1, -1),
              m = l();
            let u, g, f;
            if (d) (g = e - m), (f = e), (u = 0);
            else if (((g = o()), (f = g + m), this.fireworkDelay)) {
              const t = 0.2 * this.fireworkDelay;
              u = this.fireworkDelay * c + gsap.utils.random(-t, t);
            } else u = h();
            (i.rotationSign = p),
              (i.x = d ? t : t + r() * s),
              (i.y = this.height),
              (s *= -1);
            const x = gsap
              .timeline({ paused: !0 })
              .to(i, { duration: 2, ease: 'none', rotation: '+=' + n() * p }, 0)
              .to(i, { duration: 1, ease: 'sine.out', y: g }, 0)
              .to(i, { duration: 1, ease: 'sine.in', y: 0 }, '>');
            x.time(1, !0);
            let y = 0;
            for (let t = 0; t <= 1; t += 0.01) {
              const e = 1 + 1 * t;
              if ((x.time(e, !0), i.y > f)) {
                i.init(), (y = e);
                break;
              }
            }
            x.progress(0, !0);
            const v = y / x.duration(),
              w = gsap
                .timeline({
                  onStart: () => {
                    i.play();
                  }
                })
                .to(
                  x,
                  {
                    duration: this.explodeTime,
                    progress: v,
                    ease: 'none',
                    onComplete: () => {
                      x.kill(), i.explode();
                    }
                  },
                  0
                ),
              P = this.createTrailParticles({
                emitter: i,
                startY: i.y,
                endY: f,
                isMain: d,
                delay: u
              });
            w.add(P, 0), this.fireworksTimeline.add(w, u);
          });
        }
        createTrailParticles(t) {
          const { delay: e, emitter: i, endY: s, isMain: r } = t,
            { randomColor: o, shapeTextures: n } = this,
            h = Math.min(i.image.width, i.image.height),
            l = Math.min(10, h / 2);
          gsap.utils.random(0, 0.5, !0);
          const c = gsap.utils.random(100, 150, !0),
            d = gsap.utils.random(50, l, !0),
            p = gsap.utils.random(0.2 * s, 0.5 * s, !0),
            m = gsap.utils.random(360 * a.RAD, 720 * a.RAD, !0),
            u = gsap.utils.random(['triangle', 'rect'], !0),
            g = gsap.utils.random(10, 15, !0),
            f = r ? gsap.utils.random(6, 9, 1) : gsap.utils.random(2, 3, 1),
            x = gsap.timeline();
          for (let t = 0; t < f; t++) {
            const t = o(),
              e = i.x + d() * a.randomChoice(1, -1),
              r = u(),
              h = a.randomChoice(1, -1),
              l = p(),
              f = i.y + l,
              y = s - l,
              v = y + c(),
              w = n.addShape(t, r).texture,
              P = new PIXI.Sprite(w);
            (P.tint = t),
              (P.alive = !1),
              (P.alpha = 0),
              (P.rotation = Math.random() * Math.PI),
              P.position.set(e, f),
              P.anchor.set(0.5),
              (P.width = P.height = g()),
              this.trailContainer.addChild(P);
            const b = 1,
              S = gsap
                .timeline({ paused: !0 })
                .to(P, { duration: b, y: y, ease: 'sine.out' })
                .to(P, { duration: b, y: 0, ease: 'sine.in' })
                .to(
                  P,
                  {
                    duration: 2 * b,
                    rotation: '+=' + m() * h,
                    ease: 'power3.in'
                  },
                  0
                );
            let M = 0;
            for (let t = 0; t <= 1; t += 0.01) {
              const e = b + b * t;
              if ((S.time(e, !0), P.y > v)) {
                M = e;
                break;
              }
            }
            const z = M - b;
            S.to(
              P.scale,
              { ease: 'power3.in', duration: 2 * z, x: 0, y: 0 },
              b - z
            ),
              S.progress(0, !0);
            const T = M / S.duration(),
              I = this.explodeTime + 0.1,
              C = I + 0.3,
              k = gsap.utils.random(I, C),
              R = gsap
                .timeline({
                  onStart: () => {
                    (P.alive = !0), (P.alpha = 1);
                  },
                  onComplete: () => {
                    (P.alive = !1), S.kill();
                  }
                })
                .to(S, { duration: k, progress: T, ease: 'none' });
            x.add(R, 0), this.trailParticles.push(P);
          }
          return x;
        }
        onResize() {
          (this.width = this.screen.width),
            (this.height = this.screen.height),
            (this.cx = this.width / 2),
            (this.cy = this.height / 2),
            (this.offsetY = this.height),
            (this.mainContainer.y = this.offsetY),
            this.renderer.resize(this.width, this.height);
        }
        play(t) {
          this.canPlay
            ? (this.fireworksTimeline.play(0),
              t.play(0),
              gsap.ticker.add(this.update),
              this.update())
            : a.log("*** Fireworks can't play");
        }
        kill() {
          gsap.ticker.remove(this.update),
            this.debug.stats && a.log('*** Fireworks complete');
        }
        fireReady() {
          this.onReady && this.onReady.call(this, this);
        }
        update() {
          const { emitters: t, trailParticles: e } = this;
          let i = 0;
          for (let t = 0; t < e.length; t++) {
            e[t].alive && i++;
          }
          for (let e = 0; e < t.length; e++) {
            const a = t[e];
            a.update(), a.alive && i++;
          }
          i || this.kill(),
            this.debug.stats && this.stats.update(),
            this.renderer.render(this.stage);
        }
      }
      (I.utils = a),
        (t.Fireworks = I),
        Object.defineProperty(t, '__esModule', { value: !0 });
    });

    // END nerd-widget.min.js

    const { Fireworks } = NerdWidget;

    Fireworks.utils.debugEnabled = settings.debug.enabled;

    return new Fireworks(settings);
  }
})();
