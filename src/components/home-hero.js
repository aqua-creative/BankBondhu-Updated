import {icon, link} from './ui.js';
import {lessons, providers} from '../data/catalog.js';

export function homeHero() {
  return `<section class="hero"><div class="hero-aurora" data-hero-aurora aria-hidden="true"></div><div class="wrap hero-grid">
    <div class="hero-copy">
      <div class="hero-tag"><span></span> YOUR FINANCIAL FRIEND, IN BANGLADESH</div>
      <h1>A little knowledge. <br><em>A brighter <br>financial future.</em></h1>
      <p>Make sense of banking, build better saving habits, and take your next step with confidence. Let’s start where you are.</p>
      <div class="actions">${link('Explore banking','/services')} ${link('Plan your savings','/invest','btn outline')}</div>
      <div class="hero-foot">${icon('shield',18)} Free to learn <span aria-hidden="true">·</span> No sign-up needed</div>
    </div>
    <div class="finance-scene" aria-hidden="true">
      <div class="scene-grid"></div><div class="scene-aura"></div>
      <div class="orbital-system">
        <div class="scene-orbit orbit-one"><i></i><b></b></div>
        <div class="scene-orbit orbit-two"><i></i><b></b></div>
        <div class="scene-orbit orbit-three"><i></i></div>
        <div class="bank-medallion"><div class="medallion-edge"></div><div class="medallion-face">
          <span class="medallion-label">BANKBONDHU ? BANGLADESH</span>
          ${icon('bank',140)}<span class="medallion-foot">KNOWLEDGE IS WEALTH</span>
        </div></div>
        <span class="scene-star star-one"></span><span class="scene-star star-two"></span><span class="scene-star star-three"></span>
      </div>
      <span class="scene-caption">LEARN. PLAN. GROW.</span>
    </div>
  </div><div class="wrap hero-bottom"><div class="hero-topics"><a href="/services">Banking basics</a><a href="/invest">Savings & goals</a><a href="/mobile">Digital finance</a><a href="/learn?lesson=security">Safer decisions</a></div><button class="motion-toggle" aria-pressed="false">Pause animation ${icon('pause',16)}</button></div></section><div class="wrap"><div class="quick-strip">
    <div>${icon('book',24)}<span><strong>${lessons.length} short lessons</strong><small>Learn at your own pace</small></span></div>
    <div>${icon('phone',24)}<span><strong>${providers.length} mobile providers</strong><small>Find official channels</small></span></div>
    <div>${icon('chart',24)}<span><strong>2 deposit calculators</strong><small>Understand the numbers</small></span></div>
    <div>${icon('chat',24)}<span><strong>A friendly guide</strong><small>Help when you need it</small></span></div>
  </div></div>`;
}
