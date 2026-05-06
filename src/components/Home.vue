<template>
  <div class="legal-site" @scroll.passive="onScroll">

    <div class="scroll-progress" :style="{ width: scrollProgress + '%' }" />

    <header class="top-bar">
      <a class="top-bar__brand" href="#home" @click.prevent="goTo('home')">
        <span class="monogram">{{ t('app.brandInitial') }}</span>
        <span class="top-bar__name">{{ t('app.brandName') }}</span>
      </a>

      <!-- ── Desktop section navigation ───────────────────── -->
      <nav class="top-bar__nav" :aria-label="t('app.navigationAria')">
        <button
          v-for="item in navItems"
          :key="item.id"
          class="top-nav-btn"
          :class="{ 'top-nav-btn--active': activeSection === item.id }"
          :aria-label="item.label"
          @click="goTo(item.id)"
        >
          {{ item.label }}
        </button>
      </nav>

      <div class="top-bar__actions">
        <v-menu location="bottom end">
          <template #activator="{ props }">
            <button v-bind="props" class="lang-btn">
              <v-icon icon="mdi-translate" size="16" />
              <span>{{ currentLanguageLabel }}</span>
            </button>
          </template>
          <v-list class="lang-menu" density="comfortable" nav>
            <v-list-item
              v-for="option in languageOptions"
              :key="option.value"
              :active="locale === option.value"
              :title="option.label"
              @click="switchLanguage(option.value)"
            />
          </v-list>
        </v-menu>

        <!-- Mobile menu -->
        <button :aria-label="t('app.menu')" class="mobile-toggle" @click="drawer = !drawer">
          <span class="hamburger" :class="{ 'hamburger--open': drawer }">
            <span /><span /><span />
          </span>
        </button>
      </div>
    </header>

    <!-- ═══════════════════ MOBILE DRAWER ═══════════════════ -->
    <v-navigation-drawer
      v-model="drawer"
      class="mobile-drawer"
      location="right"
      temporary
      width="320"
    >
      <div class="drawer-header">
        <span class="monogram monogram--lg">{{ t('app.brandInitial') }}</span>
        <h2>{{ t('app.brandName') }}</h2>
        <p>{{ t('home.drawerText') }}</p>
      </div>
      <v-divider />
      <v-list nav>
        <v-list-item
          v-for="item in navItems"
          :key="item.id"
          :active="activeSection === item.id"
          :prepend-icon="item.icon"
          :title="item.label"
          @click="goTo(item.id)"
        />
      </v-list>
      <template #append>
        <div class="drawer-footer">
          <v-btn
            block
            color="accent"
            prepend-icon="mdi-phone"
            rounded="pill"
            @click="goTo('contact')"
          >
            {{ t('app.consultation') }}
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <!-- ═══════════════════ HERO ═══════════════════ -->
    <section id="home" class="hero section-observer">
      <div class="hero__overlay" />
      <div class="hero__content">
        <div class="hero__text">
          <p class="hero__eyebrow">{{ t('home.eyebrow') }}</p>
          <h1 class="hero__title">{{ t('home.title') }}</h1>
          <p class="hero__subtitle">{{ t('home.copy') }}</p>
          <div class="hero__cta">
            <v-btn
              color="accent"
              elevation="0"
              prepend-icon="mdi-calendar-check"
              rounded="pill"
              size="x-large"
              @click="goTo('contact')"
            >
              {{ t('app.consultation') }}
            </v-btn>
            <v-btn
              class="hero__btn-outline"
              rounded="pill"
              size="x-large"
              variant="outlined"
              @click="goTo('about')"
            >
              {{ t('nav.about') }}
            </v-btn>
          </div>
        </div>
        <div class="hero__image-wrap">
          <v-img
            alt="Advocate Aryan Pratap Singh"
            class="hero__img"
            cover
            src="/src/assets/AjaySir5.png"
          />
        </div>
      </div>
      <div class="hero__stats">
        <div class="stats-track">
          <div v-for="(stat, idx) in stats" :key="idx" class="stat-chip">
            <strong>{{ stat.value }}</strong>
            <span>{{ stat.label }}</span>
          </div>
          <div v-for="(stat, idx) in stats" :key="'dup-' + idx" class="stat-chip">
            <strong>{{ stat.value }}</strong>
            <span>{{ stat.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════ ABOUT ═══════════════════ -->
    <section id="about" class="about-section section-observer">
      <div class="section-ornament">
        <span class="ornament-line" />
        <v-icon icon="mdi-scale-balance" size="20" />
        <span class="ornament-line" />
      </div>
      <div class="about__grid">
        <div class="about__image-wrap">
          <v-img
            alt="Advocate Aryan Pratap Singh"
            class="about__img"
            cover
            src="/src/assets/AjaySir4.png"
          />
        </div>
        <div class="about__text">
          <h2>{{ t('about.title') }}</h2>
          <p class="about__copy">{{ t('about.copy') }}</p>
        </div>
        <div class="about__credentials">
          <div v-for="credential in credentials" :key="credential.title" class="credential-card">
            <div class="credential-card__icon">
              <v-icon :icon="credential.icon" size="24" />
            </div>
            <div class="credential-card__body">
              <strong>{{ credential.title }}</strong>
              <span>{{ credential.text }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════ SERVICES (BENTO GRID) ═══════════════════ -->
    <section id="services" class="services-section section-observer">
      <div class="services__header">
        <p class="section-label">{{ t('services.eyebrow') }}</p>
        <h2>{{ t('services.title') }}</h2>
      </div>
      <div class="bento-grid">
        <div
          v-for="(service, idx) in services"
          :key="service.title"
          class="bento-card"
          :class="'bento-card--' + (idx % 5)"
        >
          <div class="bento-card__icon">
            <v-icon :icon="service.icon" size="32" />
          </div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.text }}</p>
        </div>
      </div>
    </section>

    <!-- ═══════════════════ CASES (HORIZONTAL SCROLL) ═══════════════════ -->
    <section id="cases" class="cases-section section-observer section-pad">
      <div class="section-shell">
        <div class="cases__header">
          <p class="section-label">{{ t('cases.eyebrow') }}</p>
          <h2>{{ t('cases.title') }}</h2>
        </div>
        <div class="cases-scroll">
          <article v-for="item in cases" :key="item.title" class="case-card">
            <span class="case-card__year">{{ item.year }}</span>
            <div class="case-card__content">
              <h3>{{ item.title }}</h3>
              <p>{{ item.summary }}</p>
              <div class="case-card__outcome">
                <v-icon icon="mdi-check-decagram" size="18" />
                <strong>{{ item.outcome }}</strong>
              </div>
            </div>
          </article>
        </div>
        <!-- <div class="cases__scroll-hint">
          <v-icon icon="mdi-gesture-swipe-horizontal" size="20" />
          <span>Scroll to explore</span>
        </div> -->
      </div>
    </section>

    <!-- ═══════════════════ MEDIA ═══════════════════ -->
    <section id="media" class="media-section section-observer">
      <div class="media__inner">
        <div class="media__text">
          <p class="section-label">{{ t('media.eyebrow') }}</p>
          <h2>{{ t('media.title') }}</h2>
          <p class="media__copy">{{ t('media.copy') }}</p>
        </div>
        <div class="media__tiles">
          <div v-for="media in mediaItems" :key="media.title" class="media-tile">
            <v-icon :icon="media.icon" size="28" />
            <strong>{{ media.title }}</strong>
            <span>{{ media.text }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════ CONTACT (DIAGONAL SPLIT) ═══════════════════ -->
    <section id="contact" class="contact-section section-observer">
      <div class="contact__inner">
        <div class="contact__info">
          <p class="section-label">{{ t('contact.eyebrow') }}</p>
          <h2>{{ t('contact.title') }}</h2>
        </div>
        <div>
          <div class="contact__details">
            <div v-for="detail in contactDetails" :key="detail.title" class="contact-item">
              <div class="contact-item__icon">
                <v-icon :icon="detail.icon" size="20" />
              </div>
              <div>
                <strong>{{ detail.title }}</strong>
                <span>{{ detail.text }}</span>
              </div>
            </div>
          </div>
          <div class="contact__social">
            <a
              v-for="social in socialLinks"
              :key="social.icon"
              :aria-label="social.label"
              class="social-circle"
              :href="social.href"
              rel="noopener noreferrer"
              target="_blank"
            >
              <v-icon :icon="social.icon" size="18" />
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════════════════ FOOTER ═══════════════════ -->
    <footer class="site-footer">
      <div class="footer-cta">
        <div class="footer-cta__container">
          <div class="footer-cta__content">
            <div class="footer-cta__icon-wrapper">
              <v-icon class="footer-cta__icon" icon="mdi-gavel" size="32" />
            </div>

            <div class="footer-cta__text">
              <span class="footer-cta__eyebrow">{{ t('footer.eyebrow') }}</span>
              <h3 class="footer-cta__heading">{{ t('footer.sentence') }}</h3>
              <p class="footer-cta__sub">{{ t('footer.subTitle') }}</p>
            </div>
          </div>

          <v-btn
            class="footer-cta__btn"
            color="white"
            elevation="4"
            prepend-icon="mdi-calendar-check"
            rounded="pill"
            size="x-large"
            @click="goTo('contact')"
          >
            <span class="font-weight-bold">{{ t('app.consultation') }}</span>
          </v-btn>
        </div>
      </div>

      <div class="footer-main">
        <div class="footer-grid">
          <!-- Brand -->
          <div class="footer-brand">
            <div class="footer-brand__mark">
              <span class="monogram monogram--footer">{{ t('app.brandInitial') }}</span>
              <div>
                <strong>{{ t('app.brandName') }}</strong>
                <span>{{ t('app.brandMeta') }}</span>
              </div>
            </div>
            <p class="footer-brand__desc">{{ t('footer.desc') }}</p>
            <div class="footer-social">
              <a
                v-for="social in socialLinks"
                :key="social.icon"
                :aria-label="social.label"
                class="social-circle social-circle--sm"
                :href="social.href"
                rel="noopener noreferrer"
                target="_blank"
              >
                <v-icon :icon="social.icon" size="16" />
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="footer-col">
            <h4>{{ t('footer.quickLinks') }}</h4>
            <ul>
              <li v-for="item in navItems" :key="item.id">
                <button @click="goTo(item.id)">{{ item.label }}</button>
              </li>
            </ul>
          </div>

          <!-- Practice Areas -->
          <div class="footer-col">
            <h4>{{ t('footer.area') }}</h4>
            <ul>
              <li v-for="service in services.slice(0, 6)" :key="service.title">
                <button @click="goTo('services')">{{ service.title }}</button>
              </li>
            </ul>
          </div>

          <!-- Contact -->
          <div class="footer-col">
            <h4>{{ t('footer.contact') }}</h4>
            <div class="footer-contact">
              <div class="footer-contact__item">
                <v-icon icon="mdi-map-marker-outline" size="15" />
                <span>{{ t('footer.address') }}</span>
              </div>
              <div class="footer-contact__item">
                <v-icon icon="mdi-phone-outline" size="15" />
                <span>{{ t('footer.phone') }}</span>
              </div>
              <div class="footer-contact__item">
                <v-icon icon="mdi-clock-outline" size="15" />
                <span v-html="t('footer.hours')" />
              </div>
            </div>
            <div class="footer-badge">
              <v-icon icon="mdi-shield-check-outline" size="18" />
              <span>Confidential & Secure</span>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>{{ t('footer.copyright') }}</p>
        <div class="footer-legal">
          <button>Privacy Policy</button>
          <button>Terms of Service</button>
          <button>Disclaimer</button>
        </div>
        <button class="back-top" @click="goTo('home')">
          <v-icon icon="mdi-chevron-up" size="16" />
          Top
        </button>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
  import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
  import { useI18n } from 'vue-i18n'
  import { setLocale, SUPPORTED_LOCALES, type SupportedLocale } from '@/i18n'

  // ─── Types ────────────────────────────────────────────────────────────────
  type SectionId = 'home' | 'about' | 'services' | 'cases' | 'media' | 'contact'
  type IconTextItem = { icon: string, title: string, text: string }
  type StatItem = { value: string, label: string }
  type CaseItem = { year: string, title: string, summary: string, outcome: string }

  // ─── Composables ──────────────────────────────────────────────────────────
  const { t, tm, locale } = useI18n()

  // ─── State ────────────────────────────────────────────────────────────────
  const drawer = ref(false)
  const activeSection = ref<SectionId>('home')
  const scrollProgress = ref(0)
  const casesScroll = ref<HTMLElement | null>(null)

  // ─── Navigation ───────────────────────────────────────────────────────────
  const navItems = computed(() => [
    { id: 'home' as const, label: t('nav.home'), icon: 'mdi-home-outline' },
    { id: 'about' as const, label: t('nav.about'), icon: 'mdi-account-tie-outline' },
    { id: 'services' as const, label: t('nav.services'), icon: 'mdi-briefcase-outline' },
    { id: 'cases' as const, label: t('nav.cases'), icon: 'mdi-gavel' },
    { id: 'media' as const, label: t('nav.media'), icon: 'mdi-play-box-outline' },
    { id: 'contact' as const, label: t('nav.contact'), icon: 'mdi-phone-outline' },
  ])

  // ─── Language ─────────────────────────────────────────────────────────────
  const languageOptions = computed(() => SUPPORTED_LOCALES.map(value => ({
    value,
    label: t(`languages.${value}`),
  })))

  const currentLanguageLabel = computed(() => t(`languages.${locale.value}`))

  // ─── Content (i18n-driven) ────────────────────────────────────────────────
  const stats = computed(() => tm('home.stats') as unknown as StatItem[])
  const credentials = computed(() => tm('about.credentials') as unknown as IconTextItem[])
  const services = computed(() => tm('services.items') as unknown as IconTextItem[])
  const cases = computed(() => tm('cases.items') as unknown as CaseItem[])
  const mediaItems = computed(() => tm('media.items') as unknown as IconTextItem[])
  const contactDetails = computed(() => tm('contact.details') as unknown as IconTextItem[])

  const socialLinks = [
    { icon: 'mdi-linkedin', href: '#', label: 'LinkedIn' },
    { icon: 'mdi-twitter', href: '#', label: 'Twitter/X' },
    { icon: 'mdi-facebook', href: '#', label: 'Facebook' },
    { icon: 'mdi-instagram', href: '#', label: 'Instagram' },
  ]

  // ─── Actions ──────────────────────────────────────────────────────────────
  async function switchLanguage (nextLocale: SupportedLocale) {
    await setLocale(nextLocale)
  }

  function goTo (id: SectionId | 'home') {
    drawer.value = false
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function onScroll () {
    const el = document.documentElement
    const maxScroll = el.scrollHeight - el.clientHeight
    scrollProgress.value = maxScroll > 0 ? (el.scrollTop / maxScroll) * 100 : 0
  }

  // ─── Intersection Observer ────────────────────────────────────────────────
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .slice()
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) activeSection.value = visible.target.id as SectionId
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0 },
    )
    for (const s of document.querySelectorAll('.section-observer')) observer?.observe(s)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    observer?.disconnect()
  })
</script>

<style scoped>
  @import '../styles/Home.css';
</style>