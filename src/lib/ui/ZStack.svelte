<script>
    let props = $props() // all the things passed inside
    let children = props.children // their actual components each
</script>

<style>
    .z-stack {
        display:grid;
        flex: 1;
        min-width: 0;
        min-height: 100%;
        isolation: isolate;
    }

    /* puts them all in the same grid box so they go ontop of each other */
    .z-stack > :global(*) {
        grid-area: 1 / 1;
    }

    :global(.writing-pad-layer) {
        z-index: 1;
    }
    :global(.drawing-pad-layer) {
        z-index: 2;
        pointer-events: none;
    }
    :global(.toolbar-layer) {
        z-index: 3;
        pointer-events: none;
    }
    :global(.toolbar-layer > *) {
        pointer-events: auto;
    }
</style>

<div class="z-stack">
    {@render children?.()}  <!-- draw all the children -->
</div>
