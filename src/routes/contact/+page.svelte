<script>
	import LinkList from '$lib/components/LinkList.svelte';
	import { socials } from '$lib/data/links.js';
</script>

<svelte:head>
	<title>Tim Rooke | Contact</title>
	<meta data-key="description" name="description" content="My social media and contact details." />
	<meta property="og:image" content="https://timrooke.co.uk/images/site-image.png" />
	<meta name="twitter:image" content="https://timrooke.co.uk/images/site-image.png" />
</svelte:head>

<section class="page-container-center">
	<h1 class="page-title title-accent">Where to find me</h1>
	<p>
		LinkedIn is the quickest way to reach me. Always happy to chat about product engineering, side
		projects, or marathon training. And if you're weighing up a career switch into tech, I've been
		there (law degree to bootcamp to engineer), so do say hello.
	</p>
	<LinkList links={socials} />
</section>

<style lang="scss">
	p {
		line-height: 1.5;
	}
</style>
