<script lang="ts">
	import '../app.css';
	import SearchBar from '$lib/components/SearchBar.svelte';
	import { formatNumber, formatAmount, formatDifficulty } from '$lib/utils';

	let { data, children } = $props();

	const navLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/blocks', label: 'Blocks' },
		{ href: '/staking', label: 'Staking' },
		{ href: '/network', label: 'Network' },
		{ href: '/nodes', label: 'Nodes' },
		{ href: '/richlist', label: 'Rich List' },
		{ href: '/mempool', label: 'Mempool' },
		{ href: '/verify', label: 'Verify' },
		{ href: '/api', label: 'API' }
	];
</script>

<svelte:head>
	<title>Triangles Block Explorer</title>
	<meta name="description" content="Block explorer for the Triangles (TRI) cryptocurrency" />
</svelte:head>

<div class="min-h-screen bg-tri-bg text-tri-text flex flex-col">
	<!-- Header -->
	<header class="border-b border-tri-border bg-tri-surface/50 backdrop-blur-sm sticky top-0 z-50">
		<div class="max-w-7xl mx-auto px-4 py-3">
			<div class="flex items-center justify-between gap-4 flex-wrap">
				<a href="/" class="flex items-center gap-2 shrink-0">
					<img src="/explorer-wordmark.png" alt="Cryptographic Triangles" class="h-10 w-auto" />
				</a>
				<SearchBar />
			</div>
			<nav class="flex gap-1 mt-2 overflow-x-auto">
				{#each navLinks as link}
					<a
						href={link.href}
						class="px-3 py-1.5 text-sm text-tri-muted hover:text-white hover:bg-tri-border/50 rounded transition-colors whitespace-nowrap"
					>
						{link.label}
					</a>
				{/each}
			</nav>
		</div>
	</header>

	<!-- Main -->
	<main class="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
		{@render children()}
	</main>

	<!-- Footer -->
	<footer class="border-t border-tri-border bg-tri-surface/30 py-4">
		<div class="max-w-7xl mx-auto px-4">
			{#if data.chain}
				<div class="flex flex-wrap gap-6 text-xs text-tri-muted justify-center">
					<span>Height: <strong class="text-tri-text">{formatNumber(data.chain.blocks)}</strong></span>
					<span>Supply: <strong class="text-tri-text">{formatAmount(data.chain.moneysupply)} TRI</strong></span>
					<span>PoS Diff: <strong class="text-tri-text">{formatDifficulty(data.chain.difficulty['proof-of-stake'])}</strong></span>
					{#if data.network}
						<span>Peers: <strong class="text-tri-text">{data.network.connections}</strong></span>
					{/if}
					<span>Chain: <strong class="text-tri-text">{data.chain.chain}</strong></span>
				</div>
			{:else}
				<div class="text-center text-xs text-tri-muted">Daemon unavailable</div>
			{/if}
			<div class="text-center text-xs text-tri-muted mt-2">
				Triangles Block Explorer &mdash; <a href="https://cryptographic-triangles.org" class="text-tri-accent hover:underline">cryptographic-triangles.org</a>
			</div>
			<div class="flex items-center justify-center gap-4 mt-2">
				<a href="https://github.com/SamiAhmed7777/triangles_v5" target="_blank" rel="noopener noreferrer" class="text-tri-accent hover:text-white transition-colors" title="GitHub">
					<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
						<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
					</svg>
				</a>
			</div>
		</div>
	</footer>
</div>
