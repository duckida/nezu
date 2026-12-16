<script>
    import Icon from "@iconify/svelte";

    let { color = $bindable(), thickness = $bindable() } = $props();

</script>
<style>
    .toolbar-container {
        width: 50px;
        height: 100px;
        background-color: #fcfcfc;
        border-radius: 10px;
        outline: 1px solid lightgrey;
        position: fixed;
        right:5px;
        bottom: 5px;
        text-align: center;
        padding-bottom: 10px;
        padding-top: 10px;
    }
    .color-square {
        height: 40px;
        width: 40px;
    }
    :global(.icon) {
        display: block;
        margin: auto;
        width: 30px;
        height: 30px;
        color: darkgray;
    }
</style>

<div class="toolbar-container">
    <input type="color" bind:value={color} class="color-square">
    <Icon icon="ic:baseline-edit" class="icon"/>
</div>
