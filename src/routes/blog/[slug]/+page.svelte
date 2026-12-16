<script lang="ts">
  import { ArrowLeft, ArrowUpRight } from '@lucide/svelte';
  import { afterNavigate } from '$app/navigation';
  import { ui } from '#lib/stores/ui.svelte';

  let { data } = $props();
  const meta = $derived(data.meta);

  // If the reader came from the list, go back in history so scroll and search are restored.
  let fromList = false;
  afterNavigate(({ from, type }) => {
    if (type !== 'popstate') fromList = from?.url.pathname === '/blog';
  });
  function backToList(e: MouseEvent) {
    if (!fromList || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    history.back();
  }

  const fmt = (d: string) =>
    new Date(d + 'T00:00:00Z').toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC'
    });

  const articleJsonLd = $derived(
    `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: meta.title,
      description: meta.description,
      datePublished: meta.date,
      dateModified: meta.updated ?? meta.date,
      image: 'https://saga.com.np/og.png',
      mainEntityOfPage: `https://saga.com.np/blog/${meta.slug}`,
      author: { '@type': 'Person', name: 'Sagar Shrestha', worksFor: { '@id': 'https://saga.com.np/#organization' } },
      publisher: { '@id': 'https://saga.com.np/#organization' }
    }).replace(/</g, '\\u003c')}<\/script>`
  );

  const breadcrumbJsonLd = $derived(
    `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://saga.com.np' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://saga.com.np/blog' },
        { '@type': 'ListItem', position: 3, name: meta.title }
      ]
    }).replace(/</g, '\\u003c')}<\/script>`
  );
</script>

<svelte:head>
  <!-- Search results cut titles at about 60 characters, so drop the brand when it will not fit. -->
  <title>{meta.title.length > 40 ? meta.title : `${meta.title} | Saga Infographics`}</title>
  <meta property="article:published_time" content={meta.date} />
  <meta name="description" content={meta.description} />
  {@html articleJsonLd}
  {@html breadcrumbJsonLd}
</svelte:head>

<div class="py-12 bg-canvas min-h-screen">
  <article class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
    <a
      href="/blog"
      onclick={backToList}
      class="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-600 hover:text-ink mb-8"
    >
      <ArrowLeft class="w-4 h-4" /> All posts
    </a>

    <div class="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
      By Sagar Shrestha · {fmt(meta.date)}{#if meta.updated && meta.updated !== meta.date}
        · Updated {fmt(meta.updated)}{/if}
    </div>
    <h1 class="mt-2 text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight">
      {meta.title}
    </h1>

    <div class="prose-saga mt-8">
      {@html data.html}
    </div>

    {#if data.related.length}
      <nav class="mt-12" aria-labelledby="related-heading">
        <h2 id="related-heading" class="text-xl font-extrabold text-ink">Related posts</h2>
        <ul class="mt-4 space-y-3">
          {#each data.related as post (post.slug)}
            <li>
              <a
                href={`/blog/${post.slug}`}
                class="block bg-white rounded-2xl border border-neutral-200/90 p-5 text-sm font-bold text-ink hover:border-saga/40 transition-colors"
              >
                {post.title}
              </a>
            </li>
          {/each}
        </ul>
      </nav>
    {/if}

    <div class="mt-12 bg-ink text-white p-8 rounded-[28px] text-center">
      <h2 class="text-xl sm:text-2xl font-extrabold">Want this done for you?</h2>
      <p class="text-xs text-neutral-400 mt-2 mb-5">
        Saga edits YouTube Shorts, Reels and TikToks in 48 hours.
      </p>
      <button
        onclick={ui.openBooking}
        class="bg-saga hover:bg-saga-dark text-white text-xs font-bold py-3 px-5 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
      >
        Book A Free Call <ArrowUpRight class="w-4 h-4" />
      </button>
    </div>
  </article>
</div>
