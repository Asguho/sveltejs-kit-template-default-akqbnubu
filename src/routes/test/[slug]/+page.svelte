<script lang="ts">
	import type { PageProps } from './$types';
	import {page} from '$app/state'
	let { data }: PageProps = $props();

</script>

<p>current: {page.params.slug}</p>

<a href="/test/{data.next}">next</a>
