<script>
    let props = $props() // all the things passed inside
    let children = props.children // their actual components each
</script>

<style>
    .z-stack {
        display:grid;
        width: 100vw;
        height: 100vh;
    }

    /* puts them all in the same grid box so they go ontop of each other */
    .z-stack > :global(*) {
        grid-area: 1 / 1;
    }
</style>

<div class="z-stack">
    {@render children?.()}  <!-- draw all the children -->
</div>
