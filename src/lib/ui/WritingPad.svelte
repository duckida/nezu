<script lang="ts">
  import '@fontsource/line-seed-jp';

  import { onMount, onDestroy } from 'svelte'
  import { Editor } from '@tiptap/core'
  import { StarterKit } from '@tiptap/starter-kit'
  import { ListItem, TaskItem, TaskList } from '@tiptap/extension-list'
  import { TextStyle, Color } from '@tiptap/extension-text-style'

  let element = $state()
  let editorState = $state({editor: null})

  onMount(() => {
    editorState.editor = new Editor({
      element: element,
      extensions: [
        StarterKit,
        Color.configure({ types: [TextStyle.name, ListItem.name] }),
        TextStyle.configure({ types: [ListItem.name] }),
        TaskItem.configure({ nested: true }),
        TaskList,
      ],
      content: `
        <h1>Hello Svelte! 🌍️ </h1>
        <p>This editor is running in Svelte.</p>
        <p>Select some text to see the bubble menu popping up.</p>
      `,
      onTransaction: ({ editor }) => {
        // Update the state signal to force a re-render
        editorState = { editor }
      },
    })
  })
  onDestroy(() => {
    editorState.editor?.destroy()
  })
</script>

<style>
    button.active {
      background: black;
      color: white;
    }
    :global(h1) {
        font-family: 'LINE Seed JP', sans-serif;
        font-weight: 700;
        font-size: 36px;
    }
    :global(h2) {
        font-family: 'LINE Seed JP', sans-serif;
        font-weight: 500;
        font-size: 20px;
    }
    :global(p) {
        font-family: 'LINE Seed JP', sans-serif;
    }

    .app {
        height: 100%;
    }
</style>

<div style="position: relative" class="app">
  {#if editorState.editor}
    <div class="fixed-menu">
      <button
        onclick={() => editorState.editor.chain().focus().toggleHeading({ level: 1 }).run()}
        class:active={editorState.editor.isActive('heading', { level: 1 })}
      >
        H1
      </button>
      <button
        onclick={() => editorState.editor.chain().focus().toggleHeading({ level: 2 }).run()}
        class:active={editorState.editor.isActive('heading', { level: 2 })}
      >
        H2
      </button>
      <button onclick={() => editorState.editor.chain().focus().setParagraph().run()} class:active={editorState.editor.isActive('paragraph')}>
        P
      </button>
    </div>
  {/if}

  <div bind:this={element}></div>
</div>
