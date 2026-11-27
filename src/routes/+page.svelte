<script lang="ts">
	import Seo from '#lib/components/shared/Seo.svelte';
	import Hero from '#lib/components/sections/Hero.svelte';
	import ProductPreviewSection from '#lib/components/sections/ProductPreviewSection.svelte';
	import SecurityPhilosophySection from '#lib/components/sections/SecurityPhilosophySection.svelte';
	import FeaturesSection from '#lib/components/sections/FeaturesSection.svelte';
	import ArchitectureSection from '#lib/components/sections/ArchitectureSection.svelte';
	import SelfHostingSection from '#lib/components/sections/SelfHostingSection.svelte';
	import TechnologySection from '#lib/components/sections/TechnologySection.svelte';
	import ContributeSection from '#lib/components/sections/ContributeSection.svelte';
	import { siteConfig } from '#lib/config.js';
	import { pages } from '#lib/content/pages.js';
</script>

<Seo page={pages.home} />

<Hero repositoryUrl={siteConfig.repositoryUrl} webappUrl={siteConfig.webappUrl} />
<ProductPreviewSection />
<SecurityPhilosophySection />
<FeaturesSection />
<ArchitectureSection />
<SelfHostingSection repositoryUrl={siteConfig.repositoryUrl} />
<TechnologySection />
<ContributeSection repositoryUrl={siteConfig.repositoryUrl} />
