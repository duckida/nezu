<script lang="ts">
  import '@fontsource/line-seed-jp';

  let editor =  $state(); // the contenteditable div
  let showSlashCommandPopup = $state(false);


  function getParagraph() { // gets the currently active paragraph
    const sel = getSelection();
    if (!sel || sel.rangeCount === 0) return "";
    const node = sel.anchorNode;
    if (!node || node === editor || !editor.contains(node)) return ""; // make sure smth exists, it's not the whole div, and it's not smth outside
    return node
  }

  function onInput() {
    const text = getParagraph()?.textContent
    if (text[0] === "/" && text.at(-1) != "\u00A0") { // if it's a slash command but not a canceled one
      showSlashCommandPopup = true;
    }
    else {
      showSlashCommandPopup = false;
    }
  }
</script>

<style>
    .writing-pad {
        width:100%;
        height:100%;
        display:block;
        font-family: 'LINE Seed JP', sans-serif;;
        margin: 2%;
        outline: 0px solid transparent;
    }
    .slash-command-popup {
        background-color: #fcfcfc;
        border-radius: 10px;
        box-shadow: 0px 0px 8px 1px #E8E8E8;
        padding: 10px;
        width:10vw;
        height: 5vh;
    }
</style>

<div bind:this={editor} oninput={onInput} contenteditable="true" class="writing-pad">
</div>

{#if showSlashCommandPopup}
    <div class="slash-command-popup">
        <p>hiiiii</p>
    </div>
{/if}
