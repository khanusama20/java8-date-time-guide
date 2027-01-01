<script setup>
import { RouterLink } from 'vue-router'
import { ArrowRight, Code2, ShieldCheck, BookOpen, Wrench, Sparkles, Clock } from 'lucide-vue-next'
import { moduleCards, playgroundCards } from '@/config/navigation'
import { siteConfig } from '@/config/siteConfig'
import AppFooter from '@/components/layout/AppFooter.vue'
</script>

<template>
  <div class="home-view">
    <section class="hero">
      <div class="hero-inner">
        <div class="hero-pill">
          <Clock :size="14" />
          <span>Strictly Java 8 (java.time) • Zero legacy clutter</span>
        </div>
        <h1 class="hero-title">
          Master the <span class="accent-text">Java 8 Date &amp; Time</span> API
        </h1>
        <p class="hero-subtitle">
          {{ siteConfig.tagline }} Clear mental models, runnable JDK 8 examples with expected output, real-world recipes, and 7 browser-side interactive playgrounds.
        </p>
        <div class="hero-actions">
          <RouterLink to="/guide/introduction" class="btn-primary">
            Start Reading <ArrowRight :size="16" />
          </RouterLink>
          <RouterLink to="/playgrounds" class="btn-secondary">
            Open Playgrounds
          </RouterLink>
          <RouterLink to="/reference/method-cheat-sheet" class="btn-ghost">
            Method Cheat Sheet
          </RouterLink>
        </div>

        <div class="hero-code-preview">
          <div class="preview-header">
            <span class="dot red" />
            <span class="dot amber" />
            <span class="dot green" />
            <span class="preview-file">QuickExample.java</span>
            <span class="preview-tag">Java 8</span>
          </div>
          <pre class="preview-body"><code><span class="jl-kw">import</span> java.time.<span class="jl-type">LocalDate</span>;
<span class="jl-kw">import</span> java.time.<span class="jl-type">Period</span>;
<span class="jl-kw">import</span> java.time.<span class="jl-type">ZoneId</span>;
<span class="jl-kw">import</span> java.time.<span class="jl-type">ZonedDateTime</span>;
<span class="jl-kw">import</span> java.time.format.<span class="jl-type">DateTimeFormatter</span>;

<span class="jl-type">LocalDate</span> dob = <span class="jl-type">LocalDate</span>.of(<span class="jl-num">1998</span>, <span class="jl-num">5</span>, <span class="jl-num">20</span>);
<span class="jl-type">Period</span> age = <span class="jl-type">Period</span>.between(dob, <span class="jl-type">LocalDate</span>.of(<span class="jl-num">2025</span>, <span class="jl-num">3</span>, <span class="jl-num">15</span>));
<span class="jl-type">System</span>.out.println(age.getYears() + <span class="jl-str">" years, "</span> + age.getMonths() + <span class="jl-str">" months"</span>);

<span class="jl-type">ZonedDateTime</span> ny = <span class="jl-type">ZonedDateTime</span>.now(<span class="jl-type">ZoneId</span>.of(<span class="jl-str">"America/New_York"</span>));
<span class="jl-type">ZonedDateTime</span> ist = ny.withZoneSameInstant(<span class="jl-type">ZoneId</span>.of(<span class="jl-str">"Asia/Kolkata"</span>));
<span class="jl-type">String</span> out = ist.format(<span class="jl-type">DateTimeFormatter</span>.ofPattern(<span class="jl-str">"dd MMM yyyy, HH:mm z"</span>));</code></pre>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-inner">
        <div class="section-head">
          <h2>The 7 Focused API Modules</h2>
          <p>No fluff, no out-of-scope calendar frameworks. Deep, practical documentation strictly for these seven modules.</p>
        </div>

        <div class="module-grid">
          <RouterLink v-for="mod in moduleCards" :key="mod.id" :to="mod.to" class="module-card">
            <div class="mod-top">
              <span class="mod-pkg">{{ mod.pkg }}</span>
              <span class="mod-tag">{{ mod.tag }}</span>
            </div>
            <h3 class="mod-name">{{ mod.name }}</h3>
            <p class="mod-summary">{{ mod.summary }}</p>
            <code class="mod-example">{{ mod.example }}</code>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section surface">
      <div class="section-inner">
        <div class="section-head">
          <h2>Built for Real Developer Learning</h2>
          <p>Designed like official documentation so you can both learn systematically and look up methods fast.</p>
        </div>

        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon"><ShieldCheck :size="20" /></div>
            <h3>Strict Java 8 Compatibility</h3>
            <p>Every snippet compiles under JDK 8 (<code>--release 8</code>). We explicitly call out Java 9+ methods like <code>datesUntil</code> or <code>toHoursPart</code> so you avoid surprises.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon"><Code2 :size="20" /></div>
            <h3>Runnable Examples + Output</h3>
            <p>Not just method lists. Each concept includes deterministic code, expected console output, line-by-line notes, and common mistake diffs.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon"><BookOpen :size="20" /></div>
            <h3>13 Real-World Use Cases</h3>
            <p>From age calculation and working days to DST-safe cross-timezone scheduling and strict string parsing.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon"><Wrench :size="20" /></div>
            <h3>7 Interactive Playgrounds</h3>
            <p>Experiment in real time with browser-side JS simulations while generating copy-ready Java 8 reference snippets.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-inner">
        <div class="section-head row">
          <div>
            <h2>Interactive Playgrounds</h2>
            <p>Clear visual separation: browser JS calculates the preview; copy the generated Java 8 snippet into your project.</p>
          </div>
          <RouterLink to="/playgrounds" class="view-all-link">View all 7 tools →</RouterLink>
        </div>

        <div class="playground-grid">
          <RouterLink v-for="tool in playgroundCards" :key="tool.id" :to="tool.to" class="pg-card">
            <div class="pg-card-top">
              <Sparkles :size="15" class="pg-spark" />
              <span class="pg-badge">{{ tool.badge }}</span>
            </div>
            <h3>{{ tool.title }}</h3>
            <p>{{ tool.description }}</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<style scoped>
.home-view {
  width: 100%;
  min-width: 0;
}

.hero {
  padding: 4.5rem 1.25rem 3.5rem;
  background:
    radial-gradient(ellipse 70% 50% at 50% 0%, var(--accent-soft), transparent 72%),
    var(--bg-page);
  border-bottom: 1px solid var(--border-subtle);
}

.hero-inner {
  max-width: 860px;
  margin: 0 auto;
  text-align: center;
}

.hero-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.3rem 0.8rem;
  border-radius: 999px;
  border: 1px solid var(--java-border);
  background: var(--java-soft);
  color: var(--java-accent);
  font-size: 0.78rem;
  font-weight: 600;
  margin-bottom: 1.4rem;
}

.hero-title {
  font-size: clamp(2.15rem, 5vw, 3.35rem);
  line-height: 1.12;
  letter-spacing: -0.03em;
  margin-bottom: 1.1rem;
}

.accent-text {
  color: var(--accent);
}

.hero-subtitle {
  max-width: 650px;
  margin: 0 auto 2rem;
  font-size: 1.08rem;
  line-height: 1.65;
  color: var(--text-secondary);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 2.75rem;
}

.btn-primary,
.btn-secondary,
.btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.68rem 1.25rem;
  border-radius: var(--radius-sm);
  font-size: 0.92rem;
  font-weight: 600;
  transition: all 0.15s ease;
}

.btn-primary {
  background: var(--accent);
  color: #ffffff;
}

[data-theme='dark'] .btn-primary {
  color: #0b1120;
}

.btn-primary:hover {
  background: var(--accent-hover);
  transform: translateY(-1px);
}

.btn-secondary {
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  color: var(--text-primary);
}

.btn-secondary:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.btn-ghost {
  color: var(--text-secondary);
}

.btn-ghost:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.hero-code-preview {
  max-width: 680px;
  margin: 0 auto;
  text-align: left;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  background: var(--bg-code);
  box-shadow: var(--shadow-md);
  overflow: hidden;
}

.preview-header {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.55rem 0.9rem;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-subtle);
  font-size: 0.78rem;
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.dot.red { background: #ef4444; }
.dot.amber { background: #f59e0b; }
.dot.green { background: #10b981; }

.preview-file {
  margin-left: 0.4rem;
  font-family: var(--font-mono);
  color: var(--text-muted);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.preview-tag {
  margin-left: auto;
  flex-shrink: 0;
  padding: 0.08rem 0.45rem;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--java-accent);
  background: var(--java-soft);
  border: 1px solid var(--java-border);
}

.preview-body {
  margin: 0;
  padding: 1.1rem 1.2rem;
  font-size: 0.84rem;
  line-height: 1.65;
  overflow-x: auto;
}

.section {
  padding: 3.75rem 1.25rem;
}

.section.surface {
  background: var(--bg-surface);
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.section-inner {
  max-width: 1120px;
  margin: 0 auto;
}

.section-head {
  margin-bottom: 2rem;
}

.section-head.row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.section-head h2 {
  font-size: 1.7rem;
  margin-bottom: 0.4rem;
}

.section-head p {
  color: var(--text-secondary);
  max-width: 640px;
}

.view-all-link {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent);
}

.module-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 1rem;
}

.module-card {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 1.2rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  transition: border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
}

.module-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.mod-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.mod-pkg {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
}

.mod-tag {
  padding: 0.12rem 0.45rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 600;
  background: var(--accent-soft);
  color: var(--accent);
  border: 1px solid var(--accent-border);
}

.mod-name {
  font-size: 1.12rem;
  color: var(--text-primary);
}

.mod-summary {
  font-size: 0.88rem;
  color: var(--text-secondary);
  flex: 1;
}

.mod-example {
  margin-top: 0.35rem;
  padding: 0.42rem 0.6rem;
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  font-size: 0.76rem;
  color: var(--text-primary);
  overflow-x: auto;
  white-space: nowrap;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 1.1rem;
}

.feature-card {
  min-width: 0;
  padding: 1.25rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
}

.feature-icon {
  width: 38px;
  height: 38px;
  border-radius: var(--radius-sm);
  background: var(--accent-soft);
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.85rem;
}

.feature-card h3 {
  font-size: 1rem;
  margin-bottom: 0.4rem;
}

.feature-card p {
  font-size: 0.87rem;
  color: var(--text-secondary);
}

.playground-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  gap: 0.95rem;
}

.pg-card {
  min-width: 0;
  padding: 1.1rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  transition: border-color 0.15s ease, transform 0.12s ease;
}

.pg-card:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.pg-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.55rem;
}

.pg-spark {
  color: var(--accent);
  flex-shrink: 0;
}

.pg-badge {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  color: var(--text-muted);
}

.pg-card h3 {
  font-size: 0.98rem;
  margin-bottom: 0.3rem;
}

.pg-card p {
  font-size: 0.84rem;
  color: var(--text-secondary);
}

@media (max-width: 640px) {
  .hero {
    padding: 2.75rem 1rem 2.25rem;
  }
  .hero-subtitle {
    font-size: 0.96rem;
    margin-bottom: 1.5rem;
  }
  .hero-actions {
    margin-bottom: 2rem;
  }
  .preview-body {
    padding: 0.9rem 0.95rem;
    font-size: 0.78rem;
  }
  .section {
    padding: 2.5rem 1rem;
  }
  .section-head h2 {
    font-size: 1.45rem;
  }
}

@media (max-width: 420px) {
  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .btn-primary,
  .btn-secondary,
  .btn-ghost {
    justify-content: center;
  }
}
</style>
