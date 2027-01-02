<script lang="ts">
    import Icon from "@iconify/svelte";
    import type PenSettings from "#lib/types/penSettings.ts";

    let { settingsModalOpen = $bindable(), currentPenSettings = $bindable(), mode = $bindable(), undo } = $props();

    // stored values for when modes are changed
    let previousPenSettings = {
      color: "#000000",
      thickness: "3"
    }
    let previousHighlighterSettings = {
      color: "#FFF082",
      thickness: "8"
    }

    function toggleSettingsModal() {
      settingsModalOpen = !settingsModalOpen;
    }

    function setColor(input: string) {
      if (mode === "pen") {
        previousPenSettings.color = input;
      }
      else if (mode === "highlighter") {
        previousHighlighterSettings.color = input;
      }
      color = input;
    }

    function setMode(input: string) {
      mode = input;
      if (input === "pen") {
        currentPenSettings = previousPenSettings;
      }
      else if (input === "highlighter") {
        currentPenSettings = previousHighlighterSettings;
      }


    }

    const PEN_COLORS = ["#FF0033", "#FFB800", "#06C755", "#4270ED", "#000000"]
    const HIGHLIGHTER_COLORS = ["#FFF082", "#9CEEFF", "#FFC9FD", "#ABFFAE", "#FFA8B2"]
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
        opacity:0.5;
    }
    :global(.toolbar-container:hover) {
        opacity:1;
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
    .settings-modal {
        background-color: #fcfcfc;
        border-radius: 10px;
        box-shadow: 0px 0px 8px 1px #E8E8E8;
        position: fixed;
        right:60px;
        bottom: 10px;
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
    <Icon icon="mingcute:back-2-line" class="icon" onclick={undo}/>
    <Icon icon="mingcute:pencil-line" class="icon" onclick={()=> {setMode("pen"), toggleSettingsModal()}} color={mode==="pen" ? currentPenSettings.color : "darkgray"}/>
    <Icon icon="mingcute:mark-pen-line" class="icon" onclick={()=> {setMode("highlighter"), toggleSettingsModal()}} color={mode==="highlighter" ? currentPenSettings.color : "darkgray"}/>
    <Icon icon="mingcute:eraser-line" class="icon" onclick={()=> setMode("eraser")} color={mode==="eraser" ? "#4270ED" : "darkgray"}/>

    {#if settingsModalOpen}
        <div class="settings-modal">
            <div class="color-options">

                {#if mode === "pen"}
                    {#each PEN_COLORS as buttonColor }
                        <button class="color-square" style="background-color: {buttonColor}" onclick={() => setColor(buttonColor)}/>
                    {/each}
                {:else if mode === "highlighter"}
                    {#each HIGHLIGHTER_COLORS as buttonColor }
                        <button class="color-square" style="background-color: {buttonColor}" onclick={() => setColor(buttonColor)}/>
                    {/each}
                {/if}


                <input type="color" bind:value={currentPenSettings.color} class="color-picker">
            </div>


            <div class="thickness-row">
                <p>{currentPenSettings.thickness}&nbsp;</p>
                <input bind:value={currentPenSettings.thickness} type="range" min="1" max="20" style="accent-color: {currentPenSettings.color}">
            </div>

        </div>
    {/if}
</div>
