<script lang="ts">
    import "./writing-styles.css";

    import { Color } from '@tiptap/extension-text-style'
    import { ListItem, TaskItem, TaskList } from '@tiptap/extension-list'
    import { TextStyle } from '@tiptap/extension-text-style'
    import StarterKit from "@tiptap/starter-kit";
    import { Editor } from "@tiptap/core";
    import { onMount } from "svelte";
    import BubbleMenu from '@tiptap/extension-bubble-menu';
    import Icon from "@iconify/svelte";

    let element: HTMLElement;
    let editor = $state<Editor|null>(null);
    let bubbleMenu: HTMLElement;

    onMount(() => {
      editor = new Editor({
        element: element,
        extensions: [
          Color.configure({ types: [TextStyle.name, ListItem.name] }),
          TextStyle.configure({ types: [ListItem.name] }),
          StarterKit,
          TaskItem.configure({ nested: true }),
          TaskList,
          BubbleMenu.configure({
            element: bubbleMenu,
          }),
        ],
        content: `
              <h2>
                Hi there,
              </h2>
              <p>
                this is a <em>basic</em> example of <strong>Tiptap</strong>.
              </p>
              <ul>
                <li>
                  That’s a bullet list with one
                </li>
                <li>
                  or two list items.
                </li>
              </ul>
              <pre><code class="language-css">
              .nezu {
    display: everything;
  }
  </code></pre>
              <blockquote>
                Everyone loses it at some point
                <br />
                — Julia's Law
              </blockquote>
            `,
        onTransaction: () => {
          editor = editor;
        },
      });
    });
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

    .bubble-menu {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 10;
      visibility: hidden;
    }

    :global(.icon) {
        display: block;
        margin: auto;
        width: 30px;
        height: 30px;
        color: darkgray;
    }
</style>


<div bind:this={bubbleMenu} class="bubble-menu">
  {#if editor}
      <button onclick={(event) => {event.preventDefault(); editor.chain().focus().toggleBold().run()}}>
        <Icon icon="mingcute:bold-line" class="icon"/>
      </button>

      <button onclick={(event) => {event.preventDefault(); editor.chain().focus().toggleItalic().run()}}>
        <Icon icon="mingcute:italic-line" class="icon"/>
      </button>
  {/if}
</div>

<div style="position: relative; display: flex; flex-direction: column;" class="app">
  <div bind:this={element} style="flex: 1;"></div>
</div>
