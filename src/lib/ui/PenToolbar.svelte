<script lang="ts">
    import Icon from "@iconify/svelte";

    let { color = $bindable(), thickness = $bindable() } = $props();

    let penModalOpen = $state(false);

    function togglePenModal() {
      penModalOpen = !penModalOpen;
    }

    function setColor(input: string) {
      color = input;
    }

    const COLORS = ["#FF0033", "#FFB800", "#06C755", "#4270ED", "#000000"]
</script>
<style>
    .toolbar-container {
        background-color: #fcfcfc;
        border-radius: 10px;
        outline: 1px #E8E8E8 solid;
        box-shadow: 0px 0px 8px 1px #E8E8E8;
        position: fixed;
        right:5px;
        bottom: 5px;
        text-align: center;
        padding: 10px;
    }
    .color-picker {
        height: 20px;
        width: 20px;
    }
    .color-square {
        height: 30px;
        width: 30px;
        border-radius: 6px;
    }
    .color-options {
        gap: 5px;
        display: flex;
    }
    :global(.icon) {
        display: block;
        margin: auto;
        width: 30px;
        height: 30px;
        color: darkgray;
    }
    .pen-modal {
        background-color: #fcfcfc;
        border-radius: 10px;
        box-shadow: 0px 0px 8px 1px #E8E8E8;
        position: fixed;
        right:5px;
        bottom: 60px;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        padding: 12px;
    }
    .thickness-row {
        display: flex;
        justify-content: center;
        align-items: center;
    }
</style>

<div class="toolbar-container">
    <Icon icon="ic:baseline-edit" class="icon" onclick={togglePenModal}/>

    {#if penModalOpen}
        <div class="pen-modal">

            <div class="color-options">
                {#each COLORS as buttonColor }
                    <button class="color-square" style="background-color: {buttonColor}" onclick={() => setColor(buttonColor)}/>
                {/each}

                <input type="color" bind:value={color} class="color-picker">
            </div>

            <div class="thickness-row">
                <p>{thickness}&nbsp;</p>
                <input bind:value={thickness} type="range" min="1" max="20" style="accent-color: {color}">
            </div>

        </div>
    {/if}
</div>
