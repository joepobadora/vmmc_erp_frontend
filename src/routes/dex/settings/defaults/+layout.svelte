<script>
    import { goto } from '$app/navigation';
    import { onMount } from 'svelte';
    import { modules } from '$lib/stores/access';

    onMount(async () => {
        goto('/403');
        if (!$modules.includes('DEX13')) {
            goto('/403');
        }
    });
</script>

{#if $modules.includes('DEX13')}
    <slot />
{/if}
