<script>
    import Icon from "@iconify/svelte";

    let { color = $bindable(), thickness = $bindable() } = $props();

    let thicknessSliderOpen = $state(false);

    function toggleThicknessSlider() {
      thicknessSliderOpen = !thicknessSliderOpen;
    }

</script>
<style>
    .toolbar-container {
        width: 50px;
        height: 100px;
        background-color: #fcfcfc;
        border-radius: 10px;
        outline: 1px #E8E8E8 solid;
        box-shadow: 0px 0px 8px 1px #E8E8E8;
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
    .thickness-slider {
        width: 150px;
        height: 30px;
        background-color: #fcfcfc;
        border-radius: 10px;
        box-shadow: 0px 0px 8px 1px #E8E8E8;
        position: fixed;
        right:55px;
        bottom: 25px;
        display: flex;
        justify-content: center;
        align-items: center;
    }
</style>

<div class="toolbar-container">
    <input type="color" bind:value={color} class="color-square">
    <Icon icon="ic:baseline-edit" class="icon" onclick={toggleThicknessSlider}/>
    {#if thicknessSliderOpen}
        <div class="thickness-slider">
            <p>{thickness}&nbsp;</p><input bind:value={thickness} type="range" min="1" max="20" class="slider">
        </div>
    {/if}
</div>
