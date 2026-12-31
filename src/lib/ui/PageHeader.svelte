<script>
  import Icon from "@iconify/svelte";

  let { save, title = $bindable() } = $props();


</script>

<style>
    :global(.icon) {
        display: block;
        margin: auto;
        width: 20px;
        height: 20px;
        color: darkgray;
    }

    :global(.icon:hover) {
        color: #616161;
        transition: 0.2s;
    }

    .header-container {
        display: flex;
        padding:10px;
    }

    .header-icon-container {
        margin-left: auto;
        display: flex;
    }
    h1 input {
        font: inherit;
        outline:none;
        border:none;
        field-sizing: content;
        line-height: 1.4;
    }
</style>


<div class="header-container">
    <h1>
        <input type="text" bind:value={title}/>
    </h1>
    <div class="header-icon-container">
        <Icon icon="mingcute:hard-drive-download-line" class="icon" onclick={save}/>
        <Icon icon="mingcute:more-1-line" class="icon"/>
    </div>

</div>
<hr>
